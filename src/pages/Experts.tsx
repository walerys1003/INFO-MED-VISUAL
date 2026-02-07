import { useState } from 'react';
import Header from '@/components/InfoMed/Header';
import ExpertProfile from '@/components/InfoMed/ExpertProfile';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Users, Video, MessageCircle, Search, Filter } from 'lucide-react';
import { experts } from '@/data/experts';
import { specializations } from '@/data/specializations';

const Experts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');

  const filteredExperts = experts.filter(expert => {
    const matchesSearch =
      expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.institution.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialization =
      selectedSpecialization === 'all' ||
      expert.specializations.includes(selectedSpecialization);
    return matchesSearch && matchesSpecialization;
  });

  const featuredWebinars = [
    {
      id: 1,
      title: 'Nowe wytyczne w leczeniu niewydolności serca',
      speaker: 'Prof. dr hab. Marek Zieliński',
      date: '2024-01-25',
      duration: '60 min',
      specialization: 'Kardiologia',
      attendees: 342
    },
    {
      id: 2,
      title: 'Terapie biologiczne w RZS',
      speaker: 'Prof. dr hab. Tomasz Kowalczyk',
      date: '2024-01-28',
      duration: '45 min',
      specialization: 'Reumatologia',
      attendees: 287
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1 rounded mb-4">
              <Users className="h-3 w-3 mr-1" />
              PATRONAT NAUKOWY
            </Badge>
            <h1 className="text-slate-900 text-3xl font-bold mb-2 font-sans">
              Nasi eksperci i patroni
            </h1>
            <p className="text-slate-600 text-lg font-normal mb-6">
              Znani profesorowie i konsultanci naukowi, którzy gwarantują najwyższą jakość publikacji i materiałów edukacyjnych.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Szukaj eksperta (np. Kowalski, Kardiologia)..."
                className="pl-10 h-10 bg-slate-50 border-slate-200 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-6 bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-slate-700 text-3xl font-bold mb-1">{experts.length}</div>
              <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">Ekspertów</div>
            </div>
            <div className="text-center">
              <div className="text-slate-700 text-3xl font-bold mb-1">12</div>
              <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">Profesorów</div>
            </div>
            <div className="text-center">
              <div className="text-slate-700 text-3xl font-bold mb-1">48</div>
              <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">Webinarów</div>
            </div>
            <div className="text-center">
              <div className="text-slate-700 text-3xl font-bold mb-1">2,847</div>
              <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">Odpowiedzi</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-4 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Filter className="h-4 w-4 text-slate-500" />
            <span className="text-sm text-slate-600 font-medium">Specjalizacja:</span>
            <Button
              variant={selectedSpecialization === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedSpecialization('all')}
              className={`${
                selectedSpecialization === 'all'
                  ? 'bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-3 py-1.5 rounded-md transition-colors duration-150'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium px-3 py-1.5 rounded-md border border-slate-200 transition-colors duration-150'
              }`}
            >
              Wszystkie
            </Button>
            {specializations.slice(0, 6).map((spec) => (
              <Button
                key={spec.id}
                variant={selectedSpecialization === spec.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedSpecialization(spec.id)}
                className={`${
                  selectedSpecialization === spec.id
                    ? 'bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-3 py-1.5 rounded-md transition-colors duration-150'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium px-3 py-1.5 rounded-md border border-slate-200 transition-colors duration-150'
                }`}
              >
                {spec.namePL}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Experts Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-slate-900 text-xl font-bold mb-1 font-sans">
              Nasz zespół ekspercki ({filteredExperts.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredExperts.map((expert) => {
              const specs = expert.specializations
                .map(id => specializations.find(s => s.id === id))
                .filter(Boolean);
              
              return (
                <ExpertProfile
                  key={expert.id}
                  expert={expert}
                  specializations={specs as typeof specializations}
                />
              );
            })}
          </div>

          {filteredExperts.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-slate-900 text-xl font-bold mb-2 font-sans">
                Brak ekspertów
              </h3>
              <p className="text-slate-600 text-sm font-normal mb-4">
                Nie znaleziono ekspertów spełniających kryteria wyszukiwania.
              </p>
              <Button
                variant="outline"
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium px-4 py-2 rounded-md border border-slate-200 transition-colors duration-150"
                onClick={() => {
                  setSelectedSpecialization('all');
                  setSearchQuery('');
                }}
              >
                Wyczyść filtry
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Webinars Section */}
      <section className="py-8 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-slate-900 text-xl font-bold mb-1 font-sans">
              Webinary i szkolenia
            </h2>
            <p className="text-slate-600 text-sm font-normal">
              Nadchodzące webinary prowadzone przez naszych ekspertów
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredWebinars.map((webinar) => (
              <Card key={webinar.id} className="border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden">
                <div className="aspect-video bg-slate-900 flex items-center justify-center relative">
                  <Video className="h-12 w-12 text-white/80" />
                  <Badge className="absolute top-3 left-3 bg-sky-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    WEBINAR
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-slate-900 text-lg font-semibold leading-tight line-clamp-2 mb-2 font-sans">
                    {webinar.title}
                  </h3>
                  <p className="text-slate-600 text-sm font-normal mb-3">{webinar.speaker}</p>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span>{webinar.date}</span>
                    <span>•</span>
                    <span>{webinar.attendees} uczestników</span>
                  </div>
                  <Button variant="secondary" className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium px-4 py-2 rounded-md border border-slate-200 transition-colors duration-150">
                    Obejrzyj webinar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experts;
