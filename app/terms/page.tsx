import Link from "next/link";

export default function TermsOfService() {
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
              Conditions d'utilisation
            </h1>
            <p className="text-muted-foreground">
              Dernière mise à jour : 23 Juillet 2024
            </p>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                Bienvenue sur OniFlect. En accédant ou en utilisant notre site
                web, vous acceptez d'être lié par les présentes conditions
                d'utilisation. Veuillez les lire attentivement.
              </p>
              <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">
                1. Utilisation de nos services
              </h2>
              <p>
                Vous devez suivre toutes les politiques mises à votre
                disposition dans les Services. N'utilisez pas nos Services de
                manière abusive. Par exemple, n'interférez pas avec nos
                Services et ne tentez pas d'y accéder en utilisant une méthode
                autre que l'interface et les instructions que nous vous
                fournissons.
              </p>
              <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">
                2. Votre compte OniFlect
              </h2>
              <p>
                Vous pourriez avoir besoin d'un compte OniFlect pour utiliser
                certains de nos Services. Vous pouvez créer votre propre compte
                OniFlect, ou un compte OniFlect peut vous être attribué par un
                administrateur. Si vous utilisez un compte OniFlect qui vous a
                été attribué par un administrateur, des conditions différentes
                ou supplémentaires peuvent s'appliquer.
              </p>
              <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">
                3. Contenu et conduite
              </h2>
              <p>
                Nos Services vous permettent de télécharger, de soumettre, de
                stocker, d'envoyer et de recevoir du contenu. Vous conservez la
                propriété de tous les droits de propriété intellectuelle que
                vous détenez sur ce contenu. En bref, ce qui vous appartient
                reste à vous.
              </p>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
