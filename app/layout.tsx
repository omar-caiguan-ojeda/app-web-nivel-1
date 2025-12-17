import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Chatbot IA Básico | Automatiza tu Soporte 24/7',
  description: 'Implementa un chatbot IA inteligente en tu negocio. Respuestas automáticas, FAQ inteligente, integración rápida. Desde $3,000. Listo en 2-3 semanas.',
  keywords: [
    'chatbot IA',
    'soporte automatizado',
    'inteligencia artificial',
    'FAQ automático',
    'chatbot para empresas',
    'atención al cliente IA',
    'automatización',
    'GPT-4',
    'RAG',
  ],
  authors: [{ name: 'Gem IT Solutions' }],
  creator: 'Gem IT Solutions',
  publisher: 'Gem IT Solutions',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://chatbot-basico.gemit.com',
    title: 'Chatbot IA Básico | Automatiza tu Soporte 24/7',
    description: 'Implementa un chatbot IA inteligente en tu negocio. Respuestas automáticas, FAQ inteligente, integración rápida.',
    siteName: 'Chatbot IA Básico',
    images: [{
      url: '/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Chatbot IA Básico',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chatbot IA Básico | Automatiza tu Soporte 24/7',
    description: 'Implementa un chatbot IA inteligente en tu negocio.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster 
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
