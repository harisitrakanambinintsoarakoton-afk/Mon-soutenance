
"use client";

import { useState, useMemo } from "react";
import { Bell, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { notifications as initialNotifications } from "@/lib/data/notifications";
import type { Notification } from "@/lib/notifications";
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function TeacherNotificationsPage() {
  const router = useRouter();
  const { user } = useAuth();
  
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications.filter(n => n.recipients.includes("Enseignant")));
  const [readNotifications, setReadNotifications] = useState<Set<string>>(new Set());

  const unreadCount = useMemo(() => {
    return notifications.filter(n => !readNotifications.has(n.id)).length;
  }, [notifications, readNotifications]);

  const handleNotificationClick = (notificationId: string) => {
    setReadNotifications(prev => new Set(prev).add(notificationId));
  };

  return (
    <div className="space-y-6">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Retour</span>
            </Button>
            <h1 className="text-2xl font-bold">Notifications</h1>
        </div>
       <Card>
        <CardHeader>
          <CardTitle>Boîte de réception</CardTitle>
          <CardDescription>
             {unreadCount > 0
              ? `Vous avez ${unreadCount} nouvelle${unreadCount > 1 ? 's' : ''} notification${unreadCount > 1 ? 's' : ''}.`
              : "Vous n'avez aucune nouvelle notification."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {notifications.map((notification) => {
              const isRead = readNotifications.has(notification.id);
              const date = new Date(notification.createdAt);
              const timeAgo = date ? formatDistanceToNow(date, { addSuffix: true, locale: fr }) : '';
              
              return (
               <Dialog key={notification.id} onOpenChange={() => handleNotificationClick(notification.id)}>
                <DialogTrigger asChild>
                    <div
                    className={cn(
                      "flex items-start gap-4 rounded-lg border p-4 transition-colors cursor-pointer hover:bg-muted/80",
                      isRead ? "bg-muted/50 text-muted-foreground" : "bg-background"
                    )}
                    >
                    <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", isRead ? "bg-muted-foreground/20" : "bg-primary/10")}>
                         <Bell className={cn("h-5 w-5", isRead ? "" : "text-primary")} />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <p className={cn("font-semibold", !isRead && "text-foreground")}>
                                {notification.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {timeAgo}
                            </p>
                        </div>
                        <p className="text-sm mt-1 line-clamp-2">{notification.message}</p>
                    </div>
                     {!isRead && (
                        <Badge>Nouveau</Badge>
                     )}
                    </div>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{notification.title}</DialogTitle>
                         <DialogDescription className="pt-2">
                             {timeAgo}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <p>{notification.message}</p>
                    </div>
                </DialogContent>
             </Dialog>
            )})}
            {notifications.length === 0 && (
                <div className="text-center text-muted-foreground py-12">
                    <Bell className="mx-auto h-12 w-12" />
                    <p className="mt-4">Aucune notification pour le moment.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}

    