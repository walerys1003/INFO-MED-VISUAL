import { Clock, Stethoscope, Award, Play } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ClinicalCase as ClinicalCaseType, Specialization } from '@/types';

interface ClinicalCaseCardProps {
  clinicalCase: ClinicalCaseType;
  specialization?: Specialization;
  onClick?: () => void;
}

const ClinicalCaseCard = ({ clinicalCase, specialization, onClick }: ClinicalCaseCardProps) => {
  const getDifficultyColor = () => {
    const colors = {
      'basic': 'bg-green-100 text-green-700',
      'intermediate': 'bg-blue-100 text-blue-700',
      'advanced': 'bg-amber-100 text-amber-700',
      'expert': 'bg-red-100 text-red-700',
    };
    return colors[clinicalCase.difficulty];
  };

  const getDifficultyLabel = () => {
    const labels = {
      'basic': 'Podstawowy',
      'intermediate': 'Średniozaawansowany',
      'advanced': 'Zaawansowany',
      'expert': 'Ekspert',
    };
    return labels[clinicalCase.difficulty];
  };

  return (
    <div onClick={onClick} className="cursor-pointer">
      <Card className="h-full clinical-card group overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between mb-3">
            <Badge className={`${getDifficultyColor()}`}>
              <Award className="h-3 w-3 mr-1" />
              {getDifficultyLabel()}
            </Badge>
            {specialization && (
              <Badge variant="outline" className={`border-${specialization.colors.primary} text-${specialization.colors.primary}`}>
                {specialization.namePL}
              </Badge>
            )}
          </div>
          <h3 className="font-serif font-bold text-lg leading-tight line-clamp-2 group-hover:text-rose-700 transition-colors">
            {clinicalCase.title}
          </h3>
        </CardHeader>

        <CardContent className="pt-0">
          {/* Scenario Preview */}
          <div className="mb-4">
            <p className="text-sm text-slate-600 line-clamp-3">
              {clinicalCase.scenario}
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-1">
              <Stethoscope className="h-3 w-3" />
              <span>{clinicalCase.questions.length} pytań</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{clinicalCase.estimatedTime}</span>
            </div>
          </div>

          {/* Start Button */}
          <Button className="w-full group-hover:bg-rose-700 group-hover:text-white group-hover:border-rose-700 transition-all duration-300">
            <Play className="mr-2 h-4 w-4" />
            Rozpocznij przypadek
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClinicalCaseCard;