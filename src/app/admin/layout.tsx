
"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Home,
  Package2,
  Users,
  LineChart,
  LogOut,
  PlusCircle,
  PanelLeft,
  ScrollText,
  Loader2,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (!loading && user?.role !== 'Admin') {
      // Redirect if not an admin
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const getPageTitle = () => {
    if (pathname === '/admin') return 'Dashboard';
    if (pathname === '/admin/statistics') return 'Statistiques';
    if (pathname.startsWith('/admin/create-survey')) return 'Créer un sondage';
    if (pathname.startsWith('/admin/surveys')) return 'Résultats du sondage';
    if (pathname === '/admin/users') return 'Utilisateurs';
    if (pathname === '/admin/history') return 'Historique';
    if (pathname === '/admin/notifications') return 'Notifications';
    return 'Dashboard';
  };

  const navLinks = [
    { href: "/admin", icon: Home, label: "Dashboard" },
    { href: "/admin/statistics", icon: LineChart, label: "Statistiques" },
    { href: "/admin/create-survey", icon: PlusCircle, label: "Créer un sondage" },
    { href: "/admin/users", icon: Users, label: "Utilisateurs" },
    { href: "/admin/history", icon: ScrollText, label: "Historique" },
    { href: "/admin/notifications", icon: Bell, label: "Notifications" },
  ];

  const NavContent = () => (
     <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      {navLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${
            pathname === link.href
              ? "bg-muted text-primary"
              : "text-muted-foreground"
          }`}
        >
          <link.icon className="h-4 w-4" />
          {link.label}
        </Link>
      ))}
    </nav>
  );

  if (loading || !user) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }


  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Package2 className="h-6 w-6 text-primary" />
              <span className="font-headline text-primary text-2xl">OniFlect</span>
            </Link>
          </div>
          <div className="flex-1">
            <NavContent />
          </div>
          <div className="mt-auto p-4">
              <Card>
                  <CardHeader className="p-2 pt-4 flex flex-row items-center gap-4">
                     <Avatar className="h-10 w-10 border">
                        <AvatarFallback>{user?.name?.charAt(0).toUpperCase() ?? 'A'}</AvatarFallback>
                     </Avatar>
                     <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{user?.name ?? "Admin"}</p>
                        <p className="text-xs text-muted-foreground">Administrateur</p>
                     </div>
                  </CardHeader>
                  <CardContent className="p-2">
                     <Button size="sm" variant="outline" className="w-full" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Déconnexion
                    </Button>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Ouvrir/fermer le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
               <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6 -mx-6">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                  <Package2 className="h-6 w-6 text-primary" />
                  <span className="font-headline text-primary text-2xl">OniFlect</span>
                </Link>
              </div>
              <NavContent />
              <div className="mt-auto">
                 <Card>
                  <CardHeader className="p-2 pt-4 flex flex-row items-center gap-4">
                     <Avatar className="h-10 w-10 border">
                        <AvatarFallback>{user?.name?.charAt(0).toUpperCase() ?? 'A'}</AvatarFallback>
                     </Avatar>
                     <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{user?.name ?? "Admin"}</p>
                        <p className="text-xs text-muted-foreground">Administrateur</p>
                     </div>
                  </CardHeader>
                  <CardContent className="p-2">
                     <Button size="sm" variant="outline" className="w-full" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Déconnexion
                    </Button>
                  </CardContent>
              </Card>
              </div>
            </SheetContent>
          </Sheet>
            <div className="w-full flex-1">
                <h1 className="text-lg font-semibold">{getPageTitle()}</h1>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full">
                   <Avatar className="h-9 w-9">
                      <AvatarFallback>{user?.name?.charAt(0).toUpperCase() ?? 'A'}</AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Menu utilisateur</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Paramètres</DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>Déconnexion</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-white">
          {children}
        </main>
      </div>
    </div>
  );
}

    