
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, Trash2, ArrowLeft, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import type { Survey, SurveyQuestion } from "@/lib/surveys";
import { surveys as initialSurveys } from "@/lib/data/surveys";

export default function CreateSurveyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const surveyId = searchParams.get('id');
  const { toast } = useToast();
  
  const [surveys, setSurveys] = useState(initialSurveys);
  const [existingSurvey, setExistingSurvey] = useState<Survey | undefined>(undefined);
  const [isLoadingSurvey, setIsLoadingSurvey] = useState(!!surveyId);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<SurveyQuestion[]>([
    {
      id: `q_${Date.now()}`,
      text: "Quelle est votre appréciation globale du cours ?",
      type: "scale",
      options: ["1 (Mauvais)", "2", "3", "4", "5 (Excellent)"],
    },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (surveyId) {
      const survey = surveys.find(s => s.id === surveyId);
      setExistingSurvey(survey);
      if (survey) {
        setTitle(survey.title);
        setDescription(survey.description);
        if (survey.questions && Array.isArray(survey.questions)) {
          setQuestions(survey.questions);
        }
      }
      setIsLoadingSurvey(false);
    }
  }, [surveyId, surveys]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: `q_${Date.now()}`,
        text: "",
        type: "text",
        options: [],
      },
    ]);
  };

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id: string, updatedField: Partial<SurveyQuestion>) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, ...updatedField } : q))
    );
  };
  
  const addOption = (questionId: string) => {
     const newQuestions = questions.map(q => {
        if(q.id === questionId) {
            return {...q, options: [...(q.options || []), ""]};
        }
        return q;
     });
     setQuestions(newQuestions);
  }

  const updateOption = (questionId: string, optionIndex: number, value: string) => {
     const newQuestions = questions.map(q => {
        if(q.id === questionId) {
            const newOptions = [...(q.options || [])];
            newOptions[optionIndex] = value;
            return {...q, options: newOptions};
        }
        return q;
     });
     setQuestions(newQuestions);
  }

  const removeOption = (questionId: string, optionIndex: number) => {
    const newQuestions = questions.map(q => {
        if(q.id === questionId) {
            const newOptions = (q.options || []).filter((_, i) => i !== optionIndex);
            return {...q, options: newOptions};
        }
        return q;
    });
    setQuestions(newQuestions);
  }

  const handleSave = async () => {
    if (!title || !description) {
        toast({
            variant: "destructive",
            title: "Champs manquants",
            description: "Le titre et la description sont requis."
        });
        return;
    }
    
    setIsSubmitting(true);
    
    // This is a local simulation, we are not really saving to a DB
    setTimeout(() => {
        const idToSave = surveyId || `s_${Date.now()}`;
        const surveyData: Survey = {
            id: idToSave,
            title,
            description,
            questions,
            status: existingSurvey?.status || 'Draft',
            teacherId: "admin-user-id", // Mock user ID
            responseCount: existingSurvey?.responseCount || 0,
        };

        if (existingSurvey) {
            setSurveys(surveys.map(s => s.id === idToSave ? surveyData : s));
        } else {
            setSurveys([surveyData, ...surveys]);
        }

        toast({
            title: "Sondage sauvegardé (Simulation) !",
            description: `Le sondage "${title}" a été enregistré localement.`
        });
        router.push('/admin');
        setIsSubmitting(false);
    }, 1000);
  };
  
   if (isLoadingSurvey) {
    return (
        <div className="flex items-center justify-center h-full">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }


  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Retour</span>
        </Button>
        <h1 className="text-2xl font-bold">{surveyId ? "Modifier le sondage" : "Créer un nouveau sondage"}</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Détails du sondage</CardTitle>
          <CardDescription>
            Renseignez les détails de votre sondage et ajoutez vos questions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Titre du sondage</Label>
            <Input
              id="title"
              placeholder="Ex: Satisfaction des étudiants"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Décrivez l'objectif de ce sondage..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
        </CardContent>
      </Card>

      {questions.map((question, index) => (
        <Card key={question.id}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Question {index + 1}</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeQuestion(question.id)}
              disabled={questions.length <= 1 || isSubmitting}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor={`q-text-${question.id}`}>
                Texte de la question
              </Label>
              <Input
                id={`q-text-${question.id}`}
                placeholder="Ex: Que pensez-vous de... ?"
                value={question.text}
                onChange={(e) =>
                  updateQuestion(question.id, { text: e.target.value })
                }
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`q-type-${question.id}`}>
                Type de question
              </Label>
              <Select
                value={question.type}
                onValueChange={(value) =>
                  updateQuestion(question.id, { type: value as SurveyQuestion['type'], options: value === 'scale' ? ["1 (Mauvais)", "2", "3", "4", "5 (Excellent)"] : [] })
                }
                disabled={isSubmitting}
              >
                <SelectTrigger id={`q-type-${question.id}`}>
                  <SelectValue placeholder="Sélectionnez un type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Texte</SelectItem>
                  <SelectItem value="multiple-choice">Choix multiple</SelectItem>
                  <SelectItem value="scale">Échelle (1-5)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {question.type === "multiple-choice" && (
              <div className="space-y-3 pl-4 border-l-2">
                <Label>Options de réponse</Label>
                {(question.options || []).map((option, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-2">
                    <Input
                      placeholder={`Option ${optIndex + 1}`}
                      value={option}
                      onChange={(e) => updateOption(question.id, optIndex, e.target.value)}
                      disabled={isSubmitting}
                    />
                    <Button variant="ghost" size="icon" onClick={() => removeOption(question.id, optIndex)} disabled={isSubmitting}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={() => addOption(question.id)} disabled={isSubmitting}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter une option
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      <div className="flex justify-between">
        <Button variant="outline" onClick={addQuestion} disabled={isSubmitting}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Ajouter une question
        </Button>
        <div className="flex gap-2">
            <Button variant="ghost" asChild>
                <a onClick={() => router.back()} className="cursor-pointer">Annuler</a>
            </Button>
            <Button onClick={handleSave} disabled={isSubmitting || isLoadingSurvey}>
                {isSubmitting ? (
                  <>
                   <Loader2 className="mr-2 h-4 w-4 animate-spin"/> Enregistrement...
                  </>
                ) : "Enregistrer le sondage"}
            </Button>
        </div>
      </div>
    </div>
  );
}

    