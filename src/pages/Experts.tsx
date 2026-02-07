import { useState } from 'react';
import Header from '@/components/InfoMed/Header';
import ExpertProfile from '@/components/InfoMed/ExpertProfile';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Users, Video, MessageCircle, Search, Filter } from 'lucide-react';
import { experts, getExpertsBySpecialization } from '@/data/experts';
import { specializations } from '@/data/specializations';

const Experts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState<string | 'all'>('all');

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          expert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          expert.institution.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSpecialization = selectedSpecialization === 'all' ||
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
      title: 'Terapie biologiczne w RZS - aktualny stan wiedzy',
      speaker: 'Prof. dr hab. Tomasz Kowalczyk',
      date: '2024-01-28',
      duration: '45 min',
      specialization: 'Reumatologia',
      attendees: 287
    },
    {
      id: 3,
      title: 'Post-COVID: długoterminowe powikłania',
      speaker: 'Prof. dr hab. Magda Zielińska',
      date: '2024-02-02',
      duration: '55 min',
      specialization: 'Infekcjologia',
      attendees: 456
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold">Eksperci i Patroni</h1>
              <p className="text-white/90 text-lg">Zespół wybitnych specjalistów i profesorów</p>
            </div>
          </div>
          <p className="text-white/80 max-w-2xl mt-4">
            Nasi eksperci to uznane autorytety w swoich dziedzinach. Poznaj zespołu naukowy, który nadaje ton naszemu portalowi i odpowiada na Twoje pytania.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-6 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="search"
                placeholder="Szukaj ekspertów..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Specialization Filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="h-4 w-4 text-slate-500" />
              <span className="text-sm text-slate-600 mr-2">Specjalizacja:</span>
              <Button
                variant={selectedSpecialization === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedSpecialization('all')}
                className="rounded-full"
              >
                Wszystkie
              </Button>
              {specializations.slice(0, 6).map(spec => (
                <Button
                  key={spec.id}
                  variant={selectedSpecialization === spec.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedSpecialization(spec.id)}
                  className="rounded-full"
                >
                  {spec.namePL}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experts Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Nasz zespół ekspercki ({filteredExperts.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredExperts.map((expert) => {
              const expertSpecs = expert.specializations
                .map(id => specializations.find(s => s.id === id))
                .filter(Boolean);
              
              return (
                <ExpertProfile
                  key={expert.id}
                  expert={expert}
                  specializations={expertSpecs as typeof specializations}
                />
              );
            })}
          </div>

          {filteredExperts.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-slate-900 mb-2">
                Brak ekspertów
              </h3>
              <p className="text-slate-600 mb-4">
                Nie znaleziono ekspertów pasujących do wybranych filtrów.
              </p>
              <Button
                variant="outline"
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

      {/* Featured Webinars */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-2">
              Webinary i szkolenia
            </h2>
            <p className="text-slate-600">
              Nadchodzące i archiwalne webinary prowadzone przez naszych ekspertów
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredWebinars.map((webinar) => (
              <Card key={webinar.id} className="clinical-card group overflow-hidden">
                <div className="h-40 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Video className="h-16 w-16 text-white/80" />
                </div>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-3">
                    {webinar.specialization}
                  </Badge>
                  <h3 className="font-serif font-bold text-lg mb-2 line-clamp-2">
                    {webinar.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">{webinar.speaker}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Video className="h-3 w-3" />
                      <span>{webinar.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>{webinar.attendees} uczestników</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Obejrzyj webinar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Discussion Forum Preview */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="clinical-card">
            <CardContent className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                    Forum dyskusyjne
                  </h2>
                  <p className="text-slate-600">
                    Dołącz do dyskusji z ekspertami i innymi lekarzami
                  </p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Otwórz forum
                </Button>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                      <MessageCircle className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900 mb-1">
                        Nowe podejście do leczenia cukrzycy typu 2
                      </h4>
                      <p className="text-sm text-slate-600 mb-2">
                        Czy ktoś ma doświadczenie z nowymi agonistami GLP-1 u pacjentów...
                      </p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>Dr Anna Nowak</span>
                        <span>•</span>
                        <span>15 odpowiedzi</span>
                        <span>•</span>
                        <span>2 godziny temu</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Experts;
