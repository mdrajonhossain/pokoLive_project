import { useState, useEffect } from "react";
import Leftbar from "./extrafiles/Leftbar";
import Header from "./extrafiles/Header";
import { supabase } from "../supabaseClient";


export default function Hostuser() {

  const [sideMenu, setSideMenu] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [invoicesOpen, setInvoicesOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data, error } = await supabase.from("profiles").select("*");
        if (error) throw error;
        setUsers(data || []);
      } catch (error) {
        console.error("Error fetching users:", error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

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
          
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-pulse">
                Host Management
              </h1>
              <p className="text-gray-500 mt-1">Manage your team members and their permissions.</p>
            </div>
            <button className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
              <span className="text-xl">+</span> Add New Host
            </button>
          </div>

          {/* Users Table Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-indigo-50 to-purple-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-indigo-600 uppercase tracking-wider">User</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-indigo-600 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-indigo-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-indigo-600 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-indigo-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {loading ? (
                    <tr><td colSpan="5" className="text-center p-8 text-gray-500">Loading users...</td></tr>
                  ) : users.length === 0 ? (
                    <tr><td colSpan="5" className="text-center p-8 text-gray-500">No users found.</td></tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id} className="hover:bg-indigo-50/30 transition-colors duration-200 group">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold shadow-md group-hover:scale-110 transition-transform">
                              {user.full_name ? user.full_name.charAt(0).toUpperCase() : "U"}
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-bold text-gray-900">{user.full_name || "Unknown User"}</div>
                              <div className="text-xs text-gray-400">ID: {user.id.slice(0, 8)}...</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-600">{user.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 shadow-sm border border-green-200">
                            Active
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          User
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-indigo-600 hover:text-indigo-900 mr-4 font-semibold hover:underline">Edit</button>
                          <button className="text-red-500 hover:text-red-700 font-semibold hover:underline">Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
