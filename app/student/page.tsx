
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
import { Activity, CheckCircle2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useMemo, useState } from "react";
import { surveys as allSurveys } from "@/lib/data/surveys";
import { responses as allResponses } from "@/lib/data/responses";

export default function StudentDashboard() {
  const router = useRouter();
  const { user } = useAuth();
  
  const [isLoading, setIsLoading] = useState(false);

  const availableSurveys = useMemo(() => {
    return allSurveys.filter(s => s.status === 'Published');
  }, []);

  const userResponses = useMemo(() => {
    if (!user) return [];
    return allResponses.filter(r => r.userId === user.id);
  }, [user]);

  const respondedSurveyIds = useMemo(() => {
    return new Set(userResponses.map(r => r.surveyId) || []);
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
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-2">
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sondages à compléter</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : surveysToComplete.length}</div>
            <p className="text-xs text-muted-foreground">
              Votre avis est important pour nous.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sondages terminés</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : surveysCompleted.length}</div>
            <p className="text-xs text-muted-foreground">
              Merci pour votre participation !
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="cursor-pointer" onClick={() => router.push('/student/surveys')}>
          <CardTitle>Sondages Récents à compléter</CardTitle>
          <CardDescription>
            Votre opinion compte ! Participez aux sondages ci-dessous. Cliquez ici pour voir tous les sondages.
          </CardDescription>
        </CardHeader>
        <CardContent>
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
                      Chargement des sondages...
                    </div>
                  </TableCell>
                </TableRow>
              )}
              {!isLoading && surveysToComplete.length === 0 && (
                 <TableRow>
                    <TableCell colSpan={3} className="text-center h-24">
                        Aucun sondage disponible pour le moment.
                    </TableCell>
                 </TableRow>
              )}
              {!isLoading && surveysToComplete.slice(0, 3).map((survey) => {
                return (
                  <TableRow key={survey.id} className="hover:bg-muted/50 cursor-pointer" onClick={() => router.push(`/student/surveys/${survey.id}`)}>
                    <TableCell className="font-medium">{survey.title}</TableCell>
                    <TableCell className="text-muted-foreground max-w-sm truncate">{survey.description}</TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant={"default"} size="sm" onClick={(e) => e.stopPropagation()}>
                        <Link href={`/student/surveys/${survey.id}`}>Répondre</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}

    