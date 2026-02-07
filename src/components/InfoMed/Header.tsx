import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const Header = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Specjalizacje' },
    { path: '/ai-insights', label: 'AI Insights' },
    { path: '/clinical-cases', label: 'Przypadki Kliniczne' },
    { path: '/experts', label: 'Eksperci' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="h-14 bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo Section */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">24</span>
              </div>
              <span className="text-slate-900 font-semibold text-lg hidden sm:block">
                24 MEDICAL
              </span>
            </Link>
            
            {/* Primary Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium px-4 py-1.5 rounded-md transition-colors duration-150 ${
                    isActive(item.path)
                      ? 'bg-red-600 text-white'
                      : 'text-slate-700 hover:text-red-600'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="search"
                placeholder="Szukaj..."
                className="pl-10 h-9 w-64 bg-slate-50 border-slate-200 text-sm focus-visible:ring-red-500"
              />
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-600 hover:text-red-600 hover:bg-slate-50 transition-colors duration-150">
              <Bell className="h-4 w-4" />
            </Button>

            {/* Strefa Lekarza Button */}
            <Button className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors duration-150">
              STREFA LEKARZA
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
