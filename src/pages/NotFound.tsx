import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { FileX, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      '404 Error: User attempted to access non-existent route:',
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center max-w-md px-4">
        <div className="w-24 h-24 bg-rose-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <FileX className="h-12 w-12 text-rose-600" />
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          404
        </h1>
        <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4">
          Strona nie została znaleziona
        </h2>
        <p className="text-slate-600 mb-8">
          Przykro nam, ale strona, której szukasz, nie istnieje lub została przeniesiona.
        </p>
        <Link to="/">
          <Button size="lg" className="bg-rose-700 hover:bg-rose-800">
            <Home className="mr-2 h-4 w-4" />
            Wróć na stronę główną
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
