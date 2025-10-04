import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  FileText, 
  Building, 
  MapPin, 
  Users, 
  MessageCircle, 
  Menu, 
  X,
  Bell,
  Settings,
  User
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Documents', href: '/documents', icon: FileText },
  { name: 'Banking', href: '/banking', icon: Building },
  { name: 'Neighborhoods', href: '/neighborhoods', icon: MapPin },
  { name: 'Cultural Guide', href: '/culture', icon: Users },
  { name: 'AI Assistant', href: '/chat', icon: MessageCircle },
];

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black bg-opacity-25" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg">
          <div className="flex items-center justify-between h-16 px-lg border-b border-border">
            <h1 className="text-xl font-bold text-primary">NewLander</h1>
            <button onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="mt-lg px-lg space-y-sm">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-sm py-sm rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-light text-accent'
                      : 'text-text-muted hover:bg-bg-secondary hover:text-text'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-sm" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-1 bg-white border-r border-border">
          <div className="flex items-center h-16 px-lg border-b border-border">
            <h1 className="text-xl font-bold text-primary">NewLander</h1>
          </div>
          <nav className="flex-1 mt-lg px-lg space-y-sm">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-sm py-sm rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-light text-accent'
                      : 'text-text-muted hover:bg-bg-secondary hover:text-text'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-sm" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16 px-lg bg-white border-b border-border">
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-md">
            <button className="p-sm rounded-md hover:bg-bg-secondary transition-colors">
              <Bell className="w-5 h-5 text-text-muted" />
            </button>
            <button className="p-sm rounded-md hover:bg-bg-secondary transition-colors">
              <Settings className="w-5 h-5 text-text-muted" />
            </button>
            <button className="p-sm rounded-md hover:bg-bg-secondary transition-colors">
              <User className="w-5 h-5 text-text-muted" />
            </button>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}