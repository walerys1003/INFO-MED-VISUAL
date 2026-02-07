import { useState } from 'react';
import Header from '@/components/InfoMed/Header';
import ContentCard from '@/components/InfoMed/ContentCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Sparkles, Search, TrendingUp, BarChart3, Brain, FileText, ArrowRight } from 'lucide-react';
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
      <section className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-white/20 backdrop-blur border-white/30 text-white">
              <Sparkles className="mr-1 h-3 w-3" />
              AI-Powered Analysis
            </Badge>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Raporty AI generowane automatycznie
            </h1>
            <p className="text-white/90 text-lg mb-8">
              Wgląd w najnowsze badania kliniczne, wytyczne i rekomendacje oparte na analizie tysięcy publikacji medycznych.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Szukaj analizy (np. terapia cukrzycy, immunoterapia)..."
                className="pl-12 h-12 rounded-full bg-white text-slate-900 placeholder:text-slate-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-slate-900 mb-1">
                <FileText className="h-5 w-5 text-purple-600" />
                <span className="font-serif text-2xl font-bold">387</span>
              </div>
              <p className="text-sm text-slate-500">Raportów AI</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-slate-900 mb-1">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span className="font-serif text-2xl font-bold">12,456</span>
              </div>
              <p className="text-sm text-slate-500">Przeanalizowanych publikacji</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-slate-900 mb-1">
                <Brain className="h-5 w-5 text-purple-600" />
                <span className="font-serif text-2xl font-bold">20</span>
              </div>
              <p className="text-sm text-slate-500">Obszarów specjalizacji</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-slate-900 mb-1">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                <span className="font-serif text-2xl font-bold">94%</span>
              </div>
              <p className="text-sm text-slate-500">Dokładność analiz</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Reports Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-slate-900 mb-2">
                Wyróżnione analizy
              </h2>
              <p className="text-slate-600">
                Najważniejsze raporty tygodnia przygotowane przez AI
              </p>
            </div>
            <Button variant="outline">
              Zobacz wszystkie
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

      {/* All Reports Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-2">
              Wszystkie raporty AI
            </h2>
            <p className="text-slate-600">
              Przeglądaj pełną bibliotekę analiz
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge className="bg-purple-600 text-white hover:bg-purple-700 cursor-pointer">
              Wszystkie
            </Badge>
            <Badge variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
              Onkologia
            </Badge>
            <Badge variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
              Kardiologia
            </Badge>
            <Badge variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
              Diabetologia
            </Badge>
            <Badge variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
              Neurologia
            </Badge>
            <Badge variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
              Immunologia
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
          <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-100 clinical-card">
            <CardContent className="p-8 md:p-12">
              <div className="max-w-2xl mx-auto text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-slate-900 mb-4">
                  Zapytaj AI o dowolny temat medyczny
                </h2>
                <p className="text-slate-600 mb-8">
                  Nasza sztuczna inteligencja może przygotować analizę na dowolny temat z zakresu medycyny, opartą na najnowszych badaniach i wytycznych.
                </p>
                <div className="relative max-w-xl mx-auto">
                  <Input
                    type="text"
                    placeholder="np. Jakie są nowe wytyczne w leczeniu nadciśnienia w 2024?"
                    className="h-12 pr-24"
                  />
                  <Button className="absolute right-1 top-1 h-10 px-6 bg-purple-600 hover:bg-purple-700">
                    Zapytaj
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default AIInsights;
