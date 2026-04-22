import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark transition-colors duration-300">
      
      {/* ===== HERO SECTION (HULY STYLE) ===== */}
      <div className="relative w-full min-h-[100vh] flex flex-col justify-center overflow-hidden bg-black text-white pt-20">
        
        {/* Background Glo/Light Beam overlaying Video */}
        <div className="absolute inset-x-0 bottom-0 h-full w-full flex justify-center pointer-events-none">
          {/* Central light beam */}
          <div className="absolute bottom-0 w-[2px] h-[75vh] bg-blue-100 shadow-[0_0_70px_30px_rgba(59,130,246,0.8),0_0_120px_50px_rgba(168,85,247,0.6)]"></div>
        </div>

        {/* Animated Custom Network Background */}
        <div className="absolute inset-0 right-0 left-auto w-[70%] lg:w-[60%] h-full overflow-hidden z-0">
           {/* Perspective Grid */}
           <div className="absolute inset-0 z-0 [perspective:1000px] opacity-40">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [transform:rotateX(60deg)_translateY(-100px)_scale(3)] animate-grid"></div>
           </div>

           {/* Glowing blobs */}
           <div className="absolute top-[20%] right-[20%] w-[400px] h-[400px] bg-purple-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
           <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] bg-blue-600/30 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000"></div>
           <div className="absolute top-[10%] right-[30%] w-[300px] h-[300px] bg-brand-accent/20 rounded-full mix-blend-screen filter blur-[90px] animate-blob animation-delay-4000"></div>

           {/* Floating Data particles */}
           <div className="absolute inset-0 z-10 opacity-60 mix-blend-screen">
              <div className="absolute top-[80%] right-[20%] w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_15px_3px_rgba(96,165,250,0.8)] animate-float"></div>
              <div className="absolute top-[90%] right-[40%] w-1.5 h-1.5 bg-purple-400 rounded-full shadow-[0_0_10px_2px_rgba(168,85,247,0.8)] animate-float animation-delay-2000"></div>
              <div className="absolute top-[85%] right-[15%] w-3 h-3 bg-brand-accent rounded-full shadow-[0_0_20px_3px_rgba(56,189,248,0.8)] animate-float animation-delay-4000"></div>
              <div className="absolute top-[75%] right-[35%] w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_15px_2px_rgba(34,211,238,0.8)] animate-float animation-delay-6000"></div>
           </div>

           {/* Masks to fade out edges */}
           <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-20"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-20"></div>
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 h-full flex flex-col justify-between pt-10 lg:pt-32">
          
          {/* Main Text Content */}
          <div className="max-w-3xl">
            <h1 className="text-[3.5rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] font-semibold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/70">
              Everything App <br />
              for your ads
            </h1>
            <p className="text-xl sm:text-2xl text-gray-400 font-light mb-12 max-w-xl leading-relaxed tracking-tight">
              BizBoost, an advanced platform, serves as an all-in-one replacement for manual posting on Meta, X, and LinkedIn.
            </p>
            
            {/* Huly Style Glowing Button */}
            <div className="relative inline-block group mb-10">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FF7A00] via-[#FF004D] to-[#9E00FF] rounded-full blur-[14px] opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
              <Link href="/dashboard" className="relative flex items-center justify-center gap-2 bg-gradient-to-b from-[#f5f5f5] to-[#d6d6d6] text-black px-10 py-3.5 rounded-full font-bold text-[13px] tracking-wide transition-transform hover:scale-105 active:scale-95">
                TRY IT FREE <span className="text-lg leading-none mt-[-2px]">→</span>
              </Link>
            </div>
          </div>

          {/* Floating Dashboard Mockup */}
          <div className="mt-16 sm:mt-28 mb-[-50px] relative z-20 w-[110%] max-w-[1200px] ml-[-5%] sm:ml-0 self-center perspective-1000">
            <div className="relative bg-[#0d0d0d] backdrop-blur-3xl rounded-t-3xl border-t border-l border-r border-[#333] shadow-[0_-20px_50px_rgba(0,0,0,0.8),0_0_100px_rgba(59,130,246,0.15)] aspect-[16/9] sm:aspect-[16/8] overflow-hidden">
               {/* Dashboard Header */}
               <div className="h-12 border-b border-[#222] flex items-center px-6 justify-between text-gray-400 text-xs font-medium bg-[#111]">
                  <div className="flex items-center gap-6">
                    <div className="text-white flex items-center gap-2">
                       <span className="w-5 h-5 rounded bg-gradient-to-br from-brand-primary to-purple-600 text-white flex items-center justify-center font-bold text-[10px]">B</span>
                       Tracker
                    </div>
                    <div className="hidden sm:flex bg-[#222] rounded px-3 py-1 gap-2 border border-[#333]">
                       <span className="opacity-50">🔍 Search...</span>
                    </div>
                  </div>
                  <div className="flex gap-6 items-center">
                     <span className="hidden sm:block hover:text-white cursor-pointer">Inbox</span>
                     <span className="hover:text-white cursor-pointer flex items-center gap-2">
                        My Ads <div className="bg-brand-primary text-white text-[9px] px-1.5 py-0.5 rounded px-full">3</div>
                     </span>
                  </div>
               </div>
               
               {/* Dashboard Content */}
               <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 h-full bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
                  {/* Sidebar */}
                  <div className="hidden md:block col-span-3 border-r border-[#222] h-full space-y-8 pr-4">
                     <div className="space-y-3 mt-4">
                        <div className="text-[#555] text-[10px] uppercase tracking-widest font-bold px-2">Your projects  ›  Ads  ›  Active</div>
                        <h2 className="text-white text-2xl font-semibold mb-6 px-2">Campaigns</h2>
                        <div className="text-white text-sm bg-[#1a1a1a] border border-[#333] p-2 rounded cursor-pointer flex items-center gap-2"><span className="text-purple-400">❖</span> Kanban</div>
                        <div className="text-gray-500 text-sm hover:bg-[#111] p-2 rounded cursor-pointer flex items-center gap-2"><span className="text-gray-600">≡</span> List</div>
                        <div className="text-gray-500 text-sm hover:bg-[#111] p-2 rounded cursor-pointer flex items-center gap-2"><span className="text-gray-600">◷</span> Timeline</div>
                     </div>
                  </div>
                  {/* Main Grid */}
                  <div className="col-span-1 md:col-span-9 h-full">
                     <div className="flex justify-between items-center mb-6 mt-4">
                       <div className="flex gap-4 border-b border-[#222] pb-3 w-full">
                          <span className="text-[#888] text-sm font-medium hover:text-white cursor-pointer">All Ads</span>
                          <span className="text-white border-b-2 border-white pb-3 -mb-[13px] text-sm font-medium">Active</span>
                          <span className="text-[#888] text-sm font-medium hover:text-white cursor-pointer">Drafts</span>
                       </div>
                     </div>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div className="bg-transparent border-t border-[#333] pt-4">
                          <div className="text-[11px] text-[#EB5757] font-bold mb-4 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#EB5757] shadow-[0_0_8px_#EB5757]"></span> BACKLOG · 10</div>
                          <div className="h-20 border border-[#333] border-dashed rounded mb-2 hover:bg-[#111] transition-colors cursor-pointer flex items-center justify-center text-[#555] text-xs">+ Add Ad</div>
                        </div>
                        <div className="bg-transparent border-t border-[#333] pt-4">
                          <div className="text-[11px] text-[#F2994A] font-bold mb-4 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#F2994A] shadow-[0_0_8px_#F2994A]"></span> TO DO · 24</div>
                           <div className="bg-[#151515] p-4 rounded-lg border border-[#2a2a2a] shadow-lg cursor-pointer hover:border-[#444] transition-colors">
                             <h4 className="text-sm font-medium text-white mb-2">Summer Sale Promo</h4>
                             <p className="text-[#777] text-xs mb-3 line-clamp-2">Targeting young adults for the new summer collection...</p>
                             <div className="flex items-center justify-between text-[#666] text-xs">
                               <div className="flex gap-1"><span className="bg-[#222] px-1.5 py-0.5 rounded">META</span></div> 
                               <span>Aug 12</span>
                             </div>
                           </div>
                        </div>
                        <div className="hidden md:block bg-transparent border-t border-[#333] pt-4">
                          <div className="text-[11px] text-[#2D9CDB] font-bold mb-4 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#2D9CDB] shadow-[0_0_8px_#2D9CDB]"></span> IN PROGRESS · 3</div>
                          <div className="bg-[#151515] p-4 rounded-lg border border-[#2a2a2a] shadow-lg cursor-pointer hover:border-[#444] transition-colors mb-3">
                             <h4 className="text-sm font-medium text-white mb-2">Q3 Enterprise Push</h4>
                             <div className="flex items-center justify-between text-[#666] text-xs mt-3">
                               <div className="flex gap-1"><span className="bg-[#222] px-1.5 py-0.5 rounded">LinkedIn</span></div> 
                               <span className="text-brand-primary">Review</span>
                             </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
            {/* Gradient overlay at bottom to smoothly fade into next section */}
            <div className="absolute -bottom-1 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-30 pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* ===== FLOATING STATS BAR ===== */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 -mt-16 mb-24">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-gray-700 transition-transform hover:-translate-y-1 duration-300 hover:shadow-2xl">
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center group">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-600 mb-2 group-hover:scale-110 transition-transform">12,450+</div>
            <div className="text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs font-bold">Businesses Listed</div>
          </div>
          <div className="pt-8 md:pt-0 flex flex-col items-center justify-center group">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-green-500 mb-2 group-hover:scale-110 transition-transform">10+</div>
            <div className="text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs font-bold">Platforms Reached</div>
          </div>
          <div className="pt-8 md:pt-0 flex flex-col items-center justify-center group">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500 mb-2 group-hover:scale-110 transition-transform">4.2M</div>
            <div className="text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs font-bold">Monthly Impressions</div>
          </div>
        </div>
      </div>

      {/* ===== HOW IT WORKS SECTION ===== */}
      <div className="py-24 bg-brand-light dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-primary dark:text-brand-accent tracking-widest uppercase mb-3">Simple Process</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">How It Works</h3>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Get your products in front of millions of customers in just three minimal steps.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {/* Step 1 */}
            <div className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-purple-500 rounded-2xl flex items-center justify-center mb-8 shadow-md transform -rotate-6 group-hover:rotate-0 transition-transform">
                <span className="text-white font-black text-2xl">1</span>
              </div>
              <h4 className="text-2xl font-bold mb-4 dark:text-white">Create an Account</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">Sign up and set up your business profile. Add your branding, logo, and core contact details in minutes.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group mt-0 md:mt-8">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-8 shadow-md transform rotate-3 group-hover:rotate-0 transition-transform">
                <span className="text-white font-black text-2xl">2</span>
              </div>
              <h4 className="text-2xl font-bold mb-4 dark:text-white">Post Your Ad</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">Upload product images, write engaging descriptions, or let our integrated AI optimize your marketing copy.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-gradient-to-br from-brand-dark to-brand-primary text-white p-10 rounded-3xl shadow-lg border border-brand-primary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group mt-0 md:mt-16">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-accent to-teal-400 rounded-2xl flex items-center justify-center mb-8 shadow-lg transform -rotate-3 group-hover:rotate-0 transition-transform">
                  <span className="text-white font-black text-2xl">3</span>
                </div>
                <h4 className="text-2xl font-bold mb-4">We Share It Everywhere</h4>
                <p className="text-white/80 leading-relaxed">Publish once. Watch as your carefully crafted ad is distributed across Meta, X, LinkedIn, and more, instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== TESTIMONIALS ===== */}
      <div className="py-24 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800 overflow-hidden relative">
        <div className="absolute -left-40 top-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -right-40 bottom-20 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-16">Trusted by Growth-Focused Brands</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="flex gap-1 text-yellow-400 mb-6 drop-shadow-sm">
                {[1,2,3,4,5].map(i => <span key={i} className="text-xl">★</span>)}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-8 text-lg leading-relaxed">"BizBoost saved me dozens of hours every month. I used to manually post to 5 different platforms, now it takes 2 minutes. The AI copy feature is a game changer."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-purple-400 rounded-full"></div>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">Sarah Jenkins</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Founder, The Coffee Spot</div>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1">
               <div className="flex gap-1 text-yellow-400 mb-6 drop-shadow-sm">
                {[1,2,3,4,5].map(i => <span key={i} className="text-xl">★</span>)}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-8 text-lg leading-relaxed">"I've seeing a 40% increase in leads since we started syncing our campaigns through BizBoost. It's incredibly straightforward. Can't recommend this enough."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full"></div>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">Michael Chang</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">CMO, TechFlow</div>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="p-8 rounded-3xl bg-brand-primary text-white border border-brand-primary hover:shadow-[0_10px_30px_rgba(83,74,183,0.3)] transition-all hover:-translate-y-1 shadow-lg">
               <div className="flex gap-1 text-yellow-300 mb-6">
                {[1,2,3,4,5].map(i => <span key={i} className="text-xl">★</span>)}
              </div>
              <p className="text-white/90 mb-8 text-lg leading-relaxed">"The platform's analytics helped us understand that X was actually generating more ROI than Meta for our B2B SaaS. We instantly doubled down and saw rapid growth."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full border border-white/30 backdrop-blur-sm"></div>
                <div>
                  <div className="font-bold text-white">Elena Rostova</div>
                  <div className="text-sm text-white/70 font-medium">Director, BuildCo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== PRICING ===== */}
      <div id="pricing" className="py-24 bg-brand-light dark:bg-brand-dark scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Choose the plan that best accelerates your business growth.</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            
            {/* Starter */}
            <div className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-2 dark:text-white">Starter</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 min-h-[48px]">Perfect to test the waters and grow initial presence.</p>
              <div className="mb-8">
                <span className="text-5xl font-extrabold dark:text-white">$0</span>
                <span className="text-lg font-medium text-gray-500 dark:text-gray-400">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 text-gray-700 dark:text-gray-300 font-medium">
                <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> 3 Active Ads</li>
                <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> Publish to 2 Platforms</li>
                <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> Basic Analytics</li>
                <li className="flex items-center gap-3 text-gray-400 dark:text-gray-600"><span className="text-gray-300">✗</span> AI Ad Generation</li>
              </ul>
              <button className="w-full py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 transition duration-300">Get Started for Free</button>
            </div>

            {/* Pro - Glowing Focus Tier */}
            <div className="relative group p-1 rounded-3xl bg-gradient-to-b from-brand-primary via-brand-accent to-purple-500 transform lg:scale-105 shadow-2xl z-10 transition-transform duration-300 hover:scale-[1.07]">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-accent to-teal-400 text-white text-sm font-bold px-6 py-2 rounded-full uppercase tracking-wider shadow-lg z-20">
                Most Popular
              </div>
              <div className="bg-brand-dark p-10 rounded-[22px] h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white">Pro</h3>
                  <p className="text-gray-400 mb-6 min-h-[48px]">Automate cross-platform marketing fully.</p>
                  <div className="mb-8">
                    <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">$29</span>
                    <span className="text-lg font-medium text-gray-400">/mo</span>
                  </div>
                  <ul className="space-y-4 mb-10 text-white/90 font-medium">
                    <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> Unlimited Active Ads</li>
                    <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> Connect to All 10 Platforms</li>
                    <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> Deep Analytics Dashboard</li>
                    <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> AI Ad Copy Generation</li>
                  </ul>
                </div>
                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold hover:shadow-[0_0_20px_rgba(13,148,136,0.4)] transition duration-300">
                  Upgrade to Pro
                </button>
              </div>
            </div>

            {/* Business */}
            <div className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold mb-2 dark:text-white">Business</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 min-h-[48px]">For high-volume marketing agencies.</p>
              <div className="mb-8">
                <span className="text-5xl font-extrabold dark:text-white">$99</span>
                <span className="text-lg font-medium text-gray-500 dark:text-gray-400">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 text-gray-700 dark:text-gray-300 font-medium">
                <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> Everything in Pro</li>
                <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> Custom Branding</li>
                <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> API Access</li>
                <li className="flex items-center gap-3"><span className="text-brand-accent">✓</span> Priority Support 24/7</li>
              </ul>
              <button className="w-full py-4 rounded-xl border-2 border-brand-primary text-brand-primary dark:text-white dark:border-brand-primary dark:hover:bg-brand-primary font-bold hover:bg-brand-primary/5 transition duration-300">Contact Sales</button>
            </div>
            
          </div>
        </div>
      </div>

    </div>
  );
}
