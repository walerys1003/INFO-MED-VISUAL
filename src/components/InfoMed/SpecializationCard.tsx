import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Specialization } from '@/types';

interface SpecializationCardProps {
  specialization: Specialization;
  onToggleSubscription?: (id: string) => void;
}

const SpecializationCard = ({ specialization, onToggleSubscription }: SpecializationCardProps) => {
  const [isSubscribed, setIsSubscribed] = useState(specialization.subscribed);

  const handleToggleSubscription = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsSubscribed(!isSubscribed);
    onToggleSubscription?.(specialization.id);
  };

  const getCategoryStyle = () => {
    // Use the hex color from specialization.colors.primary for onkologia
    // For others, use neutral colors
    if (specialization.id === 'onkologia') {
      return {
        backgroundColor: specialization.colors.primary,
        color: '#FFFFFF',
        border: 'none'
      };
    }
    
    // Different style for subscribed specializations
    if (isSubscribed) {
      return {
        backgroundColor: '#F5F5F5',
        color: '#404040',
        border: '1px solid #E5E5E5'
      };
    }
    
    return {
      backgroundColor: '#FAFAFA',
      color: '#737373',
      border: '1px solid #E5E5E5'
    };
  };

  return (
    <Link to={`/specialization/${specialization.id}`} className="group block">
      <Card className="h-full border border-[#E5E5E5] rounded-lg shadow-sm hover:shadow-md hover:border-[#D4D4D4] transition-all duration-200 overflow-hidden">
        <CardContent className="p-4">
          {/* Category Badge */}
          <Badge 
            className="text-xs font-medium uppercase tracking-wide mb-2 px-2.5 py-1 rounded-md"
            style={getCategoryStyle()}
          >
            {specialization.namePL.toUpperCase()}
          </Badge>

          {/* Title */}
          <h3 className="text-lg font-semibold text-[#171717] leading-tight line-clamp-2 mb-2">
            {specialization.namePL}
          </h3>

          {/* Stats */}
          <div className="flex items-center gap-2 text-xs text-[#A3A3A3] mb-3">
            <span>{specialization.stats.articles} artykułów</span>
            <span>•</span>
            <span>{specialization.stats.reports} raportów</span>
            <span>•</span>
            <span>{specialization.stats.cases} przypadków</span>
          </div>

          {/* Subscription Toggle & Button */}
          <div className="flex items-center justify-between">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={handleToggleSubscription}
            >
              <Switch checked={isSubscribed} />
              <span className="text-sm text-[#525252]">
                {isSubscribed ? 'Zasubskrybowane' : 'Subskrybuj'}
              </span>
            </div>
            <Button
              variant="ghost"
              className="text-[#525252] hover:text-[#E63946] hover:bg-[#FAFAFA] font-medium px-3 py-2 rounded-md transition-colors duration-200"
            >
              Wejdź do kanału
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default SpecializationCard;
