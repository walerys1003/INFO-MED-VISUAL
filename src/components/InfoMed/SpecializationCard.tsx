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

  const getCategoryColor = () => {
    const categoryMap: Record<string, string> = {
      'onkologia': 'bg-red-600 text-white',
      'kardiologia': 'bg-slate-100 text-slate-700 border border-slate-200',
      'neurologia': 'bg-slate-100 text-slate-700 border border-slate-200',
      'diabetologia': 'bg-sky-100 text-sky-700',
      'psychiatria': 'bg-purple-100 text-purple-700',
      'anestezjologia': 'bg-amber-100 text-amber-700',
    };
    return categoryMap[specialization.id] || 'bg-slate-100 text-slate-700 border border-slate-200';
  };

  return (
    <Link to={`/specialization/${specialization.id}`} className="group block">
      <Card className="h-full border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 overflow-hidden">
        <CardContent className="p-4">
          {/* Category Badge */}
          <Badge className={`text-xs font-medium uppercase tracking-wide mb-2 ${getCategoryColor()}`}>
            {specialization.namePL.toUpperCase()}
          </Badge>

          {/* Title */}
          <h3 className="text-lg font-semibold text-slate-900 leading-tight line-clamp-2 mb-2">
            {specialization.namePL}
          </h3>

          {/* Stats */}
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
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
              <span className="text-sm text-slate-600">
                {isSubscribed ? 'Zasubskrybowane' : 'Subskrybuj'}
              </span>
            </div>
            <Button
              variant="ghost"
              className="text-slate-600 hover:text-red-600 hover:bg-slate-50 font-medium px-3 py-2 rounded-md transition-colors duration-150"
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
