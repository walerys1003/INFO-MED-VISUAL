import { useEffect, useState } from 'react';
import Header from '@/components/InfoMed/Header';
import Hero from '@/components/InfoMed/Hero';
import SpecializationCard from '@/components/InfoMed/SpecializationCard';
import { Button } from '@/components/ui/button';
import { specializations } from '@/data/specializations';

const Index = () => {
  const [filter, setFilter] = useState<'all' | 'subscribed'>('all');

  const handleToggleSubscription = (id: string) => {
    console.log('Toggle subscription:', id);
  };

  const filteredSpecializations = specializations.filter(spec => {
    if (filter === 'subscribed') return spec.subscribed;
    return true;
  });

  // Initialize scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [filter]); // Re-run when filter changes to observe new elements

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      <main>
        <Hero />
        
        {/* Specializations Section */}
        <section className="py-12">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-[#0F172A] text-fluid-h2 font-bold mb-2">
                  Kanały tematyczne
                </h1>
                <p className="text-[#475569] text-base font-normal">
                  Przeglądaj aktualności z {specializations.length} specjalizacji medycznych
                </p>
              </div>
              
              {/* Filters */}
              <div className="flex gap-2.5">
                <Button
                  variant={filter === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilter('all')}
                  style={
                    filter === 'all'
                      ? { backgroundColor: '#E11D48', color: '#FFFFFF' }
                      : { backgroundColor: 'transparent', color: '#475569', border: '1.5px solid #E2E8F0' }
                  }
                  className={`text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 ${
                    filter === 'all' 
                      ? 'shadow-[0_2px_8px_rgba(225,29,72,0.25)] hover:shadow-[0_4px_16px_rgba(225,29,72,0.35)] hover:-translate-y-0.5' 
                      : 'hover:bg-[#F1F5F9] hover:border-[#CBD5E1]'
                  }`}
                >
                  Wszystkie
                </Button>
                <Button
                  variant={filter === 'subscribed' ? 'default' : 'outline'}
                  onClick={() => setFilter('subscribed')}
                  style={
                    filter === 'subscribed'
                      ? { backgroundColor: '#E11D48', color: '#FFFFFF' }
                      : { backgroundColor: 'transparent', color: '#475569', border: '1.5px solid #E2E8F0' }
                  }
                  className={`text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 ${
                    filter === 'subscribed' 
                      ? 'shadow-[0_2px_8px_rgba(225,29,72,0.35)] hover:shadow-[0_4px_16px_rgba(225,29,72,0.45)] hover:-translate-y-0.5' 
                      : 'hover:bg-[#F1F5F9] hover:border-[#CBD5E1]'
                  }`}
                >
                  Subskrybowane
                </Button>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSpecializations.map((spec, index) => (
                <div 
                  key={spec.id} 
                  className={`animate-on-scroll stagger-${(index % 8) + 1}`}
                >
                  <SpecializationCard
                    specialization={spec}
                    onToggleSubscription={handleToggleSubscription}
                  />
                </div>
              ))}
            </div>

            {filteredSpecializations.length === 0 && (
              <div className="text-center py-16">
                <p className="text-[#475569] text-base font-normal">
                  Brak specjalizacji w tym filtrowaniu
                </p>
                <Button
                  variant="outline"
                  style={{ backgroundColor: 'transparent', color: '#475569', border: '1.5px solid #E2E8F0' }}
                  className="mt-4 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:bg-[#F1F5F9] hover:border-[#CBD5E1]"
                  onClick={() => setFilter('all')}
                >
                  Pokaż wszystkie specjalizacje
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-[#1E293B] to-[#0F172A] border-t border-[#334155]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-white text-fluid-h2 font-bold mb-4">
              Dołącz do społeczności 24 MEDICAL
            </h2>
            <p className="text-[#94A3B8] text-lg font-normal mb-8 max-w-2xl mx-auto leading-relaxed">
              Odblokuj pełny dostęp do artykułów, raportów AI i przypadków klinicznych. 
              Zarejestruj się i zweryfikuj swoje uprawnienia lekarskie.
            </p>
            <Button 
              className="bg-gradient-to-r from-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#881337] text-white text-base font-semibold px-8 py-3.5 rounded-xl shadow-[0_2px_8px_rgba(225,29,72,0.25)] hover:shadow-[0_4px_16px_rgba(225,29,72,0.35)] hover:-translate-y-0.5 transition-all duration-200"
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