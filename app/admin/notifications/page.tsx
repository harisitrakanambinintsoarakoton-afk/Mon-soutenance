
"use client";

import { useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Send, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { notifications as initialNotifications } from "@/lib/data/notifications";
import type { Notification } from "@/lib/notifications";


export default function NotificationsPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [sendToStudents, setSendToStudents] = useState(true);
  const [sendToTeachers, setSendToTeachers] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!title || !message || (!sendToStudents && !sendToTeachers)) {
      toast({
        variant: "destructive",
        title: "Champs requis manquants",
        description: "Veuillez remplir le titre, le message et sélectionner au moins un destinataire.",
      });
      return;
    }
    
    setIsSubmitting(true);

    setTimeout(() => {
        const recipients: string[] = [];
        if (sendToStudents) recipients.push("Étudiant");
        if (sendToTeachers) recipients.push("Enseignant");
        
        const newNotification: Notification = {
            id: `notif_${Date.now()}`,
            title,
            message,
            recipients,
            createdAt: new Date().toISOString(),
        };

        setNotifications([newNotification, ...notifications]);

        toast({
            title: "Notification envoyée (Simulation)!",
            description: "Votre message a été ajouté à la liste locale.",
        });

        // Reset form
        setTitle("");
        setMessage("");
        setSendToStudents(true);
        setSendToTeachers(false);
        setIsSubmitting(false);
    }, 1000);
  };

  return (
    <>
      <div className="flex items-center gap-4">
         <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Retour</span>
        </Button>
        <h1 className="text-2xl font-bold">Envoyer une Notification</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Nouvelle Notification</CardTitle>
          <CardDescription>
            Rédigez votre message et choisissez les destinataires. La
            notification apparaîtra dans l'espace de chaque utilisateur concerné.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Titre de la notification</Label>
            <Input
              id="title"
              placeholder="Ex: Information importante"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              placeholder="Écrivez votre message ici..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-[150px]"
              disabled={isSubmitting}
            />
          </div>
          <div className="space-y-4">
            <Label>Destinataires</Label>
            <div className="flex flex-col space-y-3">
               <div className="flex items-center space-x-2">
                <Checkbox
                    id="students"
                    checked={sendToStudents}
                    onCheckedChange={(checked) => setSendToStudents(!!checked)}
                    disabled={isSubmitting}
                />
                <Label htmlFor="students" className="font-normal">
                    Étudiants
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                 <Checkbox
                    id="teachers"
                    checked={sendToTeachers}
                    onCheckedChange={(checked) => setSendToTeachers(!!checked)}
                    disabled={isSubmitting}
                />
                <Label htmlFor="teachers" className="font-normal">
                    Enseignants
                </Label>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            <Send className="mr-2 h-4 w-4" />
            {isSubmitting ? "Envoi en cours..." : "Envoyer la notification"}
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}

    