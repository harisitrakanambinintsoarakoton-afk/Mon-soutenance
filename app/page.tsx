
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, BarChart2, Edit } from "lucide-react";
import { CurrentYear } from "@/components/current-year";
import Image from "next/image";

const features = [
  {
    icon: Edit,
    title: "Création Facile",
    description:
      "Créez des sondages personnalisés en quelques clics grâce à une interface intuitive.",
  },
  {
    icon: CheckCircle,
    title: "Participation Simplifiée",
    description:
      "Les utilisateurs peuvent répondre aux sondages rapidement sur n'importe quel appareil.",
  },
  {
    icon: BarChart2,
    title: "Analyse des Résultats",
    description:
      "Visualisez et analysez les réponses en temps réel avec des graphiques clairs.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <header className="sticky top-0 z-50 w-full bg-white shadow-md">
        {/* Top bar */}
        <div className="bg-gradient-to-br from-primary to-purple-600 text-white px-4 lg:px-6 py-4">
            <div className="container mx-auto flex items-center justify-center">
                <span className="text-xl font-headline whitespace-nowrap">
                    Oniversity FJKM Ravelojaona Mahajanga
                </span>
            </div>
        </div>
        {/* Bottom bar */}
        <div className="px-4 lg:px-6">
            <div className="container mx-auto flex items-center justify-center h-20 relative">
                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                    <Image
                      src="https://www.ymcamada.org/wp-content/uploads/2025/04/482054088_1191968709601890_6469844071843505513_n-removebg-preview.png"
                      alt="Logo"
                      width={140}
                      height={140}
                      className="rounded-full bg-white p-1 border-4 border-white"
                    />
                </div>
            </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative w-full pt-20 pb-28 md:pt-32 md:pb-40 flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-purple-600"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="container relative px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <p className="font-headline text-white mb-4" style={{ fontSize: '26px' }}>
                « Dia hataon’I Jehovah ho lohany ianao, fa tsy ho rambony » Deo 28 : 13a
              </p>
              <h1 className="text-4xl font-headline font-bold tracking-tighter text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                Bienvenue sur OniFlect
              </h1>
              
              <p className="mt-4 text-lg md:text-xl text-purple-200">
                La plateforme dédiée à la collecte, l’analyse et la
                valorisation des opinions au service de l’éducation.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 font-bold bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-lg transition-transform transform hover:scale-105"
              >
                <Link href="/login">
                  Commencer <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-3">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                  Fonctionnalités Clés
                </div>
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl text-foreground">
                  Des outils puissants pour des aperçus précieux
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Tout ce dont vous avez besoin pour des sondages efficaces et
                  pertinents, de la création à l'analyse.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="grid gap-4 text-center p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="mx-auto flex items-center justify-center bg-primary/10 text-primary h-16 w-16 rounded-full">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold font-headline">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-4xl/tight text-secondary-foreground">
                Prêt à transformer les opinions en action ?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Rejoignez OniFlect aujourd'hui et commencez à créer des
                sondages qui font la différence.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <Button
                asChild
                size="lg"
                className="w-full font-bold shadow-lg transition-transform transform hover:scale-105"
              >
                <Link href="/login">
                  S'inscrire Gratuitement <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; <CurrentYear /> OniFlect. Tous droits réservés.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link
            href="/terms"
            className="text-xs hover:underline underline-offset-4"
            prefetch={false}
          >
            Conditions d'utilisation
          </Link>
          <Link
            href="/privacy"
            className="text-xs hover:underline underline-offset-4"
            prefetch={false}
          >
            Politique de confidentialité
          </Link>
        </nav>
      </footer>
    </div>
  );
}
