import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Specjalizacje' },
    { path: '/ai-insights', label: 'AI Insights' },
    { path: '/clinical-cases', label: 'Przypadki Kliniczne' },
    { path: '/experts', label: 'Eksperci' },
  ];

  const NavLinks = ({ className = '', onClick }: { className?: string, onClick?: () => void }) => (
    <nav className={`flex gap-1 ${className}`}>
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={onClick}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            isActive(item.path)
              ? 'bg-rose-700 text-white'
              : 'text-slate-600 hover:text-rose-700 hover:bg-rose-50'
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-600 to-rose-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-serif font-bold text-lg">IM</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-serif font-bold text-xl text-slate-900">INFO MED</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex">
            <NavLinks />
          </div>

          {/* Search - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="search"
                placeholder="Szukaj artykułów, przypadków..."
                className="pl-10 bg-slate-50 border-slate-200 focus-visible:ring-rose-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search - Mobile */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-rose-600 rounded-full" />
            </Button>

            {/* Dashboard */}
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>

            {/* Subscription Badge */}
            <Badge variant="outline" className="hidden sm:flex items-center gap-1 border-rose-200 text-rose-700">
              <div className="w-2 h-2 bg-rose-600 rounded-full" />
              Premium
            </Badge>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link
                    to="/"
                    className="px-4 py-3 rounded-xl text-lg font-medium hover:bg-slate-100 transition-colors"
                  >
                    Specjalizacje
                  </Link>
                  <Link
                    to="/ai-insights"
                    className="px-4 py-3 rounded-xl text-lg font-medium hover:bg-slate-100 transition-colors"
                  >
                    AI Insights
                  </Link>
                  <Link
                    to="/clinical-cases"
                    className="px-4 py-3 rounded-xl text-lg font-medium hover:bg-slate-100 transition-colors"
                  >
                    Przypadki Kliniczne
                  </Link>
                  <Link
                    to="/experts"
                    className="px-4 py-3 rounded-xl text-lg font-medium hover:bg-slate-100 transition-colors"
                  >
                    Eksperci
                  </Link>
                  <Link
                    to="/dashboard"
                    className="px-4 py-3 rounded-xl text-lg font-medium hover:bg-slate-100 transition-colors"
                  >
                    Mój Dashboard
                  </Link>
                  <div className="border-t border-slate-200 pt-4 mt-4">
                    <div className="px-4 py-2">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 bg-slate-200 rounded-full" />
                        <div>
                          <div className="text-sm font-medium">Dr Jan Kowalski</div>
                          <div className="text-xs text-slate-500">Kardiologia</div>
                        </div>
                      </div>
                      <Badge variant="outline" className="w-full justify-center border-rose-200 text-rose-700">
                        Premium
                      </Badge>
                    </div>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
