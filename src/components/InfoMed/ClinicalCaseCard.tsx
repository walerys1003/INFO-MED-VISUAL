import { Clock, Play, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ClinicalCase as ClinicalCaseType, Specialization } from '@/types';

interface ClinicalCaseCardProps {
  caseData: ClinicalCaseType;
  specialization?: Specialization;
}

const ClinicalCaseCard = ({ caseData, specialization }: ClinicalCaseCardProps) => {
  const getDifficultyColor = () => {
    const colors: Record<string, string> = {
      'basic': 'bg-green-600 text-white',
      'intermediate': 'bg-sky-500 text-white',
      'advanced': 'bg-amber-500 text-white',
      'expert': 'bg-red-600 text-white',
    };
    return colors[caseData.difficulty];
  };

  const getDifficultyLabel = () => {
    const labels: Record<string, string> = {
      'basic': 'PODSTOWY',
      'intermediate': 'ŚREDNIOZAAWANSOWANY',
      'advanced': 'ZAAWANSOWANY',
      'expert': 'EKSPERT',
    };
    return labels[caseData.difficulty];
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
    return categoryMap[caseData.specializationId] || 'bg-slate-100 text-slate-700 border border-slate-200';
  };

  return (
    <Card className="h-full border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden">
      {/* Thumbnail Area */}
      <div className="relative aspect-video bg-slate-100 group">
        <div className={`absolute inset-0 bg-gradient-to-br ${caseData.difficulty === 'expert' ? 'from-red-600 to-red-700' : caseData.difficulty === 'advanced' ? 'from-amber-500 to-amber-600' : caseData.difficulty === 'intermediate' ? 'from-sky-500 to-sky-600' : 'from-green-500 to-green-600'}`} />
        
        {/* Difficulty Badge */}
        <div className="absolute top-3 left-3">
          <Badge className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getDifficultyColor()}`}>
            <Award className="h-3 w-3 mr-1" />
            {getDifficultyLabel()}
          </Badge>
        </div>

        {/* Specialization Badge */}
        {specialization && (
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className={`bg-white/90 backdrop-blur border-slate-200 text-slate-900 text-xs font-medium px-2 py-0.5 rounded`}>
              {specialization.namePL}
            </Badge>
          </div>
        )}

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-200">
            <Play className="h-5 w-5 text-slate-900 ml-0.5" />
          </div>
        </div>

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <h3 className="text-white text-lg font-semibold leading-tight line-clamp-2 font-sans">
            {caseData.title}
          </h3>
        </div>
      </div>

      <CardContent className="p-4 pt-0">
        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-slate-400 mb-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-1">
            <Award className="h-3 w-3" />
            <span>{caseData.questions.length} pytań</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>~{caseData.questions.length * 2} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Play className="h-3 w-3" />
            <span>{Math.round(caseData.questions.reduce((sum, q) => sum + q.points, 0) / 10)} pkt</span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          className="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors duration-150 group-hover:translate-y-[-2px] transition-transform duration-200"
        >
          <Play className="mr-2 h-4 w-4" />
          Rozpocznij przypadek
        </Button>
      </CardContent>
    </Card>
  );
};

export default ClinicalCaseCard;
