import { Lock, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Specialization } from '@/types';
import { specializations } from '@/data/specializations';

interface ContentCardProps {
  content: {
    id: string;
    title: string;
    specializationId: string;
    type: 'article' | 'ai-report' | 'clinical-case';
    summary: string;
    publicationDate: string;
    source: string;
    isPremium: boolean;
    evidenceLevel?: string;
    author?: string;
    readingTime?: string;
    imageUrl?: string;
  };
  showSpecialization?: boolean;
}

const ContentCard = ({ content, showSpecialization = true }: ContentCardProps) => {
  const specialization = specializations.find(s => s.id === content.specializationId);

  const getCategoryStyle = () => {
    if (!specialization) return { backgroundColor: '#FAFAFA', color: '#737373', border: '1px solid #E5E5E5' };
    
    if (specialization.id === 'onkologia') {
      return {
        backgroundColor: specialization.colors.primary,
        color: '#FFFFFF',
        border: 'none'
      };
    }
    
    return {
      backgroundColor: '#FAFAFA',
      color: '#737373',
      border: '1px solid #E5E5E5'
    };
  };

  const getEvidenceLevelColor = () => {
    const colors: Record<string, { bg: string; text: string }> = {
      'A': { bg: '#F0FDF4', text: '#16A34A' },
      'B': { bg: '#FFFBEB', text: '#D97706' },
      'C': { bg: '#FEF2F2', text: '#DC2626' },
      'D': { bg: '#F5F5F5', text: '#737373' }
    };
    return colors[content.evidenceLevel || 'D'];
  };

  const getGradientStyle = () => {
    if (!specialization) return 'bg-[#262626]';
    
    const primaryColor = specialization.colors.primary;
    return `bg-[${primaryColor}]`;
  };

  return (
    <Link to={`/content/${content.id}`} className="group block">
      <Card className="h-full border border-[#E5E5E5] rounded-lg shadow-sm hover:shadow-md hover:border-[#D4D4D4] transition-all duration-200 overflow-hidden">
        <CardContent className="p-0">
          {/* Image Area */}
          <div className="relative aspect-video overflow-hidden">
            {content.imageUrl ? (
              <img 
                src={content.imageUrl} 
                alt={content.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            ) : (
              <div 
                className={`w-full h-full bg-gradient-to-br ${getGradientStyle()}`}
              >
                <div 
                  className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ 
                    backgroundColor: specialization?.colors.primary === '#E11D48' 
                      ? 'rgba(225, 29, 72, 0.1)' 
                      : 'rgba(0, 0, 0, 0.1)' 
                  }}
                />
              </div>
            )}
            
            {/* Lock Icon for Premium */}
            {content.isPremium && (
              <div className="absolute top-3 right-3">
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                  <Lock className="h-4 w-4 text-[#E63946]" />
                </div>
              </div>
            )}
            
            {/* Evidence Level Badge */}
            {content.evidenceLevel && (
              <div className="absolute top-3 left-3">
                <Badge 
                  className="text-xs font-semibold px-2 py-0.5 rounded"
                  style={{ backgroundColor: getEvidenceLevelColor().bg, color: getEvidenceLevelColor().text }}
                >
                  Poziom {content.evidenceLevel}
                </Badge>
              </div>
            )}
          </div>

          {/* Content Area */}
          <div className="p-4">
            {/* Category & Type */}
            <div className="flex items-center gap-2 mb-2">
              {showSpecialization && (
                <Badge 
                  className="text-xs font-medium uppercase tracking-wide px-2 py-0.5 rounded-md"
                  style={getCategoryStyle()}
                >
                  {specialization?.namePL.toUpperCase()}
                </Badge>
              )}
              <Badge 
                variant="outline" 
                className="text-xs font-medium px-2 py-0.5 rounded"
                style={{ borderColor: '#E5E5E5', color: '#737373' }}
              >
                {content.type === 'ai-report' ? 'RAPORT AI' : content.type === 'clinical-case' ? 'PRZYPADEK' : 'ARTYKUŁ'}
              </Badge>
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-[#171717] leading-tight line-clamp-2 mb-2">
              {content.title}
            </h3>

            {/* Description */}
            <p className="text-[#525252] text-sm font-normal leading-relaxed line-clamp-3 mb-3">
              {content.summary}
            </p>

            {/* Metadata */}
            <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
              <div className="flex items-center gap-3">
                {content.author && (
                  <span className="text-[#525252]">{content.author}</span>
                )}
                {content.readingTime && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {content.readingTime}
                  </span>
                )}
              </div>
              <span className="text-[#A3A3A3]">{content.publicationDate}</span>
            </div>

            {/* Action */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-[#A3A3A3]">{content.source}</span>
              <Button
                variant="ghost"
                size="sm"
                className={
                  content.isPremium
                    ? 'text-[#E63946] hover:bg-[#FFF1F2] font-medium px-2 py-1 rounded-md transition-colors duration-200'
                    : 'text-[#525252] hover:text-[#E63946] hover:bg-[#FAFAFA] font-medium px-2 py-1 rounded-md transition-colors duration-200'
                }
              >
                {content.isPremium ? 'Odblokuj' : 'Czytaj'}
                <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ContentCard;
