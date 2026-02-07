import { useState } from 'react';
import Header from '@/components/InfoMed/Header';
import ContentCard from '@/components/InfoMed/ContentCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, FileText, BarChart3, Clock } from 'lucide-react';
import { specializations } from '@/data/specializations';
import { articles, getArticlesByType } from '@/data/articles';

const AIInsights = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const aiReports = getArticlesByType('ai-report');

  const featuredReports = aiReports.slice(0, 3);
  const allReports = aiReports;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="inline-flex items-center gap-1.5 bg-sky-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            AI-POWERED
          </Badge>
          <h1 className="text-slate-900 text-3xl font-bold mb-2 font-sans">
            Raporty AI
          </h1>
          <p className="text-slate-600 text-base font-normal max-w-2xl mb-6">
            Analiza automatyczna najnowszych badań klinicznych, wytycznych i rekomendacji oparta na tysiącach publikacji medycznych.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Szukaj analizy (np. terapia cukrzycy, immunoterapia)..."
              className="pl-10 h-10 bg-slate-50 border-slate-200 text-sm focus-visible:ring-sky-500 w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-6 bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="border border-slate-200 rounded-lg">
              <CardContent className="p-4 text-center">
                <div className="bg-green-600 w-5 h-5 rounded flex items-center justify-center mx-auto mb-2">
                  <FileText className="h-3 w-3 text-white" />
                </div>
                <div className="text-green-600 text-3xl font-bold mb-1">{allReports.length}</div>
                <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">Raportów AI</div>
              </CardContent>
            </Card>
            <Card className="border border-slate-200 rounded-lg">
              <CardContent className="p-4 text-center">
                <div className="bg-sky-500 w-5 h-5 rounded flex items-center justify-center mx-auto mb-2">
                  <BarChart3 className="h-3 w-3 text-white" />
                </div>
                <div className="text-sky-500 text-3xl font-bold mb-1">12,456</div>
                <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">Przeanalizowanych publikacji</div>
              </CardContent>
            </Card>
            <Card className="border border-slate-200 rounded-lg">
              <CardContent className="p-4 text-center">
                <div className="bg-slate-700 w-5 h-5 rounded flex items-center justify-center mx-auto mb-2">
                  <Search className="h-3 w-3 text-white" />
                </div>
                <div className="text-slate-700 text-3xl font-bold mb-1">20</div>
                <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">Obszarów specjalizacji</div>
              </CardContent>
            </Card>
            <Card className="border border-slate-200 rounded-lg">
              <CardContent className="p-4 text-center">
                <div className="bg-slate-700 w-5 h-5 rounded flex items-center justify-center mx-auto mb-2">
                  <Clock className="h-3 w-3 text-white" />
                </div>
                <div className="text-slate-700 text-3xl font-bold mb-1">94%</div>
                <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">Dokładność analiz</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Reports */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-1 font-sans">
                Wyróżnione analizy
              </h2>
              <p className="text-slate-600 text-sm font-normal">
                Najważniejsze raporty tygodnia przygotowane przez AI
              </p>
            </div>
            <Button variant="secondary" className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium px-4 py-2 rounded-md border border-slate-200 transition-colors duration-150">
              Zobacz wszystkie
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredReports.map((report) => {
              const spec = specializations.find(s => s.id === report.specializationId);
              return (
                <ContentCard
                  key={report.id}
                  content={report}
                  specialization={spec}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* All Reports */}
      <section className="py-8 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-slate-900 text-xl font-bold mb-1 font-sans">
              Wszystkie raporty AI
            </h2>
            <p className="text-slate-600 text-sm font-normal">
              Przeglądaj pełną bibliotekę analiz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allReports.map((report) => {
              const spec = specializations.find(s => s.id === report.specializationId);
              return (
                <ContentCard
                  key={report.id}
                  content={report}
                  specialization={spec}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Ask AI Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-slate-50 border-slate-200 rounded-lg">
            <CardContent className="p-6 md:p-8 text-center">
              <div className="bg-slate-700 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-slate-900 text-2xl font-bold mb-2 font-sans">
                Zapytaj AI o dowolny temat medyczny
              </h2>
              <p className="text-slate-600 text-base font-normal mb-6 max-w-xl mx-auto">
                Nasza sztuczna inteligencja może przygotować analizę na dowolny temat z zakresu medycyny, opartą na najnowszych badaniach i wytycznych.
              </p>
              <div className="relative max-w-xl mx-auto">
                <Input
                  type="text"
                  placeholder="np. Jakie są nowe wytyczne w leczeniu nadciśnienia w 2024?"
                  className="h-10 pr-24 bg-white"
                />
                <Button className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-6 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium rounded-md transition-colors duration-150">
                  Zapytaj
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default AIInsights;
