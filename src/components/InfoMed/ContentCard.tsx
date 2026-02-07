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
    if (!specialization) return { backgroundColor: '#F1F5F9', color: '#64748B', border: '1.5px solid #E2E8F0' };
    
    if (specialization.id === 'onkologia') {
      return {
        backgroundColor: specialization.colors.primary,
        color: '#FFFFFF',
        border: 'none'
      };
    }
    
    return {
      backgroundColor: '#F1F5F9',
      color: '#64748B',
      border: '1.5px solid #E2E8F0'
    };
  };

  const getEvidenceLevelColor = () => {
    const colors: Record<string, { bg: string; text: string }> = {
      'A': { bg: '#F0FDF4', text: '#16A34A' },
      'B': { bg: '#FFFBEB', text: '#D97706' },
      'C': { bg: '#FEF2F2', text: '#DC2626' },
      'D': { bg: '#F1F5F9', text: '#64748B' }
    };
    return colors[content.evidenceLevel || 'D'];
  };

  const getGradientStyle = () => {
    if (!specialization) return 'bg-[#0F172A]';
    
    const primaryColor = specialization.colors.primary;
    return `bg-[${primaryColor}]`;
  };

  return (
    <Link to={`/content/${content.id}`} className="group block">
      <Card className="h-full border border-[#E2E8F0] rounded-[16px] shadow-sm hover:shadow-xl hover:border-[#CBD5E1] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
        <CardContent className="p-0">
          {/* Image Area */}
          <div className="relative aspect-video overflow-hidden rounded-t-[16px]">
            {content.imageUrl ? (
              <img 
                src={content.imageUrl} 
                alt={content.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div 
                className={`w-full h-full bg-gradient-to-br ${getGradientStyle()}`}
              >
                <div 
                  className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300"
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
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
                  <Lock className="h-4 w-4 text-[#E11D48]" />
                </div>
              </div>
            )}
            
            {/* Evidence Level Badge */}
            {content.evidenceLevel && (
              <div className="absolute top-4 left-4">
                <Badge 
                  className="text-xs font-semibold px-2.5 py-1 rounded-lg"
                  style={{ backgroundColor: getEvidenceLevelColor().bg, color: getEvidenceLevelColor().text }}
                >
                  Poziom {content.evidenceLevel}
                </Badge>
              </div>
            )}
          </div>

          {/* Content Area */}
          <div className="p-5">
            {/* Category & Type */}
            <div className="flex items-center gap-2 mb-3">
              {showSpecialization && (
                <Badge 
                  className="text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-md"
                  style={getCategoryStyle()}
                >
                  {specialization?.namePL.toUpperCase()}
                </Badge>
              )}
              <Badge 
                variant="outline" 
                className="text-xs font-semibold px-2.5 py-1 rounded-lg"
                style={{ borderColor: '#E2E8F0', color: '#64748B' }}
              >
                {content.type === 'ai-report' ? 'RAPORT AI' : content.type === 'clinical-case' ? 'PRZYPADEK' : 'ARTYKUŁ'}
              </Badge>
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-[#0F172A] leading-tight line-clamp-2 mb-3">
              {content.title}
            </h3>

            {/* Description */}
            <p className="text-[#475569] text-sm font-normal leading-relaxed line-clamp-3 mb-4">
              {content.summary}
            </p>

            {/* Metadata */}
            <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-4">
              <div className="flex items-center gap-3">
                {content.author && (
                  <span className="text-[#475569] font-medium">{content.author}</span>
                )}
                {content.readingTime && (
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {content.readingTime}
                  </span>
                )}
              </div>
              <span className="text-[#94A3B8]">{content.publicationDate}</span>
            </div>

            {/* Action */}
            <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9]">
              <span className="text-xs font-medium text-[#94A3B8]">{content.source}</span>
              <Button
                variant="ghost"
                size="sm"
                className={
                  content.isPremium
                    ? 'text-[#E11D48] hover:bg-[#FFF1F2] font-semibold px-3 py-2 rounded-lg transition-all duration-200 group/btn'
                    : 'text-[#475569] hover:text-[#E11D48] hover:bg-[#F1F5F9] font-semibold px-3 py-2 rounded-lg transition-all duration-200 group/btn'
                }
              >
                {content.isPremium ? 'Odblokuj' : 'Czytaj'}
                <ArrowRight className="ml-1.5 h-4 w-4 arrow-icon-anim" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ContentCard;