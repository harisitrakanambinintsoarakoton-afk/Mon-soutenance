import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="bg-background min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center justify-between border-b">
        <Link
          href="/"
          className="flex items-center justify-center"
          prefetch={false}
        >
          <span className="text-2xl font-bold font-headline text-primary">
            Oniversity FJKM Ravelojaona Mahajanga
          </span>
        </Link>
        <Link
          href="/"
          className="text-sm font-medium hover:underline underline-offset-4 text-foreground"
        >
          Retour à l'accueil
        </Link>
      </header>
      <main className="py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <article className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-3xl sm:text-4xl font-headline font-bold">
              Politique de confidentialité
            </h1>
            <p className="text-muted-foreground">
              Dernière mise à jour : 23 Juillet 2024
            </p>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                Votre vie privée est importante pour nous. La politique
                d'OniFlect est de respecter votre vie privée concernant toute
                information que nous pourrions collecter auprès de vous sur
                notre site web.
              </p>
              <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">
                1. Informations que nous collectons
              </h2>
              <p>
                Nous ne demandons des informations personnelles que lorsque
                nous en avons réellement besoin pour vous fournir un service.
                Nous les collectons par des moyens justes et légaux, avec votre
                connaissance et votre consentement. Nous vous informons
                également de la raison pour laquelle nous les collectons et de
                la manière dont elles seront utilisées.
              </p>
              <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">
                2. Comment nous utilisons vos informations
              </h2>
              <p>
                Nous utilisons les informations que nous collectons de diverses
                manières, notamment pour :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Fournir, exploiter et maintenir notre site web</li>
                <li>Améliorer, personnaliser et développer notre site web</li>
                <li>Comprendre et analyser comment vous utilisez notre site web</li>
                <li>Développer de nouveaux produits, services, fonctionnalités et
                fonctionnalités</li>
              </ul>
              <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">
                3. Sécurité
              </h2>
              <p>
                La sécurité de vos données est importante pour nous mais
                rappelez-vous qu'aucune méthode de transmission sur Internet ou
                méthode de stockage électronique n'est 100% sécurisée. Bien que
                nous nous efforcions d'utiliser des moyens commercialement
                acceptables pour protéger vos informations personnelles, nous ne
                pouvons garantir leur sécurité absolue.
              </p>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
