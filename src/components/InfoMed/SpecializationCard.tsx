import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, BellOff, FileText, Brain, Stethoscope } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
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

  const getIcon = () => {
    const iconMap: Record<string, any> = {
      'onkologia': FileText,
      'kardiologia': Stethoscope,
      'neurologia': Brain,
    };
    const Icon = iconMap[specialization.id] || FileText;
    return <Icon className="h-6 w-6" />;
  };

  return (
    <Link to={`/specialization/${specialization.id}`} className="group">
      <Card className={`h-full clinical-card overflow-hidden border-l-4 border-l-${specialization.colors.primary}`}>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between mb-3">
            <div className={`w-12 h-12 bg-gradient-to-br ${specialization.colors.gradient} rounded-xl flex items-center justify-center text-white`}>
              {getIcon()}
            </div>
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={handleToggleSubscription}
              title={isSubscribed ? 'Zrezygnuj z subskrypcji' : 'Subskrybuj'}
            >
              {isSubscribed ? (
                <Bell className="h-4 w-4 text-rose-600" />
              ) : (
                <BellOff className="h-4 w-4 text-slate-400" />
              )}
              <span className={`text-xs font-medium ${isSubscribed ? 'text-rose-600' : 'text-slate-400'}`}>
                {isSubscribed ? 'Subskrybujesz' : 'Subskrybuj'}
              </span>
            </div>
          </div>
          <h3 className="font-serif font-bold text-xl text-slate-900 mb-1">
            {specialization.namePL}
          </h3>
          <p className="text-sm text-slate-500 line-clamp-2">
            {specialization.description}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          {/* Featured Topic */}
          <div className="mb-4">
            <Badge variant="secondary" className={`mb-2 bg-${specialization.colors.light} text-${specialization.colors.primary} hover:bg-${specialization.colors.light}`}>
              Wyróżnione
            </Badge>
            <p className="text-sm text-slate-700 line-clamp-2 font-medium">
              {specialization.featuredTopic}
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-4 text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              <span>{specialization.stats.articles} artykułów</span>
            </div>
            <div className="flex items-center gap-1">
              <Brain className="h-3 w-3" />
              <span>{specialization.stats.reports} raportów</span>
            </div>
            <div className="flex items-center gap-1">
              <Stethoscope className="h-3 w-3" />
              <span>{specialization.stats.cases} przypadków</span>
            </div>
          </div>

          {/* Enter Button */}
          <Button
            variant="ghost"
            className={`w-full justify-start group-hover:bg-${specialization.colors.light} group-hover:text-${specialization.colors.primary} transition-all duration-300`}
          >
            Wejdź do kanału
            <ArrowRight className="ml-auto h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
};

export default SpecializationCard;
