export default function BusinessProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Banner */}
      <div className="h-64 bg-brand-primary hero-gradient w-full relative">
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl px-4 text-center">
            <h1 className="text-4xl text-white font-extrabold shadow-sm">The Local Bakery</h1>
            <p className="text-brand-light/90 text-lg mt-2">Food & Beverage • San Francisco, CA</p>
         </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 w-full flex flex-col md:flex-row gap-8 -mt-16 relative z-10 pb-24">
         {/* Left sidebar profile */}
         <div className="w-full md:w-1/3 bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center">
             <div className="w-32 h-32 bg-gray-200 rounded-full border-4 border-white shadow-xl -mt-20 mb-4 flex items-center justify-center font-bold text-gray-400">LOGO</div>
             <h2 className="text-2xl font-bold text-gray-900 mb-1">The Local Bakery</h2>
             <div className="flex text-yellow-500 mb-4 text-sm">★ ★ ★ ★ ★ <span className="text-gray-500 ml-2">(42 Reviews)</span></div>
             <p className="text-gray-600 text-center text-sm mb-6">Artisan breads and pastries made fresh daily using organic ingredients and our historic sourdough starter.</p>
             <button className="w-full py-3 bg-brand-primary text-white rounded-xl font-bold hover:bg-brand-primary/90 transition shadow-sm mb-3">Contact Business</button>
             <button className="w-full py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition">Visit Website</button>
             
             <div className="w-full mt-6 pt-6 border-t border-gray-200">
               <h3 className="font-bold text-sm text-gray-500 uppercase tracking-widest mb-3">Location</h3>
               <div className="w-full h-32 bg-gray-200 rounded-xl mb-2 flex items-center justify-center text-xs text-gray-500">Map Area</div>
               <p className="text-sm text-gray-600">123 Main St, San Francisco, CA</p>
               <div className="mt-4 flex space-x-2">
                 <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">f</div>
                 <div className="w-8 h-8 rounded-full bg-pink-600 text-white flex items-center justify-center text-xs font-bold">ig</div>
               </div>
             </div>
         </div>

         {/* Content area */}
         <div className="w-full md:w-2/3">
           <h3 className="text-2xl font-bold text-brand-dark mb-6">Active Promotions</h3>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             {/* Mock Promotion Cards */}
             {[1,2,3].map(i => (
               <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition group">
                 <div className="h-40 bg-gray-200 relative"></div>
                 <div className="p-5">
                   <h4 className="font-bold text-lg mb-1 group-hover:text-brand-primary transition">Buy 1 Get 1 Free Pastries</h4>
                   <p className="text-gray-600 text-sm line-clamp-2 mb-4">Every Tuesday morning, buy any pastry and get a second one of equal or lesser value absolutely free!</p>
                   <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                     <span className="font-bold text-brand-accent text-sm">Valid until Friday</span>
                   </div>
                 </div>
               </div>
             ))}
           </div>

           {/* Review Section */}
           <h3 className="text-2xl font-bold text-brand-dark mt-12 mb-6">Customer Reviews</h3>
           <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              {[1,2].map(r => (
                <div key={r} className="pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold">Customer Name</span>
                    <span className="text-yellow-500 text-sm">★ ★ ★ ★ ★</span>
                  </div>
                  <p className="text-gray-600 text-sm">"Absolutely fantastic bread. I've been coming here for 3 years and it's always perfect and fresh."</p>
                </div>
              ))}
              <div className="text-center pt-4 border-t border-gray-100">
                <button className="text-brand-primary font-bold hover:underline">Read all 42 reviews</button>
              </div>
           </div>
         </div>
      </div>
    </div>
  );
}
