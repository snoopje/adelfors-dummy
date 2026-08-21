import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { LanguageProvider } from "@/i18n/LanguageContext";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ädelfors Stugor" },
      { name: "description", content: "Ferienhäuser direkt an Fluss, Wasserfall, Seen und Wäldern in Småland, Schweden." },
      { property: "og:type", content: "website" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Ädelfors Stugor",
          image: "https://adelfors.com/og-image.jpg",
          url: "https://adelfors.com",
          telephone: "+46722349959",
          email: "booking@adelfors.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Malmvägen 1",
            postalCode: "574 54",
            addressLocality: "Holsbybrunn",
            addressCountry: "SE",
          },
          parentOrganization: {
            "@type": "Organization",
            name: "Ädelfors Consult AB",
          },
          makesOffer: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Accommodation",
                name: "Husarstuga",
                description:
                  "Renoviertes Soldatenhaus für bis zu 4(+1) Personen am Waldrand, 100 m von der Emån.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Accommodation",
                name: "Skogstuga",
                description:
                  "Gemütliches Ferienhaus für bis zu 4 Personen mit Kaminofen und großer Terrasse.",
              },
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <LanguageProvider>
      <Outlet />
    </LanguageProvider>
  );
}
