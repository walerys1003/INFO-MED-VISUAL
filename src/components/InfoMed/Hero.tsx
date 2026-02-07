import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { specializations } from '@/data/specializations';

const Hero = () => {
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const featuredContent = [
    {
      title: 'Nowe terapie celowane w leczeniu raka płuca',
      category: 'Onkologia',
      tag: 'Przełom',
      description: 'Kompleksowy przegląd najnowszych terapii celowanych w leczeniu niedrobnokomórkowego raka płuca.',
      gradient: 'from-rose-500 to-rose-600'
    },
    {
      title: 'Wytyczne ESC 2024 w leczeniu niewydolności serca',
      category: 'Kardiologia',
      tag: 'Aktualizacja',
      description: 'Nowe rekomendacje Europejskiego Towarzystwa Kardiologicznego.',
      gradient: 'from-red-500 to-red-600'
    },
    {
      title: 'Agonisty GLP-1 w leczeniu otyłości',
      category: 'Diabetologia',
      tag: 'Analiza',
      description: 'Systematyczny przegląd randomizowanych badań oceniających skuteczność.',
      gradient: 'from-amber-500 to-amber-600'
    }
  ];

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-12 section-spacing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Featured Content */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden h-full clinical-card group">
              <div className={`relative h-64 bg-gradient-to-br ${featuredContent[featuredIndex].gradient} p-8 text-white`}>
                <Badge className="absolute top-6 left-6 bg-white/20 backdrop-blur border-white/30 text-white">
                  {featuredContent[featuredIndex].category}
                </Badge>
                <div className="absolute bottom-6 left-6 right-6">
                  <Badge variant="secondary" className="mb-3 bg-white/20 backdrop-blur border-white/30 text-white hover:bg-white/30">
                    {featuredContent[featuredIndex].tag}
                  </Badge>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2 line-clamp-2">
                    {featuredContent[featuredIndex].title}
                  </h2>
                  <p className="text-white/90 text-sm line-clamp-2">
                    {featuredContent[featuredIndex].description}
                  </p>
                </div>
              </div>
              <CardContent className="p-6">
                <Button variant="outline" className="w-full group-hover:bg-rose-700 group-hover:text-white group-hover:border-rose-700 transition-all duration-300">
                  Przeczytaj artykuł
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Daily AI Insight */}
          <div className="space-y-6">
            <Card className="clinical-card group">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg">AI Insight dnia</h3>
                    <p className="text-xs text-slate-500">Wygenerowano dzisiaj</p>
                  </div>
                </div>
                <h4 className="font-serif text-lg font-semibold mb-2 line-clamp-2">
                  Które terapie biologiczne wykazują najlepszą skuteczność w 2024?
                </h4>
                <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                  Analiza 67 badań klinicznych oceniających skuteczność różnych protokołów biologicznych w chorobach autoimmunologicznych.
                </p>
                <Button variant="ghost" className="w-full justify-start group-hover:text-rose-700 group-hover:bg-rose-50 transition-all duration-300">
                  Zobacz analizę
                  <ArrowRight className="ml-auto h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="clinical-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-rose-600" />
                  <h3 className="font-serif font-bold">Statystyki</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Artykułów</span>
                    <span className="font-bold text-slate-900">2,456</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Raportów AI</span>
                    <span className="font-bold text-slate-900">387</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Przypadków klinicznych</span>
                    <span className="font-bold text-slate-900">156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">Ekspertów</span>
                    <span className="font-bold text-slate-900">15</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Specialization Quick Access Pills */}
        <div className="mt-8">
          <div className="mb-4">
            <h3 className="font-serif text-xl font-bold text-slate-900">Szybki dostęp do specjalizacji</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {specializations.slice(0, 10).map((spec) => (
              <Link
                key={spec.id}
                to={`/specialization/${spec.id}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  spec.subscribed
                    ? `bg-${spec.colors.primary} text-white hover:bg-${spec.colors.secondary}`
                    : 'bg-white text-slate-700 hover:bg-slate-100 shadow-sm border border-slate-200'
                }`}
              >
                {spec.namePL}
              </Link>
            ))}
            <Button
              variant="outline"
              className="rounded-full"
            >
              Pokaż wszystkie (20)
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
