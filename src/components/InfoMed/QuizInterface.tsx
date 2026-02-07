import { useState } from 'react';
import { CheckCircle, XCircle, ArrowRight, Trophy, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ClinicalCase, Question, QuizState } from '@/types';

interface QuizInterfaceProps {
  caseData: ClinicalCase;
  onComplete: (results: QuizState) => void;
  onCancel: () => void;
}

const QuizInterface = ({ caseData, onComplete, onCancel }: QuizInterfaceProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = caseData.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / caseData.questions.length) * 100;

  const handleSelectAnswer = (answerIndex: number) => {
    if (showFeedback) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    setShowFeedback(true);
    setAnswers([...answers, selectedAnswer]);
  };

  const handleNext = () => {
    if (currentQuestionIndex < caseData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsCompleted(true);
      onComplete({
        currentQuestion: caseData.questions.length,
        answers: [...answers, selectedAnswer],
        score: answers.reduce((sum, answer, index) => {
          const isLast = index === caseData.questions.length - 1;
          if (isLast) {
            return sum + (selectedAnswer === caseData.questions[index].correctAnswer ? caseData.questions[index].points : 0);
          }
          return sum + (answer === caseData.questions[index].correctAnswer ? caseData.questions[index].points : 0);
        }, 0),
        isComplete: true,
        startTime: Date.now() - (caseData.questions.length * 60000),
        endTime: Date.now()
      });
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setAnswers([]);
    setIsCompleted(false);
  };

  if (isCompleted) {
    const correctCount = answers.filter((a, i) => 
      a === caseData.questions[i].correctAnswer
    ).length + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0);
    
    const totalPoints = caseData.questions.reduce((sum, q) => sum + q.points, 0);
    const score = Math.round((correctCount / caseData.questions.length) * 100);

    return (
      <Card className="clinical-card">
        <CardContent className="p-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="h-10 w-10 text-white" />
            </div>
            
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-2">
              Przypadek zakończony!
            </h2>
            
            <div className="text-6xl font-bold text-teal-600 mb-4">
              {score}%
            </div>
            
            <p className="text-slate-600 mb-6">
              {correctCount} z {caseData.questions.length} pytań poprawnych
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={handleRetry} variant="outline">
                <RotateCcw className="mr-2 h-4 w-4" />
                Spróbuj ponownie
              </Button>
              <Button onClick={onCancel}>
                Wróć do przypadków
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="clinical-card">
      <CardContent className="p-6 md:p-8">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <Badge className="bg-teal-100 text-teal-700">
              Pytanie {currentQuestionIndex + 1} z {caseData.questions.length}
            </Badge>
            <span className="text-sm text-slate-500">
              {Math.round(progress)}% ukończone
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question */}
        <div className="mb-8">
          <h3 className="font-serif text-xl md:text-2xl font-bold text-slate-900 mb-2">
            {currentQuestion.question}
          </h3>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Badge variant="outline">
              {currentQuestion.points} punktów
            </Badge>
          </div>
        </div>

        {/* Answer Options */}
        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correctAnswer;
            
            let variant = 'default';
            if (showFeedback) {
              if (isCorrect) variant = 'correct';
              else if (isSelected && !isCorrect) variant = 'incorrect';
              else variant = 'neutral';
            } else if (isSelected) {
              variant = 'selected';
            }

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                disabled={showFeedback}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                  variant === 'correct'
                    ? 'bg-green-50 border-green-500 text-green-900'
                    : variant === 'incorrect'
                    ? 'bg-red-50 border-red-500 text-red-900'
                    : variant === 'selected'
                    ? 'bg-teal-50 border-teal-500 text-teal-900'
                    : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-teal-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    variant === 'correct'
                      ? 'bg-green-500 text-white'
                      : variant === 'incorrect'
                      ? 'bg-red-500 text-white'
                      : variant === 'selected'
                      ? 'bg-teal-500 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}>
                    {variant === 'correct' ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : variant === 'incorrect' ? (
                      <XCircle className="h-4 w-4" />
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Feedback Section */}
        {showFeedback && (
          <div className={`p-4 rounded-xl mb-6 ${
            selectedAnswer === currentQuestion.correctAnswer
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}>
            <div className="flex items-start gap-3">
              {selectedAnswer === currentQuestion.correctAnswer ? (
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
              )}
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  {selectedAnswer === currentQuestion.correctAnswer ? 'Poprawna odpowiedź!' : 'Niepoprawna odpowiedź'}
                </h4>
                <p className="text-sm text-slate-600">{currentQuestion.explanation}</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="outline" onClick={onCancel}>
            Anuluj
          </Button>
          <div className="flex-1" />
          {!showFeedback ? (
            <Button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="bg-teal-600 hover:bg-teal-700"
            >
              Zatwierdź
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="bg-teal-600 hover:bg-teal-700"
            >
              {currentQuestionIndex < caseData.questions.length - 1 ? (
                <>
                  Następne pytanie
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              ) : (
                'Zakończ przypadek'
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuizInterface;
