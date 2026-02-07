import { Clock, FileText, Play, Lock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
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
        return <FileText className="h-3 w-3" />;
      case 'ai-report':
        return <FileText className="h-3 w-3" />;
      case 'clinical-case':
        return <Play className="h-3 w-3" />;
      default:
        return <FileText className="h-3 w-3" />;
    }
  };

  const getTypeLabel = () => {
    switch (content.type) {
      case 'article':
        return 'ARTYKUŁ';
      case 'ai-report':
        return 'AI RAPORT';
      case 'clinical-case':
        return 'PRZYPADEK';
      default:
        return 'ARTYKUŁ';
    }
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
    return categoryMap[content.specializationId] || 'bg-slate-100 text-slate-700 border border-slate-200';
  };

  const getEvidenceLevelColor = () => {
    if (!content.evidenceLevel) return null;
    const colors: Record<string, string> = {
      'A': 'bg-green-600 text-white',
      'B': 'bg-sky-500 text-white',
      'C': 'bg-amber-500 text-white',
      'D': 'bg-slate-500 text-white',
    };
    return colors[content.evidenceLevel];
  };

  return (
    <Card className="h-full border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden">
      {/* Image/Thumbnail Area */}
      <div className="relative aspect-video bg-slate-100 overflow-hidden group">
        {specialization && (
          <div className={`absolute inset-0 bg-gradient-to-br ${specialization.colors.primary === 'red-600' ? 'from-red-500 to-red-600' : specialization.colors.primary.includes('sky') ? 'from-sky-500 to-sky-600' : 'from-slate-500 to-slate-600'} opacity-0 group-hover:opacity-100 transition-opacity duration-200`} />
        )}
        
        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur border-slate-200 text-slate-900 text-xs font-medium px-2 py-1 rounded flex items-center gap-1.5">
            {getTypeIcon()}
            <span>{getTypeLabel()}</span>
          </Badge>
        </div>

        {/* Evidence Level Badge */}
        {content.evidenceLevel && (
          <Badge className={`absolute top-3 right-3 ${getEvidenceLevelColor()} text-xs font-semibold px-2 py-1 rounded`}>
            Poziom {content.evidenceLevel}
          </Badge>
        )}

        {/* Premium Lock Overlay */}
        {content.isPremium && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="bg-white rounded-lg p-3 shadow-lg">
              <Lock className="h-5 w-5 text-red-600" />
              <p className="text-xs text-slate-900 font-medium mt-1">Treść premium</p>
            </div>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        {/* Category Tag */}
        {specialization && (
          <Badge variant="outline" className={`mb-2 border text-xs font-medium uppercase tracking-wide ${getCategoryColor()}`}>
            {specialization.namePL}
          </Badge>
        )}
        
        {/* Title */}
        <h3 className="text-slate-900 text-lg font-semibold leading-tight line-clamp-2 mb-2 font-sans">
          {content.title}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-sm font-normal leading-relaxed line-clamp-3 mb-3 font-sans">
          {content.summary}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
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
        {content.author && (
          <div className="text-xs text-slate-500 mb-3 pb-3 border-b border-slate-100">
            <span className="font-medium">Autor: </span>
            <span>{content.author}</span>
          </div>
        )}

        {/* Action Button */}
        <Button
          variant={content.isPremium ? 'secondary' : 'ghost'}
          className={`w-full text-sm font-medium px-3 py-2 rounded-md transition-colors duration-150 ${
            content.isPremium
              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              : 'text-slate-600 hover:text-red-600 hover:bg-slate-50'
          }`}
        >
          {content.type === 'clinical-case' ? 'Rozwiąż przypadek' : 'Czytaj artykuł'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ContentCard;
