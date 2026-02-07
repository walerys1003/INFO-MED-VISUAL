import { MessageSquare, GraduationCap, ExternalLink, Calendar, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Expert, Specialization } from '@/types';

interface ExpertProfileProps {
  expert: Expert;
  specializations: Specialization[];
}

const ExpertProfile = ({ expert, specializations }: ExpertProfileProps) => {
  const specBadges = expert.specializations
    .map(id => specializations.find(s => s.id === id))
    .filter(Boolean);

  return (
    <Card className="clinical-card overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Avatar Section */}
          <div className="flex-shrink-0">
            <Avatar className="h-24 w-24 ring-4 ring-slate-100">
              <AvatarImage src={expert.photoUrl} alt={expert.name} />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xl">
                {expert.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Info Section */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-serif font-bold text-xl text-slate-900 mb-1">
                  {expert.name}
                </h3>
                <Badge className="bg-blue-100 text-blue-700 mb-2">
                  <GraduationCap className="mr-1 h-3 w-3" />
                  {expert.title}
                </Badge>
              </div>
              <Button variant="outline" size="sm">
                <MessageSquare className="mr-2 h-4 w-4" />
                Zapytaj
              </Button>
            </div>

            <p className="text-slate-600 mb-3">{expert.institution}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {specBadges.map((spec, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {spec?.namePL}
                </Badge>
              ))}
            </div>

            <p className="text-sm text-slate-500">
              {expert.credentials}
            </p>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Recent Contributions */}
        <div>
          <h4 className="font-serif font-semibold text-sm text-slate-900 mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Ostatnie publikacje
          </h4>
          <div className="space-y-2">
            <div className="flex items-start gap-3 text-sm">
              <Calendar className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-slate-900 font-medium">
                  Nowe wytyczne ESC 2024 w leczeniu niewydolności serca
                </p>
                <p className="text-xs text-slate-500">Raport AI • 15 stycznia 2024</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Calendar className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-slate-900 font-medium">
                  Przegląd terapii celowanych w raku płuca
                </p>
                <p className="text-xs text-slate-500">Artykuł • 10 stycznia 2024</p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="text-xs">
            <ExternalLink className="mr-2 h-3 w-3" />
            Profil
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            <BookOpen className="mr-2 h-3 w-3" />
            Wszystkie publikacje
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            <MessageSquare className="mr-2 h-3 w-3" />
            Zadaj pytanie
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpertProfile;
