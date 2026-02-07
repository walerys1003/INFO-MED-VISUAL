import { useState } from 'react';
import Header from '@/components/InfoMed/Header';
import ClinicalCaseCard from '@/components/InfoMed/ClinicalCaseCard';
import QuizInterface from '@/components/InfoMed/QuizInterface';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Stethoscope, Filter, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { clinicalCases, getCasesByDifficulty } from '@/data/clinicalCases';
import { specializations } from '@/data/specializations';
import { ClinicalCase as ClinicalCaseType, QuizState, Difficulty } from '@/types';

const ClinicalCases = () => {
  const [activeCase, setActiveCase] = useState<ClinicalCaseType | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCases = clinicalCases.filter(c => {
    const matchesDifficulty = difficultyFilter === 'all' || c.difficulty === difficultyFilter;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.scenario.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesSearch;
  });

  const handleCompleteQuiz = (results: QuizState) => {
    console.log('Quiz completed:', results);
    setActiveCase(null);
  };

  if (activeCase) {
    const specialization = specializations.find(s => s.id === activeCase.specializationId);
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Button
              variant="ghost"
              onClick={() => setActiveCase(null)}
              className="mb-6"
            >
              ← Wróć do listy przypadków
            </Button>
            <div className="mb-6">
              <h1 className="font-serif text-3xl font-bold text-slate-900 mb-2">
                {activeCase.title}
              </h1>
              {specialization && (
                <Badge variant="outline" className={`border-${specialization.colors.primary} text-${specialization.colors.primary}`}>
                  {specialization.namePL}
                </Badge>
              )}
            </div>
            <QuizInterface caseData={activeCase} onComplete={handleCompleteQuiz} onCancel={() => setActiveCase(null)} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold">Przypadki Kliniczne</h1>
              <p className="text-white/90 text-lg">Interaktywne studia przypadków z quizami</p>
            </div>
          </div>
          <p className="text-white/80 max-w-2xl mt-4">
            Testuj swoją wiedzę kliniczną, rozwiązując interaktywne przypadki medyczne.
            Otrzymuj natychmiastową informację zwrotną i analizę decyzji terapeutycznych.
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
                placeholder="Szukaj przypadków..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Difficulty Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="h-4 w-4 text-slate-500" />
              <span className="text-sm text-slate-600 mr-2">Poziom trudności:</span>
              <Button
                variant={difficultyFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDifficultyFilter('all')}
                className="rounded-full"
              >
                Wszystkie
              </Button>
              <Button
                variant={difficultyFilter === 'basic' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDifficultyFilter('basic')}
                className="rounded-full"
              >
                Podstawowy
              </Button>
              <Button
                variant={difficultyFilter === 'intermediate' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDifficultyFilter('intermediate')}
                className="rounded-full"
              >
                Średniozaawansowany
              </Button>
              <Button
                variant={difficultyFilter === 'advanced' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDifficultyFilter('advanced')}
                className="rounded-full"
              >
                Zaawansowany
              </Button>
              <Button
                variant={difficultyFilter === 'expert' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDifficultyFilter('expert')}
                className="rounded-full"
              >
                Ekspert
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Dostępne przypadki ({filteredCases.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCases.map((caseItem) => {
              const specialization = specializations.find(s => s.id === caseItem.specializationId);
              return (
                <ClinicalCaseCard
                  key={caseItem.id}
                  clinicalCase={caseItem}
                  specialization={specialization}
                  onClick={() => setActiveCase(caseItem)}
                />
              );
            })}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-12">
              <Stethoscope className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold text-slate-900 mb-2">
                Brak przypadków
              </h3>
              <p className="text-slate-600 mb-4">
                Nie znaleziono przypadków pasujących do wybranych filtrów.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setDifficultyFilter('all');
                  setSearchQuery('');
                }}
              >
                Wyczyść filtry
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ClinicalCases;
