import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Clock, TrendingUp, FileText, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { specializations } from '@/data/specializations';

const Hero = () => {
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const featuredContent = [
    {
      id: 1,
      title: 'Nowe wytyczne w leczeniu niewydolności serca - przegląd 2024',
      category: 'Kardiologia',
      tag: 'AKTUALIZACJA',
      description: 'Europejskie Towarzystwo Kardiologiczne prezentuje nowe rekomendacje dotyczące diagnostyki i leczenia niewydolności serca z uwzględnieniem najnowszych badań klinicznych.',
      gradient: 'from-[#DC2626] to-[#B91C1C]'
    },
    {
      id: 2,
      title: 'Terapie celowane w leczeniu raka płuca',
      category: 'Onkologia',
      tag: 'NOWOŚĆ',
      description: 'Przegląd najnowszych terapii celowanych w leczeniu niedrobnokomórkowego raka płuca, w tym inhibitory EGFR, ALK, ROS1 i nowe cząsteczki.',
      gradient: 'from-[#E11D48] to-[#BE123C]'
    },
    {
      id: 3,
      title: 'Immunoterapia w chorobach autoimmunologicznych',
      category: 'Reumatologia',
      tag: 'PRZEŁOM',
      description: 'Systematyczny przegląd badań oceniających skuteczność terapii biologicznych w reumatoidalnym zapaleniu stawów i innych chorobach autoimmunologicznych.',
      gradient: 'from-[#7C3AED] to-[#6366F1]'
    }
  ];

  const dailyStats = {
    articles: 2456,
    reports: 387,
    cases: 156
  };

  return (
    <section className="hero-gradient py-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured Story - Left Column */}
          <div className="lg:col-span-2">
            <div className="group relative overflow-hidden rounded-[24px] shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div 
                className={`relative aspect-video bg-gradient-to-br ${featuredContent[featuredIndex].gradient}`}
              >
                {/* Category Tag */}
                <div className="absolute top-6 left-6">
                  <span className="badge-specialty" style={{ '--color': '#E11D48', '--color-dark': '#BE123C' } as React.CSSProperties}>
                    {featuredContent[featuredIndex].tag}
                  </span>
                </div>
                
                {/* Play Button 2026 */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="play-button-2026">
                    <Play className="h-8 w-8 text-white ml-1" fill="white" />
                  </div>
                </div>

                {/* Image Overlay */}
                <div className="absolute inset-0 video-overlay p-6 flex flex-col justify-end">
                  <span className="badge-live mb-3">
                    NA ŻYWO
                  </span>
                  <h2 className="text-white text-fluid-h2 font-bold leading-tight">
                    {featuredContent[featuredIndex].title}
                  </h2>
                  <p className="text-white/90 text-base font-normal leading-relaxed line-clamp-2 mt-3">
                    {featuredContent[featuredIndex].description}
                  </p>
                  <div className="flex items-center gap-2 text-white/80 text-sm mt-4">
                    <Clock className="h-4 w-4" />
                    <span>15 minut temu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Video & Stats Panel */}
          <div className="space-y-6">
            {/* Video Card with Glassmorphism */}
            <div className="relative group overflow-hidden rounded-[20px] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-video bg-[#0F172A] flex items-center justify-center">
                {/* Glassmorphism overlay */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_0_8px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_0_12px_rgba(255,255,255,0.15)]">
                    <Play className="h-7 w-7 text-[#0F172A] ml-1" />
                  </div>
                </div>
                {/* Duration Badge */}
                <span className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-lg">
                  12:34
                </span>
              </div>
            </div>

            {/* Stats Panel 2026 */}
            <div className="stats-panel-2026 shadow-xl">
              <h3 className="text-white text-xl font-semibold mb-6">Dzisiaj</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#16A34A] to-[#15803D] flex items-center justify-center shrink-0 shadow-lg">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#86EFAC] mb-1">
                      Artykuły
                    </div>
                    <div className="stat-number-2026 tabular-nums">
                      {dailyStats.articles}
                    </div>
                    <div className="text-[#94A3B8] text-sm mt-1">
                      nowych publikacji
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center shrink-0 shadow-lg">
                    <TrendingUp className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#7DD3FC] mb-1">
                      Raporty AI
                    </div>
                    <div className="stat-number-2026 tabular-nums">
                      {dailyStats.reports}
                    </div>
                    <div className="text-[#94A3B8] text-sm mt-1">
                      analizy z gotowymi wnioskami
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center shrink-0 shadow-lg">
                    <Activity className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#FCD34D] mb-1">
                      Przypadki
                    </div>
                    <div className="stat-number-2026 tabular-nums">
                      {dailyStats.cases}
                    </div>
                    <div className="text-[#94A3B8] text-sm mt-1">
                      nowych przypadków klinicznych
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Navigation Bar 2026 */}
        <div className="mt-8">
          <div className="tabs-container-2026">
            {specializations.slice(0, 10).map((spec, index) => (
              <Link
                key={spec.id}
                to={`/specialization/${spec.id}`}
                className={`tab-2026 ${spec.id === 'onkologia' ? 'active' : ''} stagger-${(index % 8) + 1}`}
              >
                {spec.namePL}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;