import { useState } from 'react';
import Header from '@/components/InfoMed/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Bell, Settings, Bookmark, Clock, BookOpen, FileText, Brain, Stethoscope, CheckCircle } from 'lucide-react';
import { specializations } from '@/data/specializations';
import { articles } from '@/data/articles';

const Dashboard = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [inAppNotifications, setInAppNotifications] = useState(true);
  const [notificationFrequency, setNotificationFrequency] = useState<'immediate' | 'daily' | 'weekly'>('daily');

  const subscribedSpecializations = specializations.filter(s => s.subscribed);
  const savedArticles = articles.slice(0, 5);

  const activityHistory = [
    { id: 1, type: 'quiz', title: 'Rozwiązano przypadek kliniczny: 62-letnia pacjentka z rakiem piersi', date: '2024-01-20', score: '80%' },
    { id: 2, type: 'read', title: 'Przeczytano: Wytyczne ESC 2024 w leczeniu niewydolności serca', date: '2024-01-19' },
    { id: 3, type: 'subscribe', title: 'Subskrypcja: Onkologia', date: '2024-01-18' },
    { id: 4, type: 'quiz', title: 'Rozwiązano przypadek kliniczny: Młody pacjent z OZW', date: '2024-01-17', score: '60%' },
    { id: 5, type: 'read', title: 'Przeczytano: Nowe terapie celowane w raku płuca', date: '2024-01-16' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Profile Header */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-rose-700">JK</span>
            </div>
            <div className="flex-1">
              <h1 className="font-serif text-3xl font-bold mb-1">Dr Jan Kowalski</h1>
              <p className="text-slate-300 mb-3">Specjalista Kardiologii</p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-rose-700 text-white">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Weryfikacja zweryfikowana
                </Badge>
                <Badge variant="outline" className="border-white/20 text-white">
                  Premium
                </Badge>
              </div>
            </div>
            <Button variant="secondary" className="bg-white/20 backdrop-blur hover:bg-white/30">
              <Settings className="mr-2 h-4 w-4" />
              Ustawienia
            </Button>
          </div>
        </div>
      </section>

      <main className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* My Subscriptions */}
              <Card className="clinical-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-rose-600" />
                    <h2 className="font-serif text-xl font-bold">Moje subskrypcje</h2>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {subscribedSpecializations.map((spec) => (
                      <div
                        key={spec.id}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${spec.colors.gradient} rounded-lg flex items-center justify-center text-white`}>
                            <BookOpen className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-medium text-slate-900">{spec.namePL}</h3>
                            <p className="text-xs text-slate-500">{spec.articleCount} treści</p>
                          </div>
                        </div>
                        <Switch />
                      </div>
                    ))}
                    {subscribedSpecializations.length === 0 && (
                      <p className="text-center text-slate-500 py-8">
                        Nie masz żadnych subskrypcji. Przeglądaj specjalizacje, aby subskrybować.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Saved Articles */}
              <Card className="clinical-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Bookmark className="h-5 w-5 text-rose-600" />
                    <h2 className="font-serif text-xl font-bold">Zapisane artykuły</h2>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {savedArticles.map((article) => (
                      <div
                        key={article.id}
                        className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <div className="flex-1">
                          <h3 className="font-medium text-slate-900 mb-1 line-clamp-2">
                            {article.title}
                          </h3>
                          <div className="flex items-center gap-4 text-xs text-slate-500">
                            <span>{new Date(article.publicationDate).toLocaleDateString('pl-PL')}</span>
                            <span>•</span>
                            <span>{article.readingTime}</span>
                          </div>
                        </div>
                        <Bookmark className="h-4 w-4 text-rose-600 shrink-0" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Activity History */}
              <Card className="clinical-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-rose-600" />
                    <h2 className="font-serif text-xl font-bold">Historia aktywności</h2>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activityHistory.map((activity, index) => {
                      const iconMap = {
                        quiz: <Brain className="h-4 w-4" />,
                        read: <FileText className="h-4 w-4" />,
                        subscribe: <Bell className="h-4 w-4" />,
                      };
                      const colorMap = {
                        quiz: 'bg-purple-100 text-purple-700',
                        read: 'bg-blue-100 text-blue-700',
                        subscribe: 'bg-rose-100 text-rose-700',
                      };

                      return (
                        <div key={activity.id}>
                          <div className="flex items-start gap-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${colorMap[activity.type as keyof typeof colorMap]}`}>
                              {iconMap[activity.type as keyof typeof iconMap]}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-slate-900 mb-1">{activity.title}</p>
                              <p className="text-xs text-slate-500">
                                {new Date(activity.date).toLocaleDateString('pl-PL')}
                                {activity.score && ` • Wynik: ${activity.score}`}
                              </p>
                            </div>
                          </div>
                          {index < activityHistory.length - 1 && <Separator className="my-4" />}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Notification Preferences */}
              <Card className="clinical-card">
                <CardHeader>
                  <h2 className="font-serif text-xl font-bold">Powiadomienia</h2>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-slate-900">Powiadomienia email</h4>
                      <p className="text-xs text-slate-500 mt-1">Otrzymuj podsumowania na email</p>
                    </div>
                    <Switch
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                    />
                  </div>
                  
                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-slate-900">Powiadomienia push</h4>
                      <p className="text-xs text-slate-500 mt-1">Powiadomienia na przeglądarkę</p>
                    </div>
                    <Switch
                      checked={pushNotifications}
                      onCheckedChange={setPushNotifications}
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-slate-900">Powiadomienia w aplikacji</h4>
                      <p className="text-xs text-slate-500 mt-1">Powiadomienia wewnątrz portalu</p>
                    </div>
                    <Switch
                      checked={inAppNotifications}
                      onCheckedChange={setInAppNotifications}
                    />
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium text-slate-900 mb-3">Częstotliwość</h4>
                    <div className="space-y-2">
                      {['immediate', 'daily', 'weekly'].map((freq) => (
                        <label
                          key={freq}
                          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                            notificationFrequency === freq ? 'bg-rose-50 border border-rose-200' : 'hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="frequency"
                            value={freq}
                            checked={notificationFrequency === freq}
                            onChange={(e) => setNotificationFrequency(e.target.value as any)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">
                            {freq === 'immediate' ? 'Natychmiast' : freq === 'daily' ? 'Codziennie' : 'Co tydzień'}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stats */}
              <Card className="clinical-card">
                <CardHeader>
                  <h2 className="font-serif text-xl font-bold">Twoje statystyki</h2>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-2xl font-bold text-slate-900">47</p>
                        <p className="text-xs text-slate-500">Przeczytanych artykułów</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Brain className="h-5 w-5 text-purple-600" />
                      <div>
                        <p className="text-2xl font-bold text-slate-900">12</p>
                        <p className="text-xs text-slate-500">Rozwiązanych przypadków</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Stethoscope className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="text-2xl font-bold text-slate-900">74%</p>
                        <p className="text-xs text-slate-500">Średni wynik quizów</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
