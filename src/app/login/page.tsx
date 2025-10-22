
"use client";

import { useRouter } from "next/navigation";
import { GraduationCap, User, Crown, Check, ArrowLeft, LogIn, UserPlus, Mail, Lock, Eye, EyeOff, Home, Package2 } from "lucide-react";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth, type User as AuthUser } from "@/hooks/use-auth";


const roles = [
  {
    name: "Étudiant",
    description: "Répondre aux sondages et consulter mes résultats",
    icon: GraduationCap,
    id: "student",
    color: "text-green-500",
    bgColor: "bg-green-100",
  },
  {
    name: "Enseignant",
    description: "Participer et consulter l'historique des réponses",
    icon: User,
    id: "teacher",
    color: "text-blue-500",
    bgColor: "bg-blue-100",
  },
  {
    name: "Administrateur",
    description: "Créer des sondages et gérer la plateforme",
    icon: Crown,
    id: "admin",
    color: "text-yellow-500",
    bgColor: "bg-yellow-100",
  },
];

const TabButton = ({ active, onClick, children, disabled }: { active: boolean, onClick: () => void, children: React.ReactNode, disabled?: boolean }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold rounded-t-lg transition-all",
            active ? "bg-card text-foreground shadow-sm" : "bg-muted/50 text-muted-foreground hover:bg-card/80",
            "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
    >
        {children}
    </button>
);


