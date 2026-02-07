import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";

export default function Leftbar({
  sideMenu,
  setSideMenu,
  submenuOpen,
  setSubmenuOpen,
  analyticsOpen,
  setAnalyticsOpen,
  invoicesOpen,
  setInvoicesOpen,
}) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {sideMenu && (
        <div
          onClick={() => setSideMenu(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity"
        ></div>
      )}

      {/* Sidebar */}
      <div className={`fixed md:relative z-40 bg-gradient-to-b from-indigo-900 via-purple-900 to-slate-900 text-white w-64 h-full shadow-2xl transform transition-transform duration-300 ease-in-out
        ${sideMenu ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 flex flex-col`}>

        <div className="p-6 text-2xl font-bold border-b border-white/10 flex items-center gap-2">
          <img src="./alogo.png" alt="Logo" className="w-12 h-12 rounded-full" /> PokiLive
        </div>

        <ul className="flex-1 p-4 space-y-2 overflow-y-auto">
          {/* Item 1 */}
          <li>
            <Link to="/dashboard" className="p-3 rounded-lg cursor-pointer transition-all duration-300 hover:translate-x-2 flex items-center gap-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg> Dashboard
            </Link>
          </li>

          {/* Item 2 */}
          <li>
            <div
              onClick={() => setAnalyticsOpen(!analyticsOpen)}
              className="p-3 rounded-lg cursor-pointer transition-all duration-300 hover:translate-x-2 flex items-center justify-between hover:bg-white/10 text-slate-300 hover:text-white"
            >
              <div className="flex items-center gap-3"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> Host info</div>
              <svg className={`w-4 h-4 transition-transform ${analyticsOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>

            {analyticsOpen && (
              <ul className="pl-11 mt-1 space-y-1">
                <li>
                  <Link to="/hostuser" className="p-2 text-sm rounded-lg cursor-pointer hover:bg-white/10 text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    Host User
                  </Link>
                </li>
                <li>
                  <Link to="/reports" className="p-2 text-sm rounded-lg cursor-pointer hover:bg-white/10 text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    Reports
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Item 3 with Submenu */}
          <li>
            <div
              onClick={() => setSubmenuOpen(!submenuOpen)}
              className="p-3 rounded-lg cursor-pointer transition-all duration-300 hover:translate-x-2 flex items-center justify-between hover:bg-white/10 text-slate-300 hover:text-white"
            >
              <div className="flex items-center gap-3"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg> Users info</div>
              <svg className={`w-4 h-4 transition-transform ${submenuOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>

            {submenuOpen && (
              <ul className="pl-11 mt-1 space-y-1">                
                <Link to="/users" className="p-2 text-sm rounded-lg cursor-pointer hover:bg-white/10 text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    User
                  </Link>
                <li className="p-2 text-sm rounded-lg cursor-pointer hover:bg-white/10 text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Pending
                </li>
              </ul>
            )}
          </li>

          {/* Item 4 */}
          <li>
            <div
              onClick={() => setInvoicesOpen(!invoicesOpen)}
              className="p-3 rounded-lg cursor-pointer transition-all duration-300 hover:translate-x-2 flex items-center justify-between hover:bg-white/10 text-slate-300 hover:text-white"
            >
              <div className="flex items-center gap-3"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>Server</div>
              <svg className={`w-4 h-4 transition-transform ${invoicesOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>

            {invoicesOpen && (
              <ul className="pl-11 mt-1 space-y-1">
                <li className="p-2 text-sm rounded-lg cursor-pointer hover:bg-white/10 text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                  All Invoices
                </li>
                <li className="p-2 text-sm rounded-lg cursor-pointer hover:bg-white/10 text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Pending
                </li>
              </ul>
            )}
          </li>

          {/* Item 5 */}
          <li className="p-3 rounded-lg cursor-pointer transition-all duration-300 hover:translate-x-2 flex items-center gap-3 hover:bg-white/10 text-slate-300 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> Settings
          </li>

          {/* Logout Item */}
          <li onClick={handleLogout} className="p-3 rounded-lg cursor-pointer transition-all duration-300 hover:translate-x-2 flex items-center gap-3 hover:bg-white/10 text-slate-300 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg> Logout
          </li>
        </ul>

      </div>
    </>
  );
}
