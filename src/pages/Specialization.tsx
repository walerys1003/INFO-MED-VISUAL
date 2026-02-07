import { useState } from 'react';
import Header from '@/components/InfoMed/Header';
import ContentCard from '@/components/InfoMed/ContentCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, Play, Bell } from 'lucide-react';
import { specializations } from '@/data/specializations';
import { articles, getArticlesBySpecialization } from '@/data/articles';
import { useParams } from 'react-router-dom';

const Specialization = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('aktualnosci');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const specialization = specializations.find(s => s.id === id);

  if (!specialization) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-slate-900 text-2xl font-bold mb-2 font-sans">
              Specjalizacja nie znaleziona
            </h1>
            <p className="text-slate-600 text-sm font-normal">
              Nie znaleziono specjalizacji o podanym identyfikatorze.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const specializationArticles = getArticlesBySpecialization(specialization.id);

  const filteredContent = {
    aktualnosci: specializationArticles.filter(c => c.type === 'article'),
    raporty: specializationArticles.filter(c => c.type === 'ai-report'),
    przypadki: specializationArticles.filter(c => c.type === 'clinical-case')
  };

  const getCategoryColor = () => {
    const categoryMap: Record<string, string> = {
      'onkologia': 'bg-red-600 text-white',
      'kardiologia': 'bg-slate-100 text-slate-700 border border-slate-200',
      'neurologia': 'bg-slate-100 text-slate-700 border border-slate-200',
      'diabetologia': 'bg-sky-100 text-sky-700',
      'psychiatria': 'bg-purple-100 text-purple-700',
      'anestezjologia': 'bg-amber-100 text-amber-700',
    };
    return categoryMap[specialization.id] || 'bg-slate-100 text-slate-700 border border-slate-200';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Channel Header */}
      <section className={`bg-gradient-to-br ${specialization.colors.primary === 'red-600' ? 'from-red-600 to-red-700' : specialization.colors.primary.includes('sky') ? 'from-sky-600 to-sky-700' : 'from-slate-700 to-slate-800'} py-12 text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              <Badge className={`text-xs font-medium uppercase tracking-wide mb-3 ${getCategoryColor()}`}>
                {specialization.namePL.toUpperCase()}
              </Badge>
              <h1 className="text-white text-3xl md:text-4xl font-bold mb-2 leading-tight font-sans">
                {specialization.namePL}
              </h1>
              <p className="text-white/90 text-base font-normal leading-relaxed mb-6">
                {specialization.description}
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">
                    <strong>{specialization.stats.articles}</strong> artykułów
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  <span className="text-sm">
                    <strong>{specialization.stats.reports}</strong> raportów
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  <span className="text-sm">
                    <strong>{specialization.stats.cases}</strong> przypadków
                  </span>
                </div>
              </div>
            </div>

            {/* Subscription Toggle */}
            <div className="flex flex-col gap-3 md:w-fit">
              <Button
                variant="secondary"
                className="bg-white text-red-600 hover:bg-slate-100 text-sm font-medium px-4 py-2 rounded-md border border-slate-200"
                onClick={() => setIsSubscribed(!isSubscribed)}
              >
                {isSubscribed ? (
                  <>
                    <Bell className="mr-2 h-4 w-4" />
                    Zrezygnuj
                  </>
                ) : (
                  <>
                    <Bell className="mr-2 h-4 w-4" />
                    Subskrybuj
                  </>
                )}
              </Button>
              <Badge className="bg-white/20 backdrop-blur text-white border border-white/30 justify-center text-xs">
                {specialization.articleCount} treści
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-white border-b border-slate-200">
              <TabsTrigger
                value="aktualnosci"
                className="text-slate-500 text-sm font-medium px-4 py-2 border-b-2 border-transparent data-[state=active]:border-red-600 data-[state=active]:text-slate-900 transition-colors duration-150"
              >
                Aktualności
                <Badge variant="secondary" className="ml-2 bg-slate-100 text-slate-700 text-xs">
                  {filteredContent.aktualnosci.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="raporty"
                className="text-slate-500 text-sm font-medium px-4 py-2 border-b-2 border-transparent data-[state=active]:border-red-600 data-[state=active]:text-slate-900 transition-colors duration-150"
              >
                Raporty AI
                <Badge variant="secondary" className="ml-2 bg-slate-100 text-slate-700 text-xs">
                  {filteredContent.raporty.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="przypadki"
                className="text-slate-500 text-sm font-medium px-4 py-2 border-b-2 border-transparent data-[state=active]:border-red-600 data-[state=active]:text-slate-900 transition-colors duration-150"
              >
                Przypadki Kliniczne
                <Badge variant="secondary" className="ml-2 bg-slate-100 text-slate-700 text-xs">
                  {filteredContent.przypadki.length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            {/* Content Grid */}
            <TabsContent value="aktualnosci">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredContent.aktualnosci.map((content) => (
                  <ContentCard
                    key={content.id}
                    content={content}
                    specialization={specialization}
                  />
                ))}
              </div>
              {filteredContent.aktualnosci.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-500 text-sm font-normal">
                    Brak artykułów w tej kategorii
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="raporty">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredContent.raporty.map((content) => (
                  <ContentCard
                    key={content.id}
                    content={content}
                    specialization={specialization}
                  />
                ))}
              </div>
              {filteredContent.raporty.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-500 text-sm font-normal">
                    Brak raportów AI w tej kategorii
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="przypadki">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredContent.przypadki.map((content) => (
                  <ContentCard
                    key={content.id}
                    content={content}
                    specialization={specialization}
                  />
                ))}
              </div>
              {filteredContent.przypadki.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-500 text-sm font-normal">
                    Brak przypadków klinicznych w tej kategorii
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Specialization;
