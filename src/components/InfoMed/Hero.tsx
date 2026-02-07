import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
      gradient: 'from-[#262626] to-[#171717]'
    },
    {
      id: 3,
      title: 'Immunoterapia w chorobach autoimmunologicznych',
      category: 'Reumatologia',
      tag: 'PRZEŁOM',
      description: 'Systematyczny przegląd badań oceniających skuteczność terapii biologicznych w reumatoidalnym zapaleniu stawów i innych chorobach autoimmunologicznych.',
      gradient: 'from-[#404040] to-[#262626]'
    }
  ];

  const dailyStats = {
    articles: 2456,
    reports: 387,
    cases: 156
  };

  return (
    <section className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured Story - Left Column */}
          <div className="lg:col-span-2">
            <div className="group relative overflow-hidden rounded-lg border border-[#E5E5E5] shadow-sm hover:shadow-md hover:border-[#D4D4D4] transition-all duration-200">
              <div 
                className={`relative aspect-video bg-gradient-to-br ${featuredContent[featuredIndex].gradient}`}
              >
                {/* Category Tag */}
                <div className="absolute top-4 left-4">
                  <Badge 
                    className={`text-xs font-medium uppercase tracking-wide ${
                      featuredContent[featuredIndex].category === 'Onkologia'
                        ? 'bg-[#E11D48] text-white'
                        : 'bg-[#FAFAFA] text-[#404040] border border-[#E5E5E5]'
                    }`}
                  >
                    {featuredContent[featuredIndex].tag}
                  </Badge>
                </div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                    <Play className="h-5 w-5 text-[#E63946] ml-0.5" />
                  </div>
                </div>

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex flex-col justify-end">
                  <Badge 
                    className="inline-flex items-center gap-1.5 bg-[#22C55E] text-white text-xs font-semibold px-3 py-1 rounded-full w-fit mb-2"
                  >
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    NA ŻYWO
                  </Badge>
                  <h2 className="text-white text-2xl md:text-3xl font-bold leading-tight">
                    {featuredContent[featuredIndex].title}
                  </h2>
                  <p className="text-white/90 text-sm font-normal leading-relaxed line-clamp-2 mt-2">
                    {featuredContent[featuredIndex].description}
                  </p>
                  <div className="flex items-center gap-1 text-white/80 text-xs mt-3">
                    <Clock className="h-3 w-3" />
                    <span>15 minut temu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Video & News Cards */}
          <div className="space-y-6">
            {/* Video Card */}
            <div className="relative group overflow-hidden rounded-lg border border-[#E5E5E5] shadow-sm hover:shadow-md hover:border-[#D4D4D4] transition-all duration-200">
              <div className="aspect-video bg-[#171717] flex items-center justify-center">
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                    <Play className="h-5 w-5 text-[#171717] ml-0.5" />
                  </div>
                </div>
                {/* Duration Badge */}
                <Badge className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  12:34
                </Badge>
              </div>
            </div>

            {/* Daily Stats Card */}
            <Card className="border border-[#E5E5E5] rounded-lg">
              <CardContent className="p-4">
                <h3 className="text-[#171717] text-lg font-semibold mb-4">Dzisiaj</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div 
                      className="w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: '#22C55E' }}
                    >
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    </div>
                    <div>
                      <div 
                        className="text-xs font-medium uppercase tracking-wide"
                        style={{ color: '#22C55E' }}
                      >
                        NA ŻYWO
                      </div>
                      <div className="text-[#171717] text-3xl font-bold">
                        {dailyStats.articles}
                      </div>
                      <div className="text-[#A3A3A3] text-xs">
                        artykułów
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Navigation Bar */}
        <div className="mt-8 bg-white border-b border-[#E5E5E5]">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-2">
              {specializations.slice(0, 8).map((spec) => (
                <Link
                  key={spec.id}
                  to={`/specialization/${spec.id}`}
                  className={`text-sm font-medium px-4 py-2 border-b-2 transition-colors duration-200 ${
                    spec.id === 'onkologia'
                      ? 'border-[#E63946] text-[#171717]'
                      : 'border-transparent text-[#525252] hover:text-[#E63946]'
                  }`}
                >
                  {spec.namePL}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
