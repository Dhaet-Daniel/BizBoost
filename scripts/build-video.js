const fs = require('fs');
const path = require('path');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegInstaller = require('@ffmpeg-installer/ffmpeg');

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const FRAMES_DIR = path.join(__dirname, '..', '3D animation');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const OUTPUT_WEBM = path.join(PUBLIC_DIR, 'animation.webm');
const OUTPUT_MP4 = path.join(PUBLIC_DIR, 'animation.mp4');

// Ensure public directory exists
if (!fs.existsSync(PUBLIC_DIR)) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
}

// Function to run FFmpeg conversion
function buildVideo(outputFormat, outputFilePath) {
  return new Promise((resolve, reject) => {
    console.log(`Starting conversion for ${outputFormat}...`);
    // Note: The frames are named frame_000_delay-0.033s.png to frame_239_delay-0.033s.png
    // We can use a glob pattern or sequence pattern. ffmpeg can take '%03d' if nicely numbered.
    // However, the filenames are like: frame_000_delay-0.033s.png
    // The standard ffmpeg sequence format would be 'frame_%03d_delay-0.033s.png' for these. wait, some have -0.034s delay!
    // Because the filenames differ in the delay string (e.g. 0.033s vs 0.034s), the %d pattern won't match them all uniformly.
    // Solution: Create a text file with file list or copy them to temp folder with sequential names, OR use `concat` demuxer.
    
    const frames = fs.readdirSync(FRAMES_DIR).filter(f => f.endsWith('.png')).sort();
    
    // Create a concat list file
    const listFile = path.join(__dirname, 'frames.txt');
    const fileContent = frames.map(f => `file '${path.join(FRAMES_DIR, f).replace(/\\/g, '/')}'\nduration 0.0333`).join('\n');
    fs.writeFileSync(listFile, fileContent);

    let command = ffmpeg()
      .input(listFile)
      .inputOptions(['-f concat', '-safe 0'])
      .outputOptions(['-pix_fmt yuv420p', '-movflags +faststart'])
      .on('end', () => {
        console.log(`Successfully built ${outputFormat}!`);
        resolve();
      })
      .on('error', (err) => {
        console.error(`Error building ${outputFormat}:`, err);
        reject(err);
      })
      .save(outputFilePath);

    if (outputFormat === 'webm') {
        command = command.videoCodec('libvpx-vp9').outputOptions(['-b:v 0', '-crf 30']); // compression optimizations
    } else {
        command = command.videoCodec('libx264').outputOptions(['-crf 23']);
    }
  });
}

async function main() {
  if (!fs.existsSync(FRAMES_DIR)) {
    console.warn(`Frames directory not found at ${FRAMES_DIR}. Skipping video build.`);
    return;
  }
  
  if (fs.existsSync(OUTPUT_WEBM) && fs.existsSync(OUTPUT_MP4)) {
    console.log('Video files already exist. Run with clean option to rebuild.');
    return;
  }

  try {
    await buildVideo('webm', OUTPUT_WEBM);
    await buildVideo('mp4', OUTPUT_MP4);
    // Cleanup list file
    fs.unlinkSync(path.join(__dirname, 'frames.txt'));
  } catch (error) {
    console.error('Failed to build videos', error);
  }
}

main();
