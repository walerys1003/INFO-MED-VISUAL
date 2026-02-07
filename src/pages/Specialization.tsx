import { useParams } from 'react-router-dom';
import { useState } from 'react';
import Header from '@/components/InfoMed/Header';
import ContentCard from '@/components/InfoMed/ContentCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Brain, Stethoscope, Bell, BellOff, Filter } from 'lucide-react';
import { specializations } from '@/data/specializations';
import { articles, getArticlesBySpecialization } from '@/data/articles';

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
            <h1 className="font-serif text-3xl font-bold text-slate-900 mb-4">
              Specjalizacja nie znaleziona
            </h1>
            <p className="text-slate-600">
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

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Channel Header */}
      <section className={`relative bg-gradient-to-br ${specialization.colors.gradient} py-16 text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              <Badge className="mb-4 bg-white/20 backdrop-blur border-white/30 text-white">
                {specialization.nameEN}
              </Badge>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                {specialization.namePL}
              </h1>
              <p className="text-white/90 text-lg mb-6 max-w-2xl">
                {specialization.description}
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  <span className="text-sm">
                    <strong>{specialization.stats.articles}</strong> artykułów
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  <span className="text-sm">
                    <strong>{specialization.stats.reports}</strong> raportów AI
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5" />
                  <span className="text-sm">
                    <strong>{specialization.stats.cases}</strong> przypadków
                  </span>
                </div>
              </div>
            </div>

            {/* Subscription Toggle */}
            <div className="flex flex-col gap-3">
              <Button
                variant="secondary"
                className="bg-white text-rose-700 hover:bg-white/90 rounded-full"
                onClick={() => setIsSubscribed(!isSubscribed)}
              >
                {isSubscribed ? (
                  <>
                    <BellOff className="mr-2 h-4 w-4" />
                    Zrezygnuj
                  </>
                ) : (
                  <>
                    <Bell className="mr-2 h-4 w-4" />
                    Subskrybuj
                  </>
                )}
              </Button>
              <Badge className="bg-white/20 backdrop-blur border-white/30 text-white justify-center">
                {specialization.articleCount} treści
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="bg-white rounded-full p-1 shadow-sm">
              <TabsTrigger
                value="aktualnosci"
                className="rounded-full data-[state=active]:bg-rose-700 data-[state=active]:text-white"
              >
                Aktualności
                <Badge variant="secondary" className="ml-2 bg-slate-200 text-slate-700">
                  {filteredContent.aktualnosci.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="raporty"
                className="rounded-full data-[state=active]:bg-rose-700 data-[state=active]:text-white"
              >
                Raporty AI
                <Badge variant="secondary" className="ml-2 bg-slate-200 text-slate-700">
                  {filteredContent.raporty.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="przypadki"
                className="rounded-full data-[state=active]:bg-rose-700 data-[state=active]:text-white"
              >
                Przypadki Kliniczne
                <Badge variant="secondary" className="ml-2 bg-slate-200 text-slate-700">
                  {filteredContent.przypadki.length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            {/* Filter Bar */}
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-slate-500" />
                <span className="text-sm text-slate-600">
                  Sortuj po:
                </span>
                <Button variant="ghost" size="sm" className="text-slate-700">
                  Najnowsze
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-500">
                  Najpopularniejsze
                </Button>
              </div>
            </div>

            {/* Content Grid */}
            <TabsContent value="aktualnosci">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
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
                  <p className="text-slate-500">Brak artykułów w tej kategorii</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="raporty">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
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
                  <p className="text-slate-500">Brak raportów AI w tej kategorii</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="przypadki">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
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
                  <p className="text-slate-500">Brak przypadków klinicznych w tej kategorii</p>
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
