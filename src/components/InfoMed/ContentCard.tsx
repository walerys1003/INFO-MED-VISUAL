import { Lock, Clock, FileText, Brain, Stethoscope, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MedicalContent, Specialization } from '@/types';

interface ContentCardProps {
  content: MedicalContent;
  specialization?: Specialization;
}

const ContentCard = ({ content, specialization }: ContentCardProps) => {
  const getTypeIcon = () => {
    switch (content.type) {
      case 'article':
        return <FileText className="h-4 w-4" />;
      case 'ai-report':
        return <Brain className="h-4 w-4" />;
      case 'clinical-case':
        return <Stethoscope className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeLabel = () => {
    switch (content.type) {
      case 'article':
        return 'Artykuł';
      case 'ai-report':
        return 'Raport AI';
      case 'clinical-case':
        return 'Przypadek';
      default:
        return 'Artykuł';
    }
  };

  const getTypeBadgeColor = () => {
    switch (content.type) {
      case 'article':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
      case 'ai-report':
        return 'bg-purple-100 text-purple-700 hover:bg-purple-200';
      case 'clinical-case':
        return 'bg-teal-100 text-teal-700 hover:bg-teal-200';
      default:
        return 'bg-slate-100 text-slate-700 hover:bg-slate-200';
    }
  };

  const getEvidenceLevelColor = () => {
    if (!content.evidenceLevel) return null;
    const colors = {
      'A': 'bg-green-100 text-green-700',
      'B': 'bg-blue-100 text-blue-700',
      'C': 'bg-amber-100 text-amber-700',
      'D': 'bg-slate-100 text-slate-700',
    };
    return colors[content.evidenceLevel];
  };

  return (
    <Card className="h-full clinical-card group overflow-hidden">
      {/* Image/Thumbnail Area */}
      <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
        {specialization && (
          <div className={`absolute inset-0 bg-gradient-to-br ${specialization.colors.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
        )}
        
        {/* Type Badge */}
        <Badge className={`absolute top-4 left-4 ${getTypeBadgeColor()}`}>
          {getTypeIcon()}
          <span className="ml-1">{getTypeLabel()}</span>
        </Badge>

        {/* Evidence Level Badge */}
        {content.evidenceLevel && (
          <Badge className={`absolute top-4 right-4 ${getEvidenceLevelColor()}`}>
            Poziom {content.evidenceLevel}
          </Badge>
        )}

        {/* Premium Lock Overlay */}
        {content.isPremium && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white rounded-2xl p-4 shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
              <Lock className="h-6 w-6 text-rose-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-900">Treść premium</p>
              <p className="text-xs text-slate-500">Wymaga weryfikacji uprawnień</p>
            </div>
          </div>
        )}
      </div>

      <CardHeader className="pb-3">
        {/* Specialization Tag */}
        {specialization && (
          <Badge variant="outline" className={`w-fit mb-2 border-${specialization.colors.primary} text-${specialization.colors.primary}`}>
            {specialization.namePL}
          </Badge>
        )}
        
        <h3 className="font-serif font-bold text-lg leading-tight line-clamp-2 group-hover:text-rose-700 transition-colors">
          {content.title}
        </h3>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Summary */}
        <p className="text-sm text-slate-600 line-clamp-3 mb-4">
          {content.summary}
        </p>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-4">
          {content.readingTime && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{content.readingTime}</span>
            </div>
          )}
          <span>•</span>
          <span>{content.source}</span>
          <span>•</span>
          <span>{new Date(content.publicationDate).toLocaleDateString('pl-PL')}</span>
        </div>

        {/* Author/Patron */}
        {(content.author || content.patron) && (
          <div className="text-xs text-slate-500 mb-4 pb-4 border-b border-slate-100">
            {content.author && (
              <span className="block">Autor: {content.author}</span>
            )}
            {content.patron && (
              <span className="block">Patron: {content.patron}</span>
            )}
          </div>
        )}

        {/* Action Button */}
        <Button
          variant={content.isPremium ? 'outline' : 'ghost'}
          className={`w-full group-hover:bg-rose-700 group-hover:text-white group-hover:border-rose-700 transition-all duration-300 ${
            content.isPremium ? 'border-rose-200 text-rose-700' : ''
          }`}
        >
          {content.isPremium ? (
            <>
              <Lock className="mr-2 h-4 w-4" />
              Odblokuj dostęp
            </>
          ) : (
            <>
              {content.type === 'clinical-case' ? 'Rozwiąż przypadek' : 'Czytaj artykuł'}
              <ExternalLink className="ml-auto h-4 w-4" />
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ContentCard;
