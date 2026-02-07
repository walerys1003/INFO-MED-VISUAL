import { Star, MessageSquare, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { specializations } from '@/data/specializations';

interface ExpertProfileProps {
  expert: {
    id: string;
    name: string;
    title: string;
    specializations: string[];
    credentials: string;
    photoUrl: string;
    institution: string;
    articles?: number;
    cases?: number;
  };
}

const ExpertProfile = ({ expert }: ExpertProfileProps) => {
  const getSpecBadges = () => {
    return expert.specializations.map(specId => {
      const spec = specializations.find(s => s.id === specId);
      if (!spec) return null;
      
      const isOnkologia = spec.id === 'onkologia';
      const style = isOnkologia 
        ? { backgroundColor: spec.colors.primary, color: '#FFFFFF', border: 'none' }
        : { backgroundColor: '#FAFAFA', color: '#737373', border: '1px solid #E5E5E5' };
      
      return (
        <Badge 
          key={spec.id}
          className="text-xs px-2 py-0.5 rounded"
          style={style}
        >
          {spec.namePL}
        </Badge>
      );
    });
  };

  return (
    <Card className="border border-[#E5E5E5] rounded-lg shadow-sm hover:shadow-md hover:border-[#D4D4D4] transition-all duration-200">
      <CardContent className="p-6">
        <div className="flex gap-4">
          {/* Photo */}
          <div className="shrink-0">
            {expert.photoUrl ? (
              <img 
                src={expert.photoUrl} 
                alt={expert.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
            ) : (
              <div className="w-20 h-20 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <User className="h-10 w-10 text-[#A3A3A3]" />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 mb-1">
              <h3 className="text-base font-semibold text-[#171717] truncate">
                {expert.name}
              </h3>
              <Badge 
                className="text-xs px-2 py-0.5 rounded"
                style={{ backgroundColor: '#FAFAFA', color: '#737373', border: '1px solid #E5E5E5' }}
              >
                {expert.title}
              </Badge>
            </div>
            
            <p className="text-[#525252] text-sm mb-3 font-normal">
              {expert.institution}
            </p>

            {/* Specializations */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {getSpecBadges()}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 text-xs text-[#A3A3A3] mb-3">
              {expert.articles && (
                <span className="flex items-center gap-1">
                  <span className="font-medium text-[#404040]">{expert.articles}</span>
                  artykułów
                </span>
              )}
              {expert.cases && (
                <span className="flex items-center gap-1">
                  <span className="font-medium text-[#404040]">{expert.cases}</span>
                  przypadków
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4 pt-4 border-t border-[#E5E5E5]">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-[#525252] hover:text-[#E63946] hover:bg-[#FAFAFA] text-xs font-medium px-2 py-1.5 rounded-md transition-colors duration-200"
          >
            <MessageSquare className="mr-1 h-4 w-4" />
            Wyślij wiadomość
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 text-[#525252] hover:text-[#E63946] hover:bg-[#FAFAFA] text-xs font-medium px-2 py-1.5 rounded-md transition-colors duration-200"
          >
            <Star className="mr-1 h-4 w-4" />
            Zobacz profil
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpertProfile;
