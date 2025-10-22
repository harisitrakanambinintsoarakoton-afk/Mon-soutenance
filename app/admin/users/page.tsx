
"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  PlusCircle,
  FileEdit,
  Trash2,
  FileSpreadsheet,
  FileText,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import Papa from 'papaparse';
import { useRouter } from "next/navigation";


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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { users as initialUsers } from "@/lib/data/users";

type User = {
    id: string;
    name: string;
    email: string;
    role: "Étudiant" | "Enseignant" | "Admin";
    avatarUrl?: string;
};


const AddUserDialog = ({ onUserAdded }: { onUserAdded: (newUser: User) => void }) => {
    const { toast } = useToast();
    const [open, setOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);
        const firstName = formData.get("firstName") as string;
        const lastName = formData.get("lastName") as string;
        const email = formData.get("email") as string;
        const role = formData.get("role") as "Étudiant" | "Enseignant" | "Admin";

        const fullName = `${firstName} ${lastName}`;
        const newUser: User = {
            id: `user_${Date.now()}`,
            name: fullName,
            email,
            role
        };

        setTimeout(() => {
            onUserAdded(newUser);
            toast({
                title: "Succès (Simulation)",
                description: `L'utilisateur ${fullName} a été ajouté localement.`,
            });
            setIsSubmitting(false);
            setOpen(false);
        }, 1000);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Ajouter un utilisateur
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Ajouter un nouvel utilisateur</DialogTitle>
                    <DialogDescription>
                        Remplissez les informations ci-dessous pour créer un nouveau compte (simulation).
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">Prénom</Label>
                                <Input id="firstName" name="firstName" placeholder="Jean" required disabled={isSubmitting} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName">Nom</Label>
                                <Input id="lastName" name="lastName" placeholder="Dupont" required disabled={isSubmitting} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" placeholder="jean.dupont@example.com" required disabled={isSubmitting} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="role">Rôle</Label>
                            <Select name="role" required defaultValue="Étudiant" disabled={isSubmitting}>
                                <SelectTrigger id="role">
                                    <SelectValue placeholder="Sélectionner un rôle" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Étudiant">Étudiant</SelectItem>
                                    <SelectItem value="Enseignant">Enseignant</SelectItem>
                                    <SelectItem value="Admin">Admin</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="password">Mot de passe</Label>
                             <Input id="password" name="password" type="password" required disabled={isSubmitting} placeholder="(non utilisé en simulation)"/>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={isSubmitting}>Annuler</Button>
                        <Button type="submit" disabled={isSubmitting}>
                          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                          {isSubmitting ? "Création..." : "Créer l'utilisateur"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

const EditUserDialog = ({ user, onUserUpdated, children }: { user: User, onUserUpdated: (user: User) => void, children: React.ReactNode }) => {
    const { toast } = useToast();
    const [open, setOpen] = useState(false);
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [role, setRole] = useState(user.role);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleUpdate = async () => {
        setIsSubmitting(true);
        setTimeout(() => {
            const updatedUser = { ...user, name, email, role };
            onUserUpdated(updatedUser);
            toast({
                title: "Utilisateur mis à jour (Simulation)",
                description: `Les informations de ${name} ont été modifiées localement.`,
            });
            setIsSubmitting(false);
            setOpen(false);
        }, 1000);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Modifier l'utilisateur</DialogTitle>
                    <DialogDescription>
                        Mettez à jour les informations de l'utilisateur.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="edit-name">Nom complet</Label>
                        <Input id="edit-name" value={name} onChange={(e) => setName(e.target.value)} disabled={isSubmitting}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="edit-email">Email</Label>
                        <Input id="edit-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isSubmitting}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="edit-role">Rôle</Label>
                        <Select value={role} onValueChange={(value) => setRole(value as "Étudiant" | "Enseignant" | "Admin")} disabled={isSubmitting}>
                            <SelectTrigger id="edit-role">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Étudiant">Étudiant</SelectItem>
                                <SelectItem value="Enseignant">Enseignant</SelectItem>
                                <SelectItem value="Admin">Admin</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="ghost" disabled={isSubmitting}>Annuler</Button>
                    </DialogClose>
                    <Button onClick={handleUpdate} disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                        {isSubmitting ? "Sauvegarde..." : "Sauvegarder"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};


export default function UsersPage() {
    const { toast } = useToast();
    const router = useRouter();
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [isLoading, setIsLoading] = useState(false);

    const handleAddUser = (newUser: User) => {
        setUsers([newUser, ...users]);
    };

    const handleUpdateUser = (updatedUser: User) => {
        setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    };

    const handleDeleteUser = async (userId: string, userName: string) => {
        setUsers(users.filter(u => u.id !== userId));
        toast({
            title: "Utilisateur supprimé (Simulation)",
            description: `L'utilisateur ${userName} a été supprimé de la liste locale.`,
            variant: "destructive",
        });
    };
    
    const handleExportCSV = () => {
        if(!users) return;
        const csvData = users.map(user => ({
            ID: user.id,
            Nom: user.name,
            Email: user.email,
            Rôle: user.role,
        }));

        const csv = Papa.unparse(csvData);
        const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'liste_utilisateurs.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExportPDF = () => {
        if(!users) return;
        const doc = new jsPDF();
        const tableColumn = ["ID", "Nom", "Email", "Rôle"];
        const tableRows: any[] = [];

        users.forEach(user => {
            const userData = [
                user.id,
                user.name,
                user.email,
                user.role,
            ];
            tableRows.push(userData);
        });

        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.text("Liste des Utilisateurs", 14, 22);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(100);
        const date = new Date().toLocaleDateString('fr-FR');
        doc.text(`Exporté le : ${date}`, 14, 30);

        (doc as any).autoTable({
            startY: 35,
            head: [tableColumn],
            body: tableRows,
            theme: 'striped',
            headStyles: { 
                fillColor: [30, 136, 229],
                textColor: 255,
                font: 'helvetica',
                fontStyle: 'bold',
                fontSize: 12,
            },
            styles: {
                font: 'helvetica',
                fontSize: 10,
            },
            alternateRowStyles: {
                fillColor: [245, 245, 245]
            }
        });

        doc.save('liste_utilisateurs.pdf');
    };


  return (
    <>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" onClick={() => router.back()}>
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Retour</span>
              </Button>
              <h1 className="text-2xl font-bold">Gestion des Utilisateurs</h1>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleExportCSV} disabled={!users || users.length === 0}>
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Exporter en CSV
                </Button>
                <Button variant="outline" onClick={handleExportPDF} disabled={!users || users.length === 0}>
                    <FileText className="mr-2 h-4 w-4" />
                    Exporter en PDF
                </Button>
                <AddUserDialog onUserAdded={handleAddUser} />
            </div>
        </div>
        <Card>
        <CardHeader>
            <CardTitle>Utilisateurs</CardTitle>
            <CardDescription>
            Liste de tous les utilisateurs enregistrés sur la plateforme.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                    <span className="sr-only">Avatar</span>
                </TableHead>
                <TableHead>Nom</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rôle</TableHead>
                <TableHead>
                    <span className="sr-only">Actions</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading && (
                     <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                            <div className="flex justify-center items-center">
                                <Loader2 className="h-6 w-6 animate-spin mr-2"/> Chargement...
                            </div>
                        </TableCell>
                    </TableRow>
                )}
                {!isLoading && users?.map((user) => (
                    <TableRow key={user.id}>
                        <TableCell className="hidden sm:table-cell">
                        <Avatar className="h-9 w-9">
                            {user.avatarUrl ? <AvatarImage src={user.avatarUrl} alt="Avatar" /> : null}
                            <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        </TableCell>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                            <Badge variant={user.role === 'Admin' ? 'destructive' : user.role === 'Enseignant' ? 'default': 'secondary'}>{user.role}</Badge>
                        </TableCell>
                        <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button
                                aria-haspopup="true"
                                size="icon"
                                variant="ghost"
                            >
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Ouvrir le menu</span>
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                             <EditUserDialog user={user} onUserUpdated={handleUpdateUser}>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
                                    <FileEdit className="mr-2 h-4 w-4" />
                                    Modifier
                                </DropdownMenuItem>
                            </EditUserDialog>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive focus:text-destructive cursor-pointer" onSelect={(e) => e.preventDefault()}>
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Supprimer
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer cet utilisateur ?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Cette action est irréversible. Le compte de <strong>{user.name}</strong> sera définitivement supprimé de la base de données.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDeleteUser(user.id, user.name)}>
                                            Supprimer
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                ))}
                 {!isLoading && users?.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                            Aucun utilisateur trouvé.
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

    