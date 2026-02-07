import { useState } from "react";
import Leftbar from "./extrafiles/Leftbar";
import Header from "./extrafiles/Header";


export default function Home() {
  const [sideMenu, setSideMenu] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(true);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [invoicesOpen, setInvoicesOpen] = useState(false);

  return (
      <div className="h-screen flex overflow-hidden bg-gray-50">
  
      <Leftbar
        sideMenu={sideMenu}
        setSideMenu={setSideMenu}
        submenuOpen={submenuOpen}
        setSubmenuOpen={setSubmenuOpen}
        analyticsOpen={analyticsOpen}
        setAnalyticsOpen={setAnalyticsOpen}
        invoicesOpen={invoicesOpen}
        setInvoicesOpen={setInvoicesOpen}
      />
  
  
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-gray-50">
  
          {/* Top Navbar */}
          <Header
            sideMenu={sideMenu}
            setSideMenu={setSideMenu}
            profileOpen={profileOpen}
            setProfileOpen={setProfileOpen}
          />
  
          {/* Page Content */}
          <div className="p-6 max-w-7xl mx-auto w-full space-y-6">
   
  
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <div>
                  <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-pulse">Dashboard</h1>
                  <p className="text-gray-500 mt-1">Overview of your projects and activities.</p>
              </div>
              <button className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white px-5 py-2.5 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2 font-medium">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                Create Notice
              </button>
            </div>
  
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                  { label: "Total Revenue", value: "$45,231.89", change: "+20.1%", positive: true, color: "from-blue-500 to-cyan-400" },
                  { label: "Active Projects", value: "12", change: "+3", positive: true, color: "from-purple-500 to-pink-500" },
                  { label: "Pending Invoices", value: "4", change: "-2", positive: false, color: "from-orange-400 to-red-500" },
              ].map((stat, i) => (
                  <div key={i} className={`bg-gradient-to-r ${stat.color} p-6 rounded-xl shadow-lg text-white transform hover:scale-105 transition-all duration-300`}>
                      <p className="text-sm font-medium text-white/80">{stat.label}</p>
                      <div className="flex items-baseline gap-2 mt-2">
                          <span className="text-3xl font-bold">{stat.value}</span>
                          <span className="text-sm font-medium bg-white/20 px-2 py-0.5 rounded-full">
                              {stat.change}
                          </span>
                      </div>
                  </div>
              ))}
            </div>
   
  
            {/* Recent Activity Placeholder */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
              </div>
              <div className="p-6">
                  <div className="space-y-6">
                      {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                              <div className="w-2 h-2 mt-2 rounded-full bg-indigo-500"></div>
                              <div>
                                  <p className="text-sm font-medium text-gray-900">New invoice generated for Client #{100+i}</p>
                                  <p className="text-xs text-gray-500">2 hours ago</p>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
            </div>
  
          </div>
        </div>
      </div>
    );
  }
  