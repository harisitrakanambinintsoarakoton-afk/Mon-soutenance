
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Survey } from "@/lib/surveys";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useMemo, useState } from "react";
import { surveys as allSurveys } from "@/lib/data/surveys";
import { responses as allResponses } from "@/lib/data/responses";


const SurveyTable = ({ surveys, responded, isLoading }: { surveys: Survey[], responded: boolean, isLoading: boolean }) => {
    const router = useRouter();
    
    const handleRowClick = (surveyId: string, isResponded: boolean) => {
        const url = isResponded 
            ? `/student/surveys/${surveyId}?view=true` 
            : `/student/surveys/${surveyId}`;
        router.push(url);
    };

    return (
        <Card>
            <CardContent className="pt-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Titre du sondage</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading && (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center h-24">
                                     <div className="flex justify-center items-center">
                                        <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                                        Chargement...
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                        {!isLoading && surveys.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center h-24">
                                    {responded ? "Vous n'avez répondu à aucun sondage." : "Aucun nouveau sondage disponible."}
                                </TableCell>
                            </TableRow>
                        )}
                        {!isLoading && surveys.map((survey) => (
                             <TableRow key={survey.id} onClick={() => handleRowClick(survey.id, responded)} className={"cursor-pointer hover:bg-muted/50"}>
                                <TableCell className="font-medium">{survey.title}</TableCell>
                                <TableCell className="text-muted-foreground max-w-sm truncate">{survey.description}</TableCell>
                                <TableCell className="text-right">
                                    <Button asChild variant={responded ? "outline" : "default"} size="sm" onClick={(e) => e.stopPropagation()}>
                                         <Link href={responded ? `/student/surveys/${survey.id}?view=true` : `/student/surveys/${survey.id}`}>
                                            {responded ? 'Consulter' : 'Répondre'}
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
};

export default function TeacherSurveysPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  
  const isLoading = loading;

  const availableSurveys = useMemo(() => {
    return allSurveys.filter(s => s.status === 'Published');
  }, []);

  const userResponses = useMemo(() => {
    if (!user) return [];
    return allResponses.filter(r => r.userId === user.id);
  }, [user]);

  const respondedSurveyIds = useMemo(() => {
    return new Set(userResponses?.map(r => r.surveyId) || []);
  }, [userResponses]);

  
  const surveysToComplete = useMemo(() => {
      if (!availableSurveys) return [];
      return availableSurveys.filter(s => !respondedSurveyIds.has(s.id));
  }, [availableSurveys, respondedSurveyIds]);

  const surveysCompleted = useMemo(() => {
      if (!availableSurveys) return [];
      return availableSurveys.filter(s => respondedSurveyIds.has(s.id));
  }, [availableSurveys, respondedSurveyIds]);

  return (
    <div className="space-y-4">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Retour</span>
            </Button>
            <h1 className="text-2xl font-bold">Mes Sondages</h1>
        </div>
      <Tabs defaultValue="to-complete" className="space-y-4">
        <TabsList>
          <TabsTrigger value="to-complete">
            À compléter ({isLoading ? '...' : surveysToComplete.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Terminés ({isLoading ? '...' : surveysCompleted.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="to-complete">
            <SurveyTable surveys={surveysToComplete} responded={false} isLoading={isLoading} />
        </TabsContent>
        <TabsContent value="completed">
            <SurveyTable surveys={surveysCompleted} responded={true} isLoading={isLoading} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

    