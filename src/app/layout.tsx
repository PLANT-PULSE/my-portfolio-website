import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afful Prince | Backend-Focused Software Engineer",
  description: "Backend-focused Software Engineer with experience designing and developing scalable web systems using Python, Django, Flask, and PostgreSQL.",
  keywords: [
    "Backend Developer",
    "Software Engineer",
    "Python",
    "Django",
    "Flask",
    "PostgreSQL",
    "REST APIs",
    "Full Stack Developer",
    "Ghana",
  ],
  authors: [{ name: "Afful Prince" }],
  openGraph: {
    title: "Afful Prince | Backend-Focused Software Engineer",
    description: "Backend-focused Software Engineer with experience designing and developing scalable web systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Afful Prince | Backend-Focused Software Engineer",
    description: "Backend-focused Software Engineer with experience designing and developing scalable web systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('portfolio-theme');
                  if (theme === 'light') {
                    document.documentElement.classList.add('light');
                  } else if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
