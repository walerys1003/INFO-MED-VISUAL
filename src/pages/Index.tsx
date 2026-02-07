import Header from '@/components/InfoMed/Header';
import Hero from '@/components/InfoMed/Hero';
import SpecializationCard from '@/components/InfoMed/SpecializationCard';
import { Button } from '@/components/ui/button';
import { specializations } from '@/data/specializations';
import { useState } from 'react';

const Index = () => {
  const [filter, setFilter] = useState<'all' | 'subscribed'>('all');

  const handleToggleSubscription = (id: string) => {
    console.log('Toggle subscription:', id);
    // In real app, this would update state or call API
  };

  const filteredSpecializations = specializations.filter(spec => {
    if (filter === 'subscribed') return spec.subscribed;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main>
        <Hero />
        
        {/* Specializations Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                  Specjalizacje medyczne
                </h1>
                <p className="text-slate-600">
                  Przeglądaj 20 kanałów tematycznych z najnowszymi artykułami, raportami AI i przypadkami klinicznymi
                </p>
              </div>
              
              {/* Filters */}
              <div className="flex gap-2">
                <Button
                  variant={filter === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilter('all')}
                  className="rounded-full"
                >
                  Wszystkie
                </Button>
                <Button
                  variant={filter === 'subscribed' ? 'default' : 'outline'}
                  onClick={() => setFilter('subscribed')}
                  className="rounded-full"
                >
                  Subskrybowane
                </Button>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSpecializations.map((spec) => (
                <SpecializationCard
                  key={spec.id}
                  specialization={spec}
                  onToggleSubscription={handleToggleSubscription}
                />
              ))}
            </div>

            {filteredSpecializations.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-500 text-lg">
                  Brak specjalizacji w tym filtrowaniu
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setFilter('all')}
                >
                  Pokaż wszystkie specjalizacje
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-rose-700 to-rose-800 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Odblokuj pełny dostęp do treści premium
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Zweryfikuj swoje uprawnienia lekarskie i uzyskaj dostęp do ekskluzywnych artykułów,
              raportów AI i przypadków klinicznych z pełnymi wyjaśnieniami.
            </p>
            <Button
              size="lg"
              className="bg-white text-rose-700 hover:bg-white/90 rounded-full"
            >
              Zweryfikuj uprawnienia
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;