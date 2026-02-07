import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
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

  const specialtyColor = specialization.colors.primary;
  const specialtyColorLight = '#FFF1F2';

  return (
    <Link 
      to={`/specialization/${specialization.id}`} 
      className="group block"
      style={{ '--specialty-color': specialtyColor, '--specialty-color-light': specialtyColorLight } as React.CSSProperties}
    >
      <Card className="card-2026 h-full shadow-sm hover:shadow-xl">
        <CardContent className="p-6">
          {/* Category Badge */}
          <span className="badge-specialty mb-4" style={{ '--color': specialtyColor, '--color-dark': '#881337' } as React.CSSProperties}>
            {specialization.namePL}
          </span>

          {/* Title */}
          <h3 className="text-xl font-semibold text-[#0F172A] leading-tight mb-2">
            {specialization.namePL}
          </h3>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 text-sm text-[#64748B] mb-5">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[#0F172A]">{specialization.stats.articles}</span>
              <span>artykułów</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[#0F172A]">{specialization.stats.reports}</span>
              <span>raportów</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[#0F172A]">{specialization.stats.cases}</span>
              <span>przypadków</span>
            </div>
          </div>

          {/* Subscription Toggle & Button */}
          <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9]">
            <div
              className="flex items-center gap-2.5 cursor-pointer group/toggle"
              onClick={handleToggleSubscription}
            >
              <Switch checked={isSubscribed} className="data-[state=checked]:bg-[#E11D48]" />
              <span className="text-sm font-medium text-[#475569] group-hover/toggle:text-[#0F172A] transition-colors">
                {isSubscribed ? 'Zasubskrybowane' : 'Subskrybuj'}
              </span>
            </div>
            <Button
              variant="ghost"
              className="text-[#475569] hover:text-[#E11D48] hover:bg-[#FFF1F2] font-medium px-4 py-2 rounded-lg transition-all duration-200 group/btn"
            >
              Wejdź do kanału
              <ArrowRight className="ml-1.5 h-4 w-4 arrow-icon-anim" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default SpecializationCard;