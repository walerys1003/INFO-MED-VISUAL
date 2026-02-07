import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Crown, Zap } from 'lucide-react';

interface SubscriptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SubscriptionModal = ({ open, onOpenChange }: SubscriptionModalProps) => {
  const plans = [
    {
      id: 'free',
      name: 'Darmowy',
      price: '0 zł',
      period: 'na zawsze',
      icon: Zap,
      features: [
        'Dostęp do 50% artykułów',
        'Podstawowe raporty AI',
        '3 przypadki kliniczne/miesiąc',
        'Dostęp do forum',
        'Powiadomienia email'
      ],
      notIncluded: [
        'Ekskluzywne artykuły premium',
        'Pełne raporty AI',
        'Nielimitowane przypadki',
        'Webinarium z ekspertami',
        'Certyfikaty'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '49 zł',
      period: 'miesięcznie',
      icon: Star,
      popular: true,
      features: [
        'Pełny dostęp do wszystkich artykułów',
        'Wszystkie raporty AI',
        'Nielimitowane przypadki kliniczne',
        'Dostęp do forum',
        'Powiadomienia email i push',
        'Webinarium z ekspertami',
        'Certyfikaty ukończenia kursów',
        'Priorytetowe wsparcie'
      ],
      notIncluded: []
    },
    {
      id: 'expert',
      name: 'Expert',
      price: '149 zł',
      period: 'miesięcznie',
      icon: Crown,
      features: [
        'Wszystko z planu Premium',
        'Dostęp do wczesnych wersji',
        'Personalizowane raporty AI',
        '1:1 konsultacje z ekspertami',
        'Priorytetowe odpowiedzi na forum',
        'Dedykowany opiekun konta',
        'Dostęp do zamkniętej grupy ekspertów',
        'Niższe ceny na szkolenia stacjonarne'
      ],
      notIncluded: []
    }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold">
            Wybierz plan subskrypcji
          </DialogTitle>
          <DialogDescription className="text-base">
            Odblokuj pełny potencjał INFO MED i zyskaj dostęp do ekskluzywnych treści, raportów AI i interaktywnych przypadków klinicznych.
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-xl p-6 transition-all duration-300 ${
                plan.popular
                  ? 'border-2 shadow-lg'
                  : 'border border-[#E5E5E5] shadow-sm hover:border-[#F5F5F5]'
              }`}
              style={
                plan.popular
                  ? { backgroundColor: '#FFF1F2', borderColor: '#E63946' }
                  : { backgroundColor: '#FFFFFF' }
              }
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge 
                    className="px-4 py-1"
                    style={{ backgroundColor: '#E63946', color: '#FFFFFF' }}
                  >
                    Najpopularniejszy
                  </Badge>
                </div>
              )}

              {/* Plan Icon & Name */}
              <div className="text-center mb-6">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={plan.popular ? { backgroundColor: '#E63946' } : { backgroundColor: '#F5F5F5' }}
                >
                  <plan.icon 
                    className="h-8 w-8"
                    style={plan.popular ? { color: '#FFFFFF' } : { color: '#525252' }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-[#171717] mb-1">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold text-[#171717]">{plan.price}</span>
                  <span className="text-[#A3A3A3]">/{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check 
                      className="h-5 w-5 shrink-0 mt-0.5"
                      style={{ color: '#22C55E' }}
                    />
                    <span className="text-sm text-[#404040]">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 opacity-50">
                    <div 
                      className="w-5 h-5 rounded-full border-2 shrink-0 mt-0.5"
                      style={{ borderColor: '#D4D4D4' }}
                    />
                    <span className="text-sm text-[#A3A3A3] line-through">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                className="w-full text-sm font-medium rounded-md transition-colors duration-200"
                style={
                  plan.popular
                    ? { backgroundColor: '#C1121F', color: '#FFFFFF' }
                    : { backgroundColor: '#171717', color: '#FFFFFF' }
                }
                size="lg"
              >
                {plan.id === 'free' ? 'Kontynuuj za darmo' : 'Rozpocznij subskrypcję'}
              </Button>

              {/* Guarantee */}
              <p className="text-center text-xs text-[#A3A3A3] mt-3">
                Anuluj w dowolnym momencie
              </p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div 
            className="rounded-xl p-6"
            style={{ backgroundColor: '#F5F5F5' }}
          >
            <h4 className="font-semibold text-[#171717] mb-3">Dla instytucji</h4>
            <p className="text-sm text-[#525252] mb-3">
              Zainteresowane subskrypcją dla szpitala, przychodni lub uczelni medycznej?
            </p>
            <Button 
              variant="outline" 
              size="sm"
              style={{ backgroundColor: '#FFFFFF', color: '#404040', border: '1px solid #E5E5E5' }}
            >
              Skontaktuj się z nami
            </Button>
          </div>
          <div 
            className="rounded-xl p-6"
            style={{ backgroundColor: '#F5F5F5' }}
          >
            <h4 className="font-semibold text-[#171717] mb-3">Gwarancja satysfakcji</h4>
            <p className="text-sm text-[#525252] mb-3">
              Nie jesteś zadowolony? Oferujemy 14-dniową gwarancję zwrotu pieniędzy bez zadawanych pytań.
            </p>
          </div>
        </div>

        {/* Close Button */}
        <div className="text-center mt-6">
          <Button 
            variant="ghost" 
            onClick={() => onOpenChange(false)}
            className="text-[#525252] hover:text-[#E63946] hover:bg-[#FAFAFA] transition-colors duration-200"
          >
            Może później
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SubscriptionModal;
