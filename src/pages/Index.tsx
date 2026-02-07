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
  };

  const filteredSpecializations = specializations.filter(spec => {
    if (filter === 'subscribed') return spec.subscribed;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Header />
      <main>
        <Hero />
        
        {/* Specializations Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-[#171717] text-2xl font-bold mb-1">
                  Kanały tematyczne
                </h1>
                <p className="text-[#525252] text-sm font-normal">
                  Przeglądaj aktualności z 20 specjalizacji medycznych
                </p>
              </div>
              
              {/* Filters */}
              <div className="flex gap-2">
                <Button
                  variant={filter === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilter('all')}
                  style={
                    filter === 'all'
                      ? { backgroundColor: '#E63946', color: '#FFFFFF' }
                      : { backgroundColor: '#FAFAFA', color: '#404040', border: '1px solid #E5E5E5' }
                  }
                  className="text-sm font-medium px-4 py-2 rounded-md transition-colors duration-200"
                >
                  Wszystkie
                </Button>
                <Button
                  variant={filter === 'subscribed' ? 'default' : 'outline'}
                  onClick={() => setFilter('subscribed')}
                  style={
                    filter === 'subscribed'
                      ? { backgroundColor: '#E63946', color: '#FFFFFF' }
                      : { backgroundColor: '#FAFAFA', color: '#404040', border: '1px solid #E5E5E5' }
                  }
                  className="text-sm font-medium px-4 py-2 rounded-md transition-colors duration-200"
                >
                  Subskrybowane
                </Button>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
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
                <p className="text-[#525252] text-sm font-normal">
                  Brak specjalizacji w tym filtrowaniu
                </p>
                <Button
                  variant="outline"
                  style={{ backgroundColor: '#FAFAFA', color: '#404040', border: '1px solid #E5E5E5' }}
                  className="mt-4 text-sm font-medium px-4 py-2 rounded-md transition-colors duration-200"
                  onClick={() => setFilter('all')}
                >
                  Pokaż wszystkie specjalizacje
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-[#F5F5F5] border-t border-[#E5E5E5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-[#171717] text-3xl font-bold mb-3">
              Dołącz do społeczności 24 MEDICAL
            </h2>
            <p className="text-[#525252] text-base font-normal mb-6 max-w-2xl mx-auto">
              Odblokuj pełny dostęp do artykułów, raportów AI i przypadków klinicznych. 
              Zarejestruj się i zweryfikuj swoje uprawnienia lekarskie.
            </p>
            <Button 
              style={{ backgroundColor: '#E63946', color: '#FFFFFF' }}
              className="text-sm font-medium px-6 py-3 rounded-md transition-colors duration-200"
            >
              Zarejestruj się
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
