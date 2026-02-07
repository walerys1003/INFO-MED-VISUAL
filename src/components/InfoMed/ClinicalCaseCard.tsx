import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { specializations } from '@/data/specializations';

interface ClinicalCaseCardProps {
  caseData: {
    id: string;
    title: string;
    specializationId: string;
    difficulty: 'basic' | 'intermediate' | 'advanced' | 'expert';
    scenario: string;
    estimatedTime: string;
    questionsCount?: number;
  };
}

const ClinicalCaseCard = ({ caseData }: ClinicalCaseCardProps) => {
  const specialization = specializations.find(s => s.id === caseData.specializationId);

  const getDifficultyStyle = () => {
    const styles: Record<string, { bg: string; text: string }> = {
      'basic': { bg: '#F0FDF4', text: '#16A34A' },
      'intermediate': { bg: '#EFF6FF', text: '#2563EB' },
      'advanced': { bg: '#FFFBEB', text: '#D97706' },
      'expert': { bg: '#FEF2F2', text: '#DC2626' }
    };
    return styles[caseData.difficulty];
  };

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

  const getGradientStyle = () => {
    const gradients: Record<string, string> = {
      'expert': 'from-[#DC2626] to-[#B91C1C]',
      'advanced': 'from-[#D97706] to-[#B45309]',
      'intermediate': 'from-[#0EA5E9] to-[#0284C7]',
      'basic': 'from-[#16A34A] to-[#15803D]'
    };
    return gradients[caseData.difficulty];
  };

  const getDifficultyLabel = () => {
    const labels: Record<string, string> = {
      'basic': 'PODSTAWOWY',
      'intermediate': 'ŚREDNIOZAAWANSOWANY',
      'advanced': 'ZAAWANSOWANY',
      'expert': 'EKSPERT'
    };
    return labels[caseData.difficulty];
  };

  return (
    <Link to={`/clinical-case/${caseData.id}`} className="group block">
      <Card className="h-full border border-[#E5E5E5] rounded-lg shadow-sm hover:shadow-md hover:border-[#D4D4D4] transition-all duration-200 overflow-hidden">
        <CardContent className="p-0">
          {/* Difficulty Header */}
          <div 
            className={`relative h-20 bg-gradient-to-br ${getGradientStyle()} p-4`}
          >
            <div className="flex items-start justify-between">
              <Badge 
                className="text-xs font-semibold px-2.5 py-1 rounded"
                style={{ backgroundColor: '#FFFFFF', color: getDifficultyStyle().text }}
              >
                {getDifficultyLabel()}
              </Badge>
              <Badge 
                className="text-xs font-medium px-2 py-0.5 rounded"
                style={getCategoryStyle()}
              >
                {specialization?.namePL.toUpperCase()}
              </Badge>
            </div>
            
            {/* Difficulty Indicator */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/10">
              <div 
                className="h-full bg-white/50"
                style={{ 
                  width: caseData.difficulty === 'expert' ? '100%' : 
                         caseData.difficulty === 'advanced' ? '75%' : 
                         caseData.difficulty === 'intermediate' ? '50%' : '25%' 
                }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Title */}
            <h3 className="text-lg font-semibold text-[#171717] leading-tight line-clamp-2 mb-3">
              {caseData.title}
            </h3>

            {/* Scenario */}
            <p className="text-[#525252] text-sm font-normal leading-relaxed line-clamp-3 mb-4">
              {caseData.scenario}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-4 text-xs text-[#A3A3A3] mb-4">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getDifficultyStyle().text }} />
                <span>{caseData.questionsCount || 5} pytań</span>
              </div>
              <span>•</span>
              <span>{caseData.estimatedTime}</span>
            </div>

            {/* Action Button */}
            <Button 
              className="w-full hover:translate-y-[-2px] transition-transform duration-200 text-sm font-medium px-4 py-2 rounded-md transition-colors duration-200"
              style={{ 
                backgroundColor: specialization?.id === 'onkologia' ? specialization.colors.primary : '#E63946',
                color: '#FFFFFF'
              }}
              onMouseEnter={(e) => {
                if (specialization?.id === 'onkologia') {
                  e.currentTarget.style.backgroundColor = specialization.colors.secondary;
                } else {
                  e.currentTarget.style.backgroundColor = '#C1121F';
                }
              }}
              onMouseLeave={(e) => {
                if (specialization?.id === 'onkologia') {
                  e.currentTarget.style.backgroundColor = specialization.colors.primary;
                } else {
                  e.currentTarget.style.backgroundColor = '#E63946';
                }
              }}
            >
              Rozwiąż przypadek
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ClinicalCaseCard;
