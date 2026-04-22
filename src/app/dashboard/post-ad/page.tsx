"use client";
import React, { useState } from 'react';

export default function PostAdPage() {
  const [platforms, setPlatforms] = useState({
    facebook: true,
    instagram: true,
    twitter: true,
    linkedin: false,
    tiktok: false,
  });

  const handlePlatformChange = (platform: keyof typeof platforms) => {
    setPlatforms(prev => ({ ...prev, [platform]: !prev[platform] }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar (reused from dashboard in real app via layout, mocked here) */}
      <aside className="w-64 bg-brand-dark text-white min-h-screen p-4 flex flex-col hidden md:flex">
        <div className="text-2xl font-black mb-10 text-brand-accent">BizBoost Dashboard</div>
        <nav className="space-y-4 flex-1">
          <a href="/dashboard" className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition">Overview</a>
          <a href="#" className="block px-4 py-3 bg-white/10 rounded-lg text-white font-semibold">Post New Ad</a>
          <a href="#" className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition">My Ads</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 h-screen overflow-y-auto">
        
        {/* Form Section */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Create New Ad</h1>
          
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Product / Service Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary outline-none" placeholder="e.g. Summer Coffee Special" />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                 <label className="block text-sm font-bold text-gray-700">Description</label>
                 <button type="button" className="text-xs font-bold text-brand-primary hover:underline bg-brand-light px-2 py-1 rounded">✨ AI Auto-write</button>
              </div>
              <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary outline-none" placeholder="Describe what you're promoting..."></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary outline-none bg-white">
                  <option>Food & Beverage</option>
                  <option>Retail</option>
                  <option>Services</option>
                  <option>Tech</option>
                  <option>Health & Beauty</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Price (Optional)</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary outline-none" placeholder="$0.00" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Upload Image or Video</label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 cursor-pointer transition">
                <div className="text-gray-500 font-semibold mb-2">Drag & Drop or Click to Browse</div>
                <div className="text-sm text-gray-400">Supports JPG, PNG, MP4 (Max 50MB)</div>
                <div className="mt-4 text-xs text-brand-primary font-bold">Files will be auto-optimized for all platforms</div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
               <h3 className="font-bold text-lg mb-4">Select Platforms</h3>
               <div className="flex flex-wrap gap-4">
                 {Object.keys(platforms).map(platform => (
                   <label key={platform} className={`flex items-center space-x-2 p-3 border rounded-lg cursor-pointer transition capitalize ${platforms[platform as keyof typeof platforms] ? 'border-brand-primary bg-brand-light/20 text-brand-primary' : 'border-gray-200 text-gray-600'}`}>
                     <input type="checkbox" checked={platforms[platform as keyof typeof platforms]} onChange={() => handlePlatformChange(platform as keyof typeof platforms)} className="w-4 h-4 text-brand-primary rounded" />
                     <span className="font-bold">{platform}</span>
                   </label>
                 ))}
               </div>
            </div>

            <div className="pt-6">
              <button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-4 rounded-xl text-lg shadow-lg transition">
                Publish & Share Everywhere
              </button>
            </div>
          </form>
        </div>

        {/* Live Preview Section */}
        <div className="bg-gray-100 rounded-xl p-6 hidden lg:block border border-gray-200">
          <h2 className="text-sm font-bold tracking-widest uppercase text-gray-500 mb-6 text-center">Live Platform Previews</h2>
          
          <div className="space-y-6">
            {/* Instagram Preview Card */}
            {platforms.instagram && (
              <div className="bg-white rounded-xl overflow-hidden shadow-sm max-w-sm mx-auto flex flex-col">
                <div className="p-3 flex items-center space-x-3 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                  <div className="text-sm font-bold">your_business</div>
                </div>
                <div className="w-full aspect-square bg-gray-100 flex items-center justify-center text-gray-400 font-bold">Image Preview</div>
                <div className="p-4 text-sm">
                  <span className="font-bold mr-2">your_business</span>
                  <span>Summer Coffee Special!... #coffee #summer</span>
                </div>
              </div>
            )}

            {/* Twitter Preview Card */}
            {platforms.twitter && (
              <div className="bg-white rounded-xl shadow-sm max-w-sm mx-auto p-4 flex space-x-3">
                 <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0"></div>
                 <div className="flex-1">
                   <div className="flex items-center space-x-1">
                     <span className="font-bold text-sm">Your Business</span>
                     <span className="text-sm text-gray-500">@your_business</span>
                   </div>
                   <p className="text-sm mt-1">Summer Coffee Special is here! Come grab one before they're gone ☕🌞</p>
                   <div className="w-full h-32 rounded-xl bg-gray-100 mt-3 flex items-center justify-center text-gray-400 font-bold text-sm">Image Preview</div>
                 </div>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
