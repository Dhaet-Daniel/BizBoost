import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'BizBoost - Premium Advertising Platform',
  description: 'Share your business ads everywhere instantly with style.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} font-sans dark`}>
      <body className="antialiased min-h-screen flex flex-col overflow-x-hidden bg-black text-white selection:bg-white/30 selection:text-white">
        
        {/* Minimal Dark Navbar (Huly Style) */}
        <nav className="fixed w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/[0.05]">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="flex justify-between items-center h-16">
              
              {/* Left side: Logo & Links */}
              <div className="flex items-center gap-10">
                <Link href="/" className="flex items-center gap-2 group">
                  <div className="w-6 h-6 rounded bg-white flex items-center justify-center text-black font-black text-xs transform group-hover:scale-105 transition-transform">
                    B
                  </div>
                  <span className="font-bold text-xl tracking-tight">bizboost</span>
                </Link>
                
                <div className="hidden md:flex items-center space-x-8">
                  <Link href="#pricing" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Pricing</Link>
                  <Link href="/listings" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Resources ▾</Link>
                  <Link href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Community ▾</Link>
                  <Link href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Download</Link>
                </div>
              </div>

              {/* Right side: Auth Links */}
              <div className="hidden md:flex items-center gap-5">
                <Link href="#" className="flex items-center gap-2 text-white hover:text-gray-300 text-sm font-medium transition-colors">
                  <span className="text-lg">⭐</span> Star Us
                </Link>
                <Link href="/login" className="text-white hover:text-gray-300 text-xs font-bold px-4 py-2 rounded-full border border-white/20 hover:bg-white/5 transition-colors uppercase tracking-wider">
                  Sign In
                </Link>
                <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-xs hover:bg-gray-200 transition-colors uppercase tracking-wider">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-grow pt-16">
          {children}
        </main>

        {/* Minimal Footer */}
        <footer className="bg-black py-12 border-t border-white/[0.05]">
          <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center text-xs text-gray-500 font-medium">
            <div>© 2026 BizBoost Inc.</div>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
              <Link href="#" className="hover:text-white transition-colors">GitHub</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
