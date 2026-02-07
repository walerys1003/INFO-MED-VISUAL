import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, Upload, FileText, Check } from 'lucide-react';

interface VerificationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VerificationModal = ({ open, onOpenChange }: VerificationModalProps) => {
  const [step, setStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);

  const steps = [
    { id: 1, title: 'Dane osobowe', description: 'Podaj swoje dane kontaktowe' },
    { id: 2, title: 'Kwalifikacje', description: 'Wprowadź uprawnienia lekarskie' },
    { id: 3, title: 'Dokumenty', description: 'Załaduj dokumenty weryfikacyjne' },
    { id: 4, title: 'Podsumowanie', description: 'Sprawdź i prześlij' },
  ];

  const handleNext = () => {
    if (step < steps.length) {
      setStep(step + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const progress = (step / steps.length) * 100;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-bold">
            {isComplete ? 'Weryfikacja zakończona' : 'Weryfikacja uprawnień lekarskich'}
          </DialogTitle>
          <DialogDescription>
            {isComplete
              ? 'Twoje dokumenty zostały przesłane. Skontaktujemy się z Tobą w ciągu 24-48 godzin.'
              : 'Postępuj zgodnie z instrukcjami, aby zweryfikować swoje uprawnienia i odblokować pełny dostęp do treści premium.'}
          </DialogDescription>
        </DialogHeader>

        {isComplete ? (
          <div className="py-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
                Dziękujemy!
              </h3>
              <p className="text-slate-600 mb-6 max-w-md">
                Twoje dokumenty zostały pomyślnie przesłane do weryfikacji. Otrzymasz powiadomienie email, gdy proces zostanie zakończony.
              </p>
              <div className="bg-slate-50 rounded-xl p-6 w-full max-w-md text-left mb-6">
                <h4 className="font-semibold text-slate-900 mb-3">Co teraz?</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                    <span>Sprawdzimy Twoje dokumenty w ciągu 24-48 godzin</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                    <span>Otrzymasz powiadomienie email o wyniku weryfikacji</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                    <span>Po weryfikacji odblokujesz pełny dostęp premium</span>
                  </li>
                </ul>
              </div>
              <Button onClick={() => onOpenChange(false)} className="w-full max-w-md">
                Wróć do przeglądania
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
                <span>Krok {step} z {steps.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {/* Steps */}
            <div className="grid grid-cols-4 gap-2 mb-8">
              {steps.map((s) => (
                <div
                  key={s.id}
                  className={`text-center p-3 rounded-xl ${
                    step === s.id
                      ? 'bg-rose-50 border-2 border-rose-600'
                      : step > s.id
                      ? 'bg-green-50 border-2 border-green-600'
                      : 'bg-slate-50 border-2 border-slate-200'
                  }`}
                >
                  <div className={`text-lg font-bold mb-1 ${
                    step === s.id ? 'text-rose-600' : step > s.id ? 'text-green-600' : 'text-slate-400'
                  }`}>
                    {step > s.id ? <Check className="h-5 w-5 mx-auto" /> : s.id}
                  </div>
                  <div className={`text-xs font-medium ${
                    step === s.id ? 'text-rose-900' : 'text-slate-600'
                  }`}>
                    {s.title}
                  </div>
                </div>
              ))}
            </div>

            {/* Step Content */}
            <div className="mb-8">
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Imię *</Label>
                    <Input id="firstName" placeholder="Jan" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nazwisko *</Label>
                    <Input id="lastName" placeholder="Kowalski" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Adres email *</Label>
                    <Input id="email" type="email" placeholder="jan.kowalski@email.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Numer telefonu</Label>
                    <Input id="phone" type="tel" placeholder="+48 123 456 789" />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="licenseNumber">Numer prawa wykonywania zawodu *</Label>
                    <Input id="licenseNumber" placeholder="123456" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialization">Specjalizacja *</Label>
                    <Input id="specialization" placeholder="Kardiologia" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="institution">Placówka / Szpital</Label>
                    <Input id="institution" placeholder="Uniwersytecki Szpital Kliniczny" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Doświadczenie zawodowe (lata)</Label>
                    <Input id="experience" type="number" placeholder="10" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-rose-400 transition-colors cursor-pointer">
                    <Upload className="h-10 w-10 text-slate-400 mx-auto mb-4" />
                    <p className="font-medium text-slate-900 mb-1">
                      Przeciągnij i upuść dokumenty tutaj
                    </p>
                    <p className="text-sm text-slate-500 mb-4">
                      lub kliknij, aby wybrać pliki
                    </p>
                    <Button variant="outline" size="sm">
                      Wybierz pliki
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label>Wymagane dokumenty</Label>
                    <div className="space-y-2">
                      {['Prawo wykonywania zawodu', 'Dyplom ukończenia studiów', 'Zaświadczenie o pracy'].map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <FileText className="h-4 w-4 text-slate-400" />
                            <span className="text-sm">{doc}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            Wymagane
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                    <h4 className="font-semibold text-slate-900">Podsumowanie</h4>
                    <Separator />
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Imię i nazwisko:</span>
                        <span className="font-medium">Jan Kowalski</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Email:</span>
                        <span className="font-medium">jan.kowalski@email.com</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Numer PWZ:</span>
                        <span className="font-medium">123456</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Specjalizacja:</span>
                        <span className="font-medium">Kardiologia</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Placówka:</span>
                        <span className="font-medium">Uniwersytecki Szpital Kliniczny</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <p className="text-sm text-amber-900">
                      <strong>Uwaga:</strong> Przesyłając te dokumenty, potwierdzasz, że wszystkie podane informacje są prawdziwe i zgodne z rzeczywistością. Fałszywe informacje mogą skutkować zablokowaniem konta.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={step === 1}
              >
                Wstecz
              </Button>
              <Button onClick={handleNext} className="bg-rose-700 hover:bg-rose-800">
                {step === steps.length ? 'Prześlij do weryfikacji' : 'Dalej'}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default VerificationModal;
