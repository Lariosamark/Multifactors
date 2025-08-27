"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ReactNode, useState, useEffect } from "react";

function NavItem({
  href,
  children,
  icon,
  onClick,
}: {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group flex items-center space-x-3 rounded-xl px-4 py-3 transition-all duration-300 ${
        active
          ? "bg-gradient-to-r from-green-400/20 to-emerald-400/20 border border-green-400/30 text-green-200 shadow-lg backdrop-blur-sm"
          : "text-white/70 hover:text-white hover:bg-white/10 hover:backdrop-blur-sm hover:scale-105"
      }`}
    >
      {icon && (
        <div
          className={`transition-colors duration-300 ${
            active
              ? "text-green-300"
              : "text-white/50 group-hover:text-white/80"
          }`}
        >
          {icon}
        </div>
      )}
      <span className="font-medium">{children}</span>
    </Link>
  );
}

export default function Sidebar() {
  const { profile, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Close sidebar when clicking outside (mobile)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById('sidebar');
      const toggleButton = document.getElementById('sidebar-toggle');
      
      if (sidebar && !sidebar.contains(event.target as Node) && 
          toggleButton && !toggleButton.contains(event.target as Node) && 
          sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [sidebarOpen]);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [sidebarOpen]);

  // Logout handler with redirect
  const handleLogout = async () => {
    await logout();
    router.push("/"); // Redirect to landing page
  };

  // Close sidebar on nav item click (mobile)
  const handleNavItemClick = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  // Hide sidebar completely on landing & login pages
  if (pathname === "/" || pathname.startsWith("/login")) return null;

  const isAdmin = profile?.role === "admin";
  const isEmployee = profile?.role === "employee";

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        id="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-[60] lg:hidden p-3 bg-gradient-to-r from-[#2D5128] to-[#1a3015] border border-white/20 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 shadow-lg"
        aria-label="Toggle sidebar"
      >
        <div className="relative w-6 h-6">
          <span
            className={`absolute block h-0.5 w-6 bg-white transform transition duration-300 ease-in-out ${
              sidebarOpen ? 'rotate-45 translate-y-2.5' : 'translate-y-0'
            }`}
          />
          <span
            className={`absolute block h-0.5 w-6 bg-white transform transition duration-300 ease-in-out translate-y-2.5 ${
              sidebarOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`absolute block h-0.5 w-6 bg-white transform transition duration-300 ease-in-out ${
              sidebarOpen ? '-rotate-45 translate-y-2.5' : 'translate-y-5'
            }`}
          />
        </div>
      </button>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        id="sidebar"
        className={`fixed lg:static top-0 left-0 z-50 h-full w-72 bg-gradient-to-b from-[#2D5128] via-[#1a3015] to-[#2D5128] border-r border-white/10 backdrop-blur-xl overflow-y-auto transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="relative p-6 flex flex-col h-full">
          {/* Mobile Close Button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
            aria-label="Close sidebar"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header */}
          <div className="mb-8 mt-8 lg:mt-0">
            <div className="flex space-x-3 mb-4">
              <div className="relative backdrop-blur-sm bg-white/10 border border-white/20 rounded-md p-3">
                <img src="/logo.png" alt="logo" />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-6 flex-1">
            {isAdmin && (
              <div>
                <div className="mb-4 px-4">
                  <h3 className="text-xs uppercase text-green-300/60 font-bold tracking-wider">
                    Admin Panel
                  </h3>
                  <div className="mt-2 h-px bg-gradient-to-r from-green-400/30 to-transparent"></div>
                </div>
                <div className="space-y-2">
                  <NavItem href="/admin/dashboard" onClick={handleNavItemClick}>
                    Dashboard
                  </NavItem>
                  <NavItem href="/admin/approvals" onClick={handleNavItemClick}>
                    Approvals
                  </NavItem>
                  <NavItem href="/component/manageProjects" onClick={handleNavItemClick}>
                    Project
                  </NavItem>
                  <NavItem href="/component/save-projects" onClick={handleNavItemClick}>
                    Save Project
                  </NavItem>
                  <NavItem href="/component/quotation-list" onClick={handleNavItemClick}>
                    Quotation List Page
                  </NavItem>
                  <NavItem href="/component/SupplierCustomer" onClick={handleNavItemClick}>
                    Supplier And Customer List
                  </NavItem>
                </div>
              </div>
            )}

            {isEmployee && (
              <div>
                <div className="mb-4 px-4">
                  <h3 className="text-xs uppercase text-green-300/60 font-bold tracking-wider">
                    Employee Panel
                  </h3>
                  <div className="mt-2 h-px bg-gradient-to-r from-green-400/30 to-transparent"></div>
                </div>
                <div className="space-y-2">
                  <NavItem href="/employee/dashboard" onClick={handleNavItemClick}>
                    Dashboard
                  </NavItem>
                  <NavItem href="/component/manageProjects" onClick={handleNavItemClick}>
                    Project
                  </NavItem>
                  <NavItem href="/component/save-projects" onClick={handleNavItemClick}>
                    Save Project
                  </NavItem>
                  <NavItem href="/component/quotation-list" onClick={handleNavItemClick}>
                    Quotation List Page
                  </NavItem>
                  <NavItem href="/employee/profile" onClick={handleNavItemClick}>
                    Profile
                  </NavItem>
                </div>
              </div>
            )}
          </nav>

          {/* User Profile */}
          {profile && (
            <div className="mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {profile.displayName?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">
                    {profile.displayName}
                  </div>
                  <div className="text-green-300 text-xs font-medium capitalize">
                    {profile.role}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Logout */}
          <div className="pt-6 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="group w-full flex items-center space-x-3 backdrop-blur-sm bg-red-500/20 border border-red-400/30 text-red-200 rounded-xl px-4 py-3 hover:bg-red-500/30 hover:border-red-400/50 hover:text-red-100 transition-all duration-300 hover:scale-105"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}