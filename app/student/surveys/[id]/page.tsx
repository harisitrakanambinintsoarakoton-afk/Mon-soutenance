
"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import type { Survey, SurveyResponse } from "@/lib/surveys";
import { surveys as allSurveys } from "@/lib/data/surveys";
import { responses as allResponses } from "@/lib/data/responses";

export default function TakeSurveyPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { id: surveyId } = params;
  const { toast } = useToast();
  const { user } = useAuth();

  const isReadOnly = searchParams.get('view') === 'true';

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [survey, setSurvey] = useState<Survey | undefined>(undefined);
  const [isLoadingSurvey, setIsLoadingSurvey] = useState(true);

  useEffect(() => {
    if (surveyId) {
      const foundSurvey = allSurveys.find(s => s.id === surveyId);
      setSurvey(foundSurvey);
    }
    setIsLoadingSurvey(false);
  }, [surveyId]);
  
  // Fetch user's previous answers if in read-only mode
  useEffect(() => {
    if (isReadOnly && user && surveyId) {
      const userResponsesForSurvey = allResponses.filter(r => r.surveyId === surveyId && r.userId === user.id);
      if (userResponsesForSurvey.length > 0) {
        const initialAnswers: Record<string, string> = {};
        userResponsesForSurvey.forEach(res => {
          initialAnswers[res.questionId] = res.answer;
        });
        setAnswers(initialAnswers);
      }
    }
  }, [isReadOnly, user, surveyId]);


  if (isLoadingSurvey) {
     return <div className="flex h-full items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>;
  }
  
  if (!survey) {
    return <div className="text-center">Sondage non trouvé ou inaccessible.</div>
  }

  const question = survey.questions[currentQuestionIndex];
  const totalQuestions = survey.questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleAnswerChange = (questionId: string, value: string) => {
    if (isReadOnly) return;
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const goToNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (!user || !survey) return;

    // Check if all questions are answered
    for (const q of survey.questions) {
        if (!answers[q.id]) {
            toast({
                variant: 'destructive',
                title: 'Réponse manquante',
                description: `Veuillez répondre à la question ${survey.questions.indexOf(q) + 1} avant de soumettre.`,
            });
            setCurrentQuestionIndex(survey.questions.indexOf(q));
            return;
        }
    }

    setIsSubmitting(true);
    setTimeout(() => {
        // Simulate saving responses
        console.log("Simulating submission for user:", user.id, "Answers:", answers);
        toast({
            title: "Sondage soumis (Simulation)!",
            description: "Merci pour votre participation.",
        })
        router.push('/student/surveys');
        setIsSubmitting(false);
    }, 1000);
  };

  const renderQuestionInput = () => {
    switch (question.type) {
      case "text":
        return (
          <Textarea
            placeholder="Votre réponse ici..."
            value={answers[question.id] || ""}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            className="h-40"
            disabled={isReadOnly}
          />
        );
      case "multiple-choice":
        return (
          <RadioGroup
            value={answers[question.id]}
            onValueChange={(value) => handleAnswerChange(question.id, value)}
            className="space-y-3"
            disabled={isReadOnly}
          >
            {(question.options || []).map((option: string) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                <Label htmlFor={`${question.id}-${option}`} className="font-normal">{option}</Label>
              </div>
            ))}
          </RadioGroup>
        );
      case "scale":
        return (
          <div className="flex justify-between">
             <RadioGroup
                value={answers[question.id]}
                onValueChange={(value) => handleAnswerChange(question.id, value)}
                className="flex w-full justify-around sm:justify-between flex-wrap gap-2"
                disabled={isReadOnly}
            >
            {(question.options || []).map((option: string, index: number) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <Label htmlFor={`${question.id}-${index}`}>{option}</Label>
                <RadioGroupItem value={option} id={`${question.id}-${index}`} />
              </div>
            ))}
            </RadioGroup>
          </div>
        );
      default:
        return <Input placeholder="Votre réponse" disabled={isReadOnly} />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
          <span className="sr-only">Retour</span>
        </Button>
        <div>
          <p className="text-sm text-muted-foreground">{survey.title}</p>
          <h1 className="text-2xl font-bold">{isReadOnly ? "Consulter le sondage" : "Répondre au sondage"}</h1>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            Question {currentQuestionIndex + 1} sur {totalQuestions}
          </CardTitle>
          <CardDescription className="pt-4 text-lg text-foreground">
            {question.text}
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[200px] flex items-center">
            <div className="w-full">
             {renderQuestionInput()}
            </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center gap-4">
            <Progress value={progress} className="w-full" />
            <div className="flex justify-between w-full mt-4">
                <Button variant="outline" onClick={goToPrevious} disabled={currentQuestionIndex === 0}>
                    Précédent
                </Button>

                {currentQuestionIndex < totalQuestions - 1 ? (
                    <Button onClick={goToNext}>Suivant</Button>
                ) : (
                    !isReadOnly && (
                    <Button onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Soumission...</> : "Soumettre"}
                    </Button>
                    )
                )}
                 {currentQuestionIndex === totalQuestions - 1 && isReadOnly && (
                    <Button onClick={() => router.back()}>Terminer</Button>
                )}
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}

    