
"use client";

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
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";


const historyLogs = [
  {
    id: "1",
    action: "Réponse Soumise",
    details: "Sondage: Qualité des cours...",
    user: "Marie Curie",
    date: "2024-07-22 11:30",
    variant: "secondary" as const,
  },
  {
    id: "2",
    action: "Connexion Réussie",
    details: "Utilisateur: marie.curie@example.com",
    user: "Marie Curie",
    date: "2024-07-20 18:45",
    variant: "secondary",
  },
];

export default function TeacherHistoryPage() {
    const router = useRouter();
  return (
    <>
        <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Retour</span>
            </Button>
            <h1 className="text-2xl font-bold">Historique</h1>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Journal d'Activité</CardTitle>
          <CardDescription>
            Liste de vos actions récentes effectuées sur la plateforme.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Action</TableHead>
                <TableHead>Détails</TableHead>
                <TableHead className="w-[180px] text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {historyLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>
                     <Badge variant={log.variant}>{log.action}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{log.details}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{log.date}</TableCell>
                </TableRow>
              ))}
               {historyLogs.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center">
                    Aucune activité récente.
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

    