import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Header = () => {
  const location = useLocation();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  const navItems = [
    { path: '/', label: 'Specjalizacje' },
    { path: '/ai-insights', label: 'AI Insights' },
    { path: '/clinical-cases', label: 'Przypadki Kliniczne' },
    { path: '/experts', label: 'Eksperci' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="h-[72px] glass border-b border-[#E2E8F0] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo Section */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:shadow-glow-primary"
                style={{ backgroundColor: '#E11D48' }}
              >
                <span className="text-white font-bold text-sm">24</span>
              </div>
              <span className="text-[#0F172A] font-semibold text-lg hidden sm:block tracking-tight">
                24 MEDICAL
              </span>
            </Link>
            
            {/* Primary Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200 ${
                    isActive(item.path)
                      ? 'bg-[#FFF1F2] text-[#E11D48]'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]'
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
              <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200 ${
                isSearchFocused ? 'text-[#E11D48]' : 'text-[#94A3B8]'
              }`} />
              <Input
                type="search"
                placeholder="Szukaj..."
                className={`pl-11 h-10 border-transparent transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 ${
                  isSearchFocused 
                    ? 'w-[280px] bg-white border-[#E11D48]' 
                    : 'w-[220px] bg-[#F1F5F9] hover:bg-white'
                }`}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
            </div>

            {/* Notifications */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-10 w-10 text-[#475569] hover:text-[#E11D48] hover:bg-[#F1F5F9] rounded-xl transition-all duration-200"
            >
              <Bell className="h-4 w-4" />
            </Button>

            {/* Mobile Menu Button */}
            <Button 
              variant="ghost" 
              size="icon"
              className="md:hidden h-10 w-10 text-[#475569] hover:text-[#E11D48] hover:bg-[#F1F5F9] rounded-xl"
            >
              <Menu className="h-5 w-5" />
            </Button>

            {/* Strefa Lekarza Button */}
            <Button 
              className="bg-gradient-to-r from-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#881337] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-[0_2px_8px_rgba(225,29,72,0.25)] hover:shadow-[0_4px_16px_rgba(225,29,72,0.35)] hover:-translate-y-0.5 transition-all duration-200"
            >
              STREFA LEKARZA
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;