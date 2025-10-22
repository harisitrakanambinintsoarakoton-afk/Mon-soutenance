
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  CheckCircle2,
  FileText,
  PlusCircle,
  Users,
  MoreHorizontal,
  Trash2,
  FileEdit,
  Loader2,
  ArrowUpRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import type { Survey } from "@/lib/surveys";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { surveys as initialSurveys } from "@/lib/data/surveys";
import { users as initialUsers } from "@/lib/data/users";


const AddUserButton = () => (
    <Button asChild>
        <Link href="/admin/users">
            <PlusCircle className="h-4 w-4 mr-2" />
            Ajouter un utilisateur
        </Link>
    </Button>
);

export default function AdminDashboard() {
  const router = useRouter();
  const { toast } = useToast();
  const [surveys, setSurveys] = useState<Survey[]>(initialSurveys);
  const [isLoadingSurveys, setIsLoadingSurveys] = useState(false);

  const handleUpdateStatus = (surveyId: string, status: 'Published' | 'Closed') => {
    setSurveys(surveys.map(s => s.id === surveyId ? { ...s, status } : s));
    toast({
        title: "Statut mis à jour (Simulation)",
        description: `Le sondage a été ${status === 'Published' ? 'publié' : 'fermé'}.`
    });
  };

  const handleDelete = (surveyId: string, surveyTitle: string) => {
    setSurveys(surveys.filter(s => s.id !== surveyId));
    toast({
        title: "Sondage supprimé (Simulation)",
        description: `Le sondage "${surveyTitle}" a été supprimé localement.`
    });
  };

  const totalResponses = surveys?.reduce((sum, s) => sum + (s.responseCount || 0), 0) ?? 0;
  const totalSurveys = surveys?.length ?? 0;
  const activeSurveys = surveys?.filter((s) => s.status === "Published").length ?? 0;

  const totalStudents = initialUsers.filter(u => u.role === 'Étudiant').length;
  const totalTeachers = initialUsers.filter(u => u.role === 'Enseignant').length;
  const totalUsers = totalStudents + totalTeachers;
  const participationRate =
    totalUsers > 0 && totalResponses > 0
      ? Math.round((totalResponses / totalUsers) * 100)
      : 0;

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Tableau de bord
        </h1>
        <div className="flex items-center gap-2">
          <AddUserButton />
          <Button asChild>
            <Link href="/admin/create-survey">
              <PlusCircle className="h-4 w-4 mr-2" />
              Créer un sondage
            </Link>
          </Button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sondages Actifs</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSurveys}</div>
            <p className="text-xs text-muted-foreground">
              sur {totalSurveys} au total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total des Réponses</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalResponses}</div>
            <p className="text-xs text-muted-foreground">
              recueillies sur tous les sondages
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taux de Participation</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{participationRate}%</div>
            <p className="text-xs text-muted-foreground">
              des utilisateurs ont répondu
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total des Sondages</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSurveys}</div>
            <p className="text-xs text-muted-foreground">
              créés dans le système
            </p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Sondages Récents</CardTitle>
          <CardDescription>
            Gérez vos sondages et consultez les résultats.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Titre du sondage</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Réponses</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingSurveys && (
                 <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">
                        <div className="flex justify-center items-center">
                            <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                            Chargement des sondages...
                        </div>
                    </TableCell>
                 </TableRow>
              )}
              {!isLoadingSurveys && surveys?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">Aucun sondage pour le moment. Créez-en un pour commencer.</TableCell>
                </TableRow>
              )}
              {!isLoadingSurveys && surveys?.map((survey) => (
                <TableRow key={survey.id} >
                  <TableCell className="font-medium">{survey.title}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        survey.status === "Published"
                          ? "default"
                          : survey.status === "Closed"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {survey.status === 'Published' ? 'Publié' : survey.status === 'Closed' ? 'Fermé' : 'Brouillon'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {survey.responseCount || 0}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                         <DropdownMenuItem asChild>
                            <Link href={`/admin/surveys/${survey.id}/results`} className="cursor-pointer">
                                <ArrowUpRight className="mr-2 h-4 w-4" /> Voir les résultats
                            </Link>
                         </DropdownMenuItem>
                         <DropdownMenuItem asChild>
                            <Link href={`/admin/create-survey?id=${survey.id}`} className="cursor-pointer">
                                <FileEdit className="mr-2 h-4 w-4" /> Modifier
                            </Link>
                         </DropdownMenuItem>
                        {survey.status === "Draft" && (
                          <DropdownMenuItem onClick={() => handleUpdateStatus(survey.id, 'Published')} className="cursor-pointer">
                            Publier
                          </DropdownMenuItem>
                        )}
                        {survey.status === "Published" && (
                           <DropdownMenuItem onClick={() => handleUpdateStatus(survey.id, 'Closed')} className="cursor-pointer">
                            Fermer
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem 
                                className="text-destructive focus:text-destructive cursor-pointer"
                                onSelect={(e) => e.preventDefault()}
                                >
                                <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                    Cette action est irréversible. Le sondage "{survey.title}" et toutes ses réponses seront définitivement supprimés.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(survey.id, survey.title)}>Supprimer</AlertDialogAction>
                                </AlertDialogFooter>
                                </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}

    