import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Clock, ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { specializations } from '@/data/specializations';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('aktualnosci');

  const featuredStory = {
    id: 1,
    title: 'Nowe wytyczne w leczeniu niewydolności serca - przegląd 2024',
    category: 'KARDIOLOGIA',
    summary: 'Europejskie Towarzystwo Kardiologiczne prezentuje nowe rekomendacje dotyczące diagnostyki i leczenia niewydolności serca z uwzględnieniem najnowszych badań klinicznych.',
    author: 'Prof. Jan Kowalski',
    time: '15 minut temu',
    readTime: '8 min',
    isLive: true,
    evidenceLevel: 'A'
  };

  const videoContent = {
    title: 'Webinar: Nowe terapie biologiczne w reumatologii',
    category: 'REUMATOLOGIA',
    duration: '12:34',
    viewers: '1.2k',
    time: 'Dzisiaj, 14:00'
  };

  const newsItems = [
    { id: 1, title: 'Przełom w leczeniu raka płuca - nowe inhibitory', category: 'ONKOLOGIA', time: '2h' },
    { id: 2, title: 'Imunoterapia w chorobach autoimmunologicznych', category: 'REUMATOLOGIA', time: '4h' },
    { id: 3, title: 'Nowe wytyczne cukrzycy typu 2', category: 'DIABETOLOGIA', time: '5h' },
    { id: 4, title: 'Badania nad leczeniem choroby Alzheimera', category: 'NEUROLOGIA', time: '6h' },
    { id: 5, title: 'Zaawansowane techniki operacyjne', category: 'ANESTEZJOLOGIA', time: '8h' }
  ];

  const dailyStats = [
    { label: 'Artykuły', value: '2456', icon: '📄', color: 'text-green-600' },
    { label: 'Raporty AI', value: '387', icon: '📊', color: 'text-sky-500' },
    { label: 'Przypadki', value: '156', icon: '🏥', color: 'text-amber-500' }
  ];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'ONKOLOGIA': 'bg-red-600 text-white',
      'KARDIOLOGIA': 'bg-slate-100 text-slate-700 border border-slate-200',
      'NEUROLOGIA': 'bg-slate-100 text-slate-700 border border-slate-200',
      'DIABETOLOGIA': 'bg-sky-100 text-sky-700',
      'PSYCHIATRIA': 'bg-purple-100 text-purple-700',
      'ANESTEZJOLOGIA': 'bg-amber-100 text-amber-700',
      'REUMATOLOGIA': 'bg-slate-100 text-slate-700 border border-slate-200',
      'PULMONOLOGIA': 'bg-sky-100 text-sky-700'
    };
    return colors[category] || 'bg-slate-100 text-slate-700';
  };

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Hero Grid - 3 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Column 1-2: Featured Story (span 2) */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden border border-slate-200 hover:shadow-md hover:border-slate-300 transition-all duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* Image/Video Area */}
                <div className="relative aspect-video bg-gradient-to-br from-slate-900 to-slate-800 overflow-hidden">
                  {/* Mesh Gradient Overlay */}
                  <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  </div>
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 cursor-pointer">
                      <Play className="w-7 h-7 text-slate-900 ml-1 fill-slate-900" />
                    </div>
                  </div>
                  
                  {/* Live Badge */}
                  {featuredStory.isLive && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-green-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                        NA ŻYWO
                      </Badge>
                    </div>
                  )}

                  {/* Evidence Level */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                      Poziom {featuredStory.evidenceLevel}
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-4 flex flex-col">
                  <Badge className={`text-xs font-semibold uppercase tracking-wide mb-3 w-fit ${getCategoryColor(featuredStory.category)}`}>
                    {featuredStory.category}
                  </Badge>
                  
                  <h2 className="text-2xl font-bold text-slate-900 leading-tight mb-3">
                    {featuredStory.title}
                  </h2>
                  
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {featuredStory.summary}
                  </p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                          JK
                        </div>
                        <span className="text-slate-600 font-medium">{featuredStory.author}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{featuredStory.readTime}</span>
                      </div>
                      <span>{featuredStory.time}</span>
                    </div>
                    
                    <Button className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-md transition-colors duration-150">
                      Czytaj
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Column 3: Video + News List */}
          <div className="space-y-4">
            
            {/* Video Card */}
            <Card className="overflow-hidden border border-slate-200 hover:shadow-md hover:border-slate-300 transition-all duration-200">
              <div className="relative aspect-video bg-slate-900 overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-sky-900/30 to-slate-900" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 cursor-pointer">
                    <Play className="w-6 h-6 text-slate-900 ml-1 fill-slate-900" />
                  </div>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded">
                  {videoContent.duration}
                </div>
                
                {/* Category Badge */}
                <Badge className={`absolute top-2 left-2 text-xs font-semibold ${getCategoryColor(videoContent.category)}`}>
                  {videoContent.category}
                </Badge>
              </div>
              
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold text-slate-900 leading-tight mb-2">
                  {videoContent.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{videoContent.time}</span>
                  <span>👁 {videoContent.viewers}</span>
                </div>
              </CardContent>
            </Card>

            {/* Daily Stats */}
            <Card className="bg-white border border-slate-200">
              <CardContent className="p-4">
                <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-4">
                  Dzisiaj
                </h3>
                <div className="space-y-3">
                  {dailyStats.map((stat, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{stat.icon}</span>
                        <span className="text-sm text-slate-600">{stat.label}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className={`w-4 h-4 ${stat.color}`} />
                        <span className={`text-3xl font-bold ${stat.color}`}>{stat.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* News List */}
            <Card className="bg-white border border-slate-200">
              <CardContent className="p-4">
                <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-3">
                  Najnowsze
                </h3>
                <div className="space-y-0">
                  {newsItems.map((item, index) => (
                    <div 
                      key={item.id}
                      className={`flex items-start gap-3 py-3 ${index < newsItems.length - 1 ? 'border-b border-slate-100' : ''}`}
                    >
                      <span className="text-lg font-bold text-slate-300 w-6 flex-shrink-0">
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <Badge className={`text-[10px] font-semibold uppercase tracking-wide mb-1 ${getCategoryColor(item.category)}`}>
                          {item.category}
                        </Badge>
                        <h4 className="text-sm font-medium text-slate-900 leading-snug hover:text-red-600 cursor-pointer transition-colors">
                          {item.title}
                        </h4>
                        <span className="text-xs text-slate-400">{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category Navigation Bar */}
        <div className="mt-8">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
            {specializations.slice(0, 12).map((spec) => (
              <Link
                key={spec.id}
                to={`/specialization/${spec.id}`}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  activeTab === spec.id.toLowerCase()
                    ? 'bg-red-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-red-600'
                }`}
                onClick={() => setActiveTab(spec.id.toLowerCase())}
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