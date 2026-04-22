export default function IndividualAdPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Search Header for navigation */}
      <div className="bg-brand-dark p-4 flex justify-between items-center px-8">
        <div className="text-white font-black text-2xl tracking-tighter text-brand-primary "><span className="text-white">Biz</span>Boost</div>
        <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg font-bold transition">Back to Browse</button>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8">
         {/* Ad Details */}
         <div className="w-full md:w-2/3 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="w-full h-[400px] bg-gray-100 flex items-center justify-center relative">
               <div className="text-gray-400 font-bold">Ad Image / Video</div>
               <div className="absolute top-4 left-4 bg-brand-primary text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">Food & Beverage</div>
            </div>
            
            <div className="p-8">
               <div className="flex justify-between items-start mb-4">
                  <h1 className="text-3xl font-extrabold text-gray-900">Summer Coffee Special</h1>
                  <div className="text-2xl font-black text-brand-accent">$4.50</div>
               </div>
               
               <p className="text-gray-600 mb-8 leading-relaxed whitespace-pre-wrap">
                 Come beat the heat with our new Summer Coffee Special! We are offering all iced variants at a 20% discount all through the summer. 
                 
                 Available at all locations.
               </p>

               {/* Share Section */}
               <div className="pt-6 border-t border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-3">Share this deal</h3>
                  <div className="flex space-x-3">
                     {['WhatsApp', 'Facebook', 'Twitter', 'Copy Link'].map(platform => (
                        <button key={platform} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold text-gray-700 transition">
                           {platform}
                        </button>
                     ))}
                  </div>
               </div>
               
               {/* Metadata */}
               <div className="flex items-center space-x-6 mt-8 text-sm text-gray-500 font-medium">
                  <div className="flex items-center">👁️ 1.2K views</div>
                  <div className="flex items-center">🕒 Expires in 4 days</div>
               </div>
            </div>
         </div>

         {/* Sidebar */}
         <div className="w-full md:w-1/3 space-y-6">
            {/* Business Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
               <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Posted By</h3>
               <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 bg-gray-200 rounded-full flex-shrink-0"></div>
                  <div>
                     <h4 className="font-bold text-gray-900 text-lg">The Local Bakery</h4>
                     <div className="text-yellow-500 text-xs">★ ★ ★ ★ ★ (42)</div>
                  </div>
               </div>
               <p className="text-sm text-gray-600 mb-6">Artisan breads and pastries made fresh daily.</p>
               
               <div className="space-y-3 lg:space-y-0 lg:flex lg:space-x-3">
                  <button className="w-full lg:flex-1 py-3 bg-brand-primary text-white rounded-xl font-bold hover:bg-brand-primary/90 transition shadow-sm text-sm">Message</button>
                  <button className="w-full lg:flex-1 py-3 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl font-bold transition text-sm">View Profile</button>
               </div>
            </div>

            {/* Location Map */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
               <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Location</h3>
               <div className="w-full h-40 bg-gray-100 rounded-xl mb-3 flex items-center justify-center text-gray-400 text-xs text-center px-4">Map integration</div>
               <p className="text-sm text-gray-600">123 Main St, San Francisco, CA</p>
               <button className="w-full mt-4 py-2 border border-gray-200 rounded-lg text-sm font-bold hover:bg-gray-50 text-gray-700">Get Directions</button>
            </div>
         </div>
      </div>
    </div>
  );
}
