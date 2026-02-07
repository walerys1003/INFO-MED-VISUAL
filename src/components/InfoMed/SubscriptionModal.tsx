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
          <DialogTitle className="font-serif text-3xl font-bold">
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
              className={`relative rounded-2xl p-6 transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-b from-rose-50 to-white border-2 border-rose-600 shadow-lg scale-105'
                  : 'bg-white border border-slate-200 shadow-sm hover:border-rose-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-rose-600 text-white px-4 py-1">
                    Najpopularniejszy
                  </Badge>
                </div>
              )}

              {/* Plan Icon & Name */}
              <div className="text-center mb-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                  plan.popular ? 'bg-rose-600' : 'bg-slate-100'
                }`}>
                  <plan.icon className={`h-8 w-8 ${plan.popular ? 'text-white' : 'text-slate-600'}`} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-1">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500">/{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 opacity-50">
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-500 line-through">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full ${
                  plan.popular
                    ? 'bg-rose-700 hover:bg-rose-800 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
                size="lg"
              >
                {plan.id === 'free' ? 'Kontynuuj za darmo' : 'Rozpocznij subskrypcję'}
              </Button>

              {/* Guarantee */}
              <p className="text-center text-xs text-slate-500 mt-3">
                Anuluj w dowolnym momencie
              </p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-xl p-6">
            <h4 className="font-semibold text-slate-900 mb-3">Dla instytucji</h4>
            <p className="text-sm text-slate-600 mb-3">
              Zainteresowane subskrypcją dla szpitala, przychodni lub uczelni medycznej?
            </p>
            <Button variant="outline" size="sm">
              Skontaktuj się z nami
            </Button>
          </div>
          <div className="bg-slate-50 rounded-xl p-6">
            <h4 className="font-semibold text-slate-900 mb-3">Gwarancja satysfakcji</h4>
            <p className="text-sm text-slate-600 mb-3">
              Nie jesteś zadowolony? Oferujemy 14-dniową gwarancję zwrotu pieniędzy bez zadawanych pytań.
            </p>
          </div>
        </div>

        {/* Close Button */}
        <div className="text-center mt-6">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Może później
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SubscriptionModal;
