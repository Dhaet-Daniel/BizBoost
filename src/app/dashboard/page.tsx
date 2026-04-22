export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-dark text-white min-h-screen p-4 flex flex-col hidden md:flex">
        <div className="text-2xl font-black mb-10 text-brand-accent">BizBoost Dashboard</div>
        <nav className="space-y-4 flex-1">
          <a href="#" className="block px-4 py-3 bg-white/10 rounded-lg text-white font-semibold">Overview</a>
          <a href="#" className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition">My Ads</a>
          <a href="#" className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition">Analytics</a>
          <a href="#" className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition">Business Profile</a>
        </nav>
        <button className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold mt-auto">Logout</button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, Sarah!</h1>
          <button className="bg-brand-accent text-white px-6 py-3 rounded-lg font-bold shadow-md hover:bg-teal-500 transition">
            + Post New Ad
          </button>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm font-semibold text-gray-500 mb-2">Total Ads Posted</div>
            <div className="text-3xl font-bold text-brand-dark">12</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm font-semibold text-gray-500 mb-2">Total Reach</div>
            <div className="text-3xl font-bold text-brand-dark">45.2K</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm font-semibold text-gray-500 mb-2">Total Clicks</div>
            <div className="text-3xl font-bold text-brand-dark">3,104</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm font-semibold text-gray-500 mb-2">Active Subscriptions</div>
            <div className="text-3xl font-bold text-brand-accent">Pro Plan</div>
          </div>
        </div>

        {/* Recent Ads List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">Your Recent Ads</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {/* Example Ad Row */}
            <div className="p-6 flex items-center justify-between hover:bg-gray-50 transition">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-200 rounded-lg object-cover flex-shrink-0"></div>
                <div>
                  <h3 className="font-bold text-gray-900">Summer Coffee Promotion</h3>
                  <div className="text-sm text-gray-500 mt-1">Platform reach: Facebook, Instagram, Twitter</div>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">ACTIVE</span>
                <div className="text-right">
                  <div className="font-bold text-gray-900">12K</div>
                  <div className="text-xs text-gray-500">Impressions</div>
                </div>
                <button className="text-brand-primary font-semibold text-sm hover:underline">View details</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