export default function RoleSelectionPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading, login, signup } = useAuth();
  
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [formMode, setFormMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
        toast({
            title: "Connexion réussie !",
            description: "Vous allez être redirigé...",
        });
        const targetPath = user.role === 'Admin' ? '/admin' : user.role === 'Enseignant' ? '/teacher' : '/student';
        router.push(targetPath);
    }
  }, [user, loading, router, toast]);

  const handleRoleSelection = (roleId: string) => {
    setSelectedRole(roleId);
    setFormMode("login");
  };
  
  const handleBack = () => {
      setSelectedRole(null);
  }

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    
    try {
       await login(email, password);
       // useEffect will handle redirection
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Erreur de connexion",
            description: error.message,
        });
    } finally {
        setIsSubmitting(false);
    }
  };
  
  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedRole) return;
    setIsSubmitting(true);
  
    const formData = new FormData(event.currentTarget);
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("signup-email") as string;
    const password = formData.get("signup-password") as string;
    
    const roleNameMap: Record<string, AuthUser['role']> = {
        student: "Étudiant",
        teacher: "Enseignant",
        admin: "Admin"
    };
    const roleName = roleNameMap[selectedRole];

    try {
        await signup(email, password, `${firstName} ${lastName}`, roleName);
        // On success, the useEffect will handle redirection
    } catch (error: any) {
         toast({
            variant: "destructive",
            title: "Erreur d'inscription",
            description: error.message,
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  const selectedRoleInfo = roles.find(r => r.id === selectedRole);

  const Logo = () => (
    <Link href="/" className="flex items-center gap-2 font-semibold" prefetch={false}>
      <Package2 className="h-6 w-6 text-primary" />
      <span className="font-headline text-primary text-xl">OniFlect</span>
    </Link>
  );

  return (
    <div className="min-h-screen w-full lg:grid lg:grid-cols-2 bg-background">
      <div className="hidden lg:flex flex-col items-center justify-center p-12 bg-gradient-to-br from-primary to-purple-600 text-white relative">
        <div className="absolute top-8 left-8 flex items-center gap-4">
            <Logo />
            <Button variant="ghost" className="text-white hover:bg-white/20 hover:text-white" asChild>
                <Link href="/"><Home className="mr-2 h-4 w-4" /> Page d'accueil</Link>
            </Button>
        </div>
        <div className="text-center">
            <div className="inline-block">
                <Image
                    src="https://www.ymcamada.org/wp-content/uploads/2025/04/482054088_1191968709601890_6469844071843505513_n-removebg-preview.png"
                    alt="Logo Université"
                    width={120}
                    height={120}
                    className="mx-auto"
                />
                <div className="mt-2 h-0.5 bg-white" style={{ width: '120px' }}></div>
            </div>
            <h1 className="text-5xl font-bold mt-4 mb-4 font-headline">Rejoignez OniFlect</h1>
            <p className="text-xl mb-8 text-purple-200 max-w-md mx-auto">
            La plateforme dédiée à la collecte, l’analyse et la valorisation des opinions au service de l’éducation.
            </p>
        </div>
        <ul className="space-y-4 text-lg mt-8 border-t border-purple-400/30 pt-8">
          <li className="flex items-center gap-3">
            <Check className="h-5 w-5 text-purple-200" />
            <span>Création et diffusion de sondages en quelques clics</span>
          </li>
          <li className="flex items-center gap-3">
            <Check className="h-5 w-5 text-purple-200" />
            <span>Visualisation des résultats en temps réel</span>
          </li>
          <li className="flex items-center gap-3">
            <Check className="h-5 w-5 text-purple-200" />
            <span>Accès personnalisé pour administrateurs, enseignants et étudiants</span>
          </li>
        </ul>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12 relative">
         <div className="absolute top-8 right-8 flex items-center gap-4 lg:hidden">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/"><Home className="h-5 w-5 text-muted-foreground" /></Link>
            </Button>
            <Logo />
         </div>
        <div className="w-full max-w-md">
            {!selectedRole ? (
                <>
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold font-headline text-foreground">Bienvenue sur OniFlect</h2>
                        <p className="text-muted-foreground mt-2">
                        Pour commencer, veuillez sélectionner votre rôle.
                        </p>
                    </div>
                    
                    <div className="space-y-4">
                        {roles.map((role) => (
                        <button
                            key={role.id}
                            onClick={() => handleRoleSelection(role.id)}
                            className={cn(
                            "w-full text-left p-4 rounded-lg border-2 transition-all flex items-center gap-4",
                            "hover:shadow-md hover:border-primary",
                            "bg-card border-border"
                            )}
                        >
                            <div className={cn("p-3 rounded-full", role.bgColor)}>
                                <role.icon className={cn("h-6 w-6", role.color)} />
                            </div>
                            <div>
                            <h3 className="font-semibold text-lg text-foreground">{role.name}</h3>
                            <p className="text-sm text-muted-foreground">{role.description}</p>
                            </div>
                        </button>
                        ))}
                    </div>
                </>
            ) : (
                <div>
                 <Button variant="ghost" size="sm" onClick={handleBack} className="mb-6 -ml-3 text-muted-foreground hover:text-foreground">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Changer de rôle
                </Button>

                <div className="flex items-center gap-3 rounded-lg p-3 mb-6 bg-muted">
                    {selectedRoleInfo && <selectedRoleInfo.icon className={cn("h-6 w-6", selectedRoleInfo.color)} />}
                    <span className="font-semibold text-foreground">Connexion en tant que {selectedRoleInfo?.name}</span>
                </div>
                
                <div className="flex bg-muted rounded-t-lg">
                    <TabButton active={formMode === 'login'} onClick={() => setFormMode('login')} disabled={isSubmitting || loading}>
                    <LogIn /> Connexion
                    </TabButton>
                    <TabButton active={formMode === 'signup'} onClick={() => setFormMode('signup')} disabled={isSubmitting || loading}>
                        <UserPlus /> Inscription
                    </TabButton>
                </div>
                <div className="bg-card p-6 sm:p-8 rounded-b-xl shadow-sm">
                {formMode === 'login' ? (
                  <>
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold font-headline text-foreground">Connexion</h2>
                      <p className="text-muted-foreground mt-1 text-sm">
                          Accédez à votre espace OniFlect
                      </p>
                    </div>
                    <form className="space-y-4" onSubmit={handleLogin}>
                        <div>
                            <Label htmlFor="email">Adresse email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                                <Input name="email" id="email" type="email" placeholder="votre@email.com" required className="pl-9" />
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="password">Mot de passe</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                                <Input name="password" id="password" type={showPassword ? 'text' : 'password'} required className="pl-9 pr-10" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground">
                                    {showPassword ? <EyeOff /> : <Eye />}
                                </button>
                            </div>
                        </div>
                        <Button type="submit" className="w-full font-semibold !mt-6" disabled={isSubmitting || loading}>
                           {loading || isSubmitting ? 'Connexion en cours...' : 'Se connecter'}
                        </Button>
                    </form>
                  </>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold font-headline text-foreground">Inscription</h2>
                      <p className="text-muted-foreground mt-1 text-sm">
                          Créez votre compte {selectedRoleInfo?.name}
                      </p>
                    </div>
                    <form className="space-y-4" onSubmit={handleSignUp}>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                                <Label htmlFor="firstName">Prénom</Label>
                                <Input name="firstName" id="firstName" placeholder="Alex" required />
                            </div>
                            <div>
                                <Label htmlFor="lastName">Nom</Label>
                                <Input name="lastName" id="lastName" placeholder="Martin" required />
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="signup-email">Adresse email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                                <Input name="signup-email" id="signup-email" type="email" placeholder="votre@email.com" required className="pl-9"/>
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="signup-password">Mot de passe</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                                <Input name="signup-password" id="signup-password" type={showPassword ? 'text' : 'password'} required className="pl-9 pr-10"/>
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground">
                                    {showPassword ? <EyeOff /> : <Eye />}
                                </button>
                            </div>
                        </div>
                        <Button type="submit" className="w-full font-semibold !mt-6" disabled={isSubmitting || loading}>
                            {loading || isSubmitting ? 'Création en cours...' : 'Créer le compte'}
                        </Button>
                    </form>
                  </>
                )}
                </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}

    