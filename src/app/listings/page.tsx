export default function BrowseListingsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Search Header */}
      <div className="bg-brand-primary py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl text-white font-extrabold mb-8">Discover Amazing Local Businesses</h1>
          <div className="max-w-2xl mx-auto flex bg-white rounded-full shadow-lg overflow-hidden p-2">
            <input 
              type="text" 
              placeholder="Search for products, businesses, or categories..." 
              className="flex-1 px-6 py-3 outline-none border-none bg-transparent"
            />
            <button className="bg-brand-accent text-white px-8 py-3 rounded-full font-bold hover:bg-teal-500 transition">Search</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 flex space-x-8 w-full flex-1">
        
        {/* Filters Sidebar */}
        <aside className="w-64 shrink-0 hidden md:block">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-8">
            <h3 className="font-bold text-lg mb-6 text-brand-dark">Filters</h3>
            
            <div className="mb-6">
              <h4 className="font-bold text-sm text-gray-500 uppercase tracking-wider mb-3">Category</h4>
              <ul className="space-y-3 test-sm">
                <li><label className="flex items-center space-x-2 text-gray-700"><input type="checkbox" className="rounded" /> <span>Food & Beverage</span></label></li>
                <li><label className="flex items-center space-x-2 text-gray-700"><input type="checkbox" className="rounded" /> <span>Health & Beauty</span></label></li>
                <li><label className="flex items-center space-x-2 text-gray-700"><input type="checkbox" className="rounded" /> <span>Services</span></label></li>
                <li><label className="flex items-center space-x-2 text-gray-700"><input type="checkbox" className="rounded" /> <span>Technology</span></label></li>
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-sm text-gray-500 uppercase tracking-wider mb-3">Sort By</h4>
              <select className="w-full border-gray-300 rounded-lg p-2 bg-gray-50 outline-none focus:ring-2 focus:ring-brand-primary">
                <option>Newest First</option>
                <option>Most Popular</option>
                <option>Price: Low to High</option>
              </select>
            </div>
            
            <button className="w-full text-center py-2 text-brand-primary font-bold hover:bg-brand-light rounded-lg transition">Clear All Filters</button>
          </div>
        </aside>

        {/* Listings Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Showing 124 Results</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {/* Mock Listing Card */}
             {[1,2,3,4,5,6].map(i => (
               <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition group cursor-pointer">
                 <div className="h-48 bg-gray-200 relative">
                   <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold text-gray-700 shadow-sm">Food</div>
                 </div>
                 <div className="p-5">
                   <h3 className="font-bold text-lg mb-1 group-hover:text-brand-primary transition">Artisan Sourdough Loaf</h3>
                   <div className="text-sm text-gray-500 mb-3 flex items-center">
                     <span className="font-semibold text-brand-dark mr-2">The Local Bakery</span> • <span>2.4 mi</span>
                   </div>
                   <p className="text-gray-600 text-sm line-clamp-2 mb-4">Freshly baked every morning with our 10-year-old starter...</p>
                   <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                     <span className="font-black text-brand-primary text-xl">$8.00</span>
                     <div className="flex space-x-2 opacity-60">
                        {/* Mock icons */}
                        <div className="w-6 h-6 bg-brand-dark/10 rounded-full flex items-center justify-center text-[10px] font-bold">IG</div>
                        <div className="w-6 h-6 bg-brand-dark/10 rounded-full flex items-center justify-center text-[10px] font-bold">FB</div>
                     </div>
                   </div>
                 </div>
               </div>
             ))}
          </div>
          
          {/* Pagination */}
          <div className="flex justify-center mt-12 space-x-2">
             <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-brand-primary font-bold cursor-pointer hover:bg-brand-light">1</div>
             <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand-primary border border-brand-primary text-white font-bold cursor-pointer hover:bg-brand-primary/90">2</div>
             <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-brand-primary font-bold cursor-pointer hover:bg-brand-light">3</div>
             <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-transparent border border-transparent text-gray-500 font-bold">...</div>
          </div>
        </div>

      </div>
    </div>
  );
}
