import { ExternalLink, FileText } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
    <Card className="border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden">
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Avatar Section */}
          <div className="flex-shrink-0">
            <Avatar className="h-12 w-12">
              <AvatarImage src={expert.photoUrl} alt={expert.name} />
              <AvatarFallback className="bg-slate-700 text-white text-sm font-medium">
                {expert.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Info Section */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-slate-900 text-sm font-semibold mb-1 font-sans">
                  {expert.name}
                </h3>
                <Badge className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded">
                  {expert.title}
                </Badge>
              </div>
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-red-600 hover:bg-slate-50 text-xs font-medium px-2 py-1.5 rounded-md transition-colors duration-150 h-8">
                Zadaj pytanie
              </Button>
            </div>

            <p className="text-slate-600 text-sm mb-3 font-normal">{expert.institution}</p>
          
            <div className="flex flex-wrap gap-2 mb-3">
              {specBadges.map((spec, idx) => (
                <Badge key={idx} variant="outline" className="text-xs border-slate-200 text-slate-700 px-2 py-0.5 rounded">
                  {spec?.namePL}
                </Badge>
              ))}
            </div>

            <p className="text-slate-500 text-xs font-normal">
              {expert.credentials}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpertProfile;
