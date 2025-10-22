
"use client";

import { useState } from "react";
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
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Trash2, ArrowLeft } from "lucide-react";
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
import { useRouter } from "next/navigation";
import { historyLogs as initialHistoryLogs } from "@/lib/data/history";


export default function HistoryPage() {
  const [historyLogs, setHistoryLogs] = useState(initialHistoryLogs);
  const router = useRouter();

  const handleClearHistory = () => {
    setHistoryLogs([]);
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Retour</span>
          </Button>
          <h1 className="text-2xl font-bold">Historique des Activités</h1>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" disabled={historyLogs.length === 0}>
              <Trash2 className="mr-2 h-4 w-4" />
              Effacer l'historique
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Êtes-vous sûr de vouloir tout effacer ?</AlertDialogTitle>
              <AlertDialogDescription>
                Cette action est irréversible et supprimera définitivement tous les journaux d'activité.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleClearHistory}>
                Confirmer et effacer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Journal d'Activité</CardTitle>
          <CardDescription>
            Liste des actions récentes effectuées sur la plateforme.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Action</TableHead>
                <TableHead>Détails</TableHead>
                <TableHead className="w-[150px]">Utilisateur</TableHead>
                <TableHead className="w-[180px] text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {historyLogs.length > 0 ? (
                historyLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>
                      <Badge variant={log.variant}>{log.action}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{log.details}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6 hidden sm:flex">
                            <AvatarFallback>{log.user.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span>{log.user}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">{log.date}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                        L'historique est vide.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}

    