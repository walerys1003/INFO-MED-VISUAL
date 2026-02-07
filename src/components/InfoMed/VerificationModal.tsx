import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle, Check, XCircle } from 'lucide-react';

interface VerificationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const steps = [
  { id: 1, title: 'Dane osobowe', description: 'Wprowadź swoje dane' },
  { id: 2, title: 'Numer PWZ', description: 'Potwierdź uprawnienia' },
  { id: 3, title: 'Specjalizacja', description: 'Wybierz specjalizację' },
  { id: 4, title: 'Placówka', description: 'Dodaj dane placówki' },
];

const VerificationModal = ({ open, onOpenChange }: VerificationModalProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    pwz: '',
    specialization: '',
    institution: ''
  });

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    console.log('Verification submitted:', formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#171717]">
            Weryfikacja lekarza
          </DialogTitle>
          <DialogDescription className="text-base text-[#525252]">
            Potwierdź swoje uprawnienia lekarskie, aby uzyskać pełny dostęp do platformy.
          </DialogDescription>
        </DialogHeader>

        {/* Steps Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((s) => (
              <div key={s.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      step === s.id
                        ? 'scale-110'
                        : step > s.id
                        ? 'bg-[#22C55E] border-[#22C55E]'
                        : 'bg-white border-[#E5E5E5]'
                    }`}
                    style={
                      step === s.id ? { borderColor: '#E63946' } : {}
                    }
                  >
                    {step > s.id ? (
                      <Check className="h-5 w-5 text-white" />
                    ) : (
                      <span 
                        className="text-sm font-semibold"
                        style={{ color: step === s.id ? '#E63946' : '#A3A3A3' }}
                      >
                        {s.id}
                      </span>
                    )}
                  </div>
                  <span 
                    className="text-xs font-medium mt-2"
                    style={{ color: step === s.id ? '#E63946' : '#A3A3A3' }}
                  >
                    {s.title}
                  </span>
                </div>
                {s.id < 4 && (
                  <div
                    className="h-0.5 flex-1 mx-2"
                    style={{ 
                      backgroundColor: step > s.id ? '#22C55E' : '#E5E5E5' 
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="min-h-[300px]">
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <CheckCircle className="h-10 w-10 text-[#22C55E]" />
                <div>
                  <p className="text-[#171717] font-semibold text-lg">Wprowadź dane osobowe</p>
                  <p className="text-[#525252]">To informacje, które będą wyświetlane na Twoim profilu</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-[#525252]">Imię</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="mt-1.5 focus-visible:ring-2 focus-visible:ring-[#E63946]"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-[#525252]">Nazwisko</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="mt-1.5 focus-visible:ring-2 focus-visible:ring-[#E63946]"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="email" className="text-[#525252]">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1.5 focus-visible:ring-2 focus-visible:ring-[#E63946]"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <CheckCircle className="h-10 w-10 text-[#22C55E]" />
                <div>
                  <p className="text-[#171717] font-semibold text-lg">Potwierdź numer PWZ</p>
                  <p className="text-[#525252]">Numer prawa wykonywania zawodu lekarza</p>
                </div>
              </div>
              <div>
                <Label htmlFor="pwz" className="text-[#525252]">Numer PWZ</Label>
                <Input
                  id="pwz"
                  value={formData.pwz}
                  onChange={(e) => setFormData({ ...formData, pwz: e.target.value })}
                  placeholder="np. 12345678"
                  className="mt-1.5 focus-visible:ring-2 focus-visible:ring-[#E63946]"
                />
              </div>
              <div className="bg-[#F0FDF4] border border-[#22C55E]/20 rounded-lg p-4">
                <ul className="space-y-2 text-sm text-[#525252]">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                    Dane są weryfikowane w bazie NIL
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                    Weryfikacja trwa do 24 godzin
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#22C55E] shrink-0 mt-0.5" />
                    Otrzymasz powiadomienie po weryfikacji
                  </li>
                </ul>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <CheckCircle className="h-10 w-10 text-[#22C55E]" />
                <div>
                  <p className="text-[#171717] font-semibold text-lg">Wybierz specjalizację</p>
                  <p className="text-[#525252]">Możesz wybrać więcej niż jedną</p>
                </div>
              </div>
              <div>
                <Label htmlFor="specialization" className="text-[#525252]">Specjalizacja główna</Label>
                <Input
                  id="specialization"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  className="mt-1.5 focus-visible:ring-2 focus-visible:ring-[#E63946]"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <CheckCircle className="h-10 w-10 text-[#22C55E]" />
                <div>
                  <p className="text-[#171717] font-semibold text-lg">Dane placówki</p>
                  <p className="text-[#525252]">Miejsce pracy lub praktyki lekarskiej</p>
                </div>
              </div>
              <div>
                <Label htmlFor="institution" className="text-[#525252]">Placówka</Label>
                <Input
                  id="institution"
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  placeholder="np. Szpital Kliniczny im. WAM"
                  className="mt-1.5 focus-visible:ring-2 focus-visible:ring-[#E63946]"
                />
              </div>
            </div>
          )}

          {/* Summary */}
          {step === 4 && (
            <div className="mt-8 p-6 rounded-lg border border-[#E5E5E5]">
              <h3 className="text-[#171717] font-semibold mb-4">Podsumowanie danych</h3>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="text-[#A3A3A3] w-32">Imię i nazwisko:</span>
                  <span className="text-[#171717] font-medium">{formData.firstName} {formData.lastName}</span>
                </div>
                <div className="flex">
                  <span className="text-[#A3A3A3] w-32">Email:</span>
                  <span className="text-[#171717] font-medium">{formData.email}</span>
                </div>
                <div className="flex">
                  <span className="text-[#A3A3A3] w-32">Numer PWZ:</span>
                  <span className="text-[#171717] font-medium">{formData.pwz}</span>
                </div>
                <div className="flex">
                  <span className="text-[#A3A3A3] w-32">Specjalizacja:</span>
                  <span className="text-[#171717] font-medium">{formData.specialization}</span>
                </div>
                <div className="flex">
                  <span className="text-[#A3A3A3] w-32">Placówka:</span>
                  <span className="text-[#171717] font-medium">{formData.institution}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={step === 1}
            style={{ backgroundColor: '#FAFAFA', color: '#404040', border: '1px solid #E5E5E5' }}
            className="text-sm font-medium rounded-md transition-colors duration-200"
          >
            Wstecz
          </Button>
          {step === 4 ? (
            <Button
              onClick={handleSubmit}
              style={{ backgroundColor: '#E63946', color: '#FFFFFF' }}
              className="text-sm font-medium rounded-md transition-colors duration-200"
            >
              Zakończ weryfikację
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              style={{ backgroundColor: '#E63946', color: '#FFFFFF' }}
              className="text-sm font-medium rounded-md transition-colors duration-200"
            >
              Dalej
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VerificationModal;
