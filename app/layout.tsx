import type { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Fasten Integration',
  description: 'Fasten Stitch integration with Next.js',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.fastenhealth.com/connect/v5/fasten-stitch-element.css"
          rel="stylesheet"
        />
      </head>

      <body>
        {children}

        <Script
          src="https://cdn.fastenhealth.com/connect/v5/fasten-stitch-element.js"
          type="module"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
