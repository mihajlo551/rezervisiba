import { Inter } from "next/font/google";
import "./globals.css";

import { ClerkProvider } from "@clerk/nextjs";
import { NavBar } from "@/components/layout/NavBar";

import { ThemeProvider } from "@/components/Theme-provider"
import Container from "@/components/Container";
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Rezervisi.BA",
  description: "Rezervisi sobu po svom izboru",
  icons:{icon: '/logo.png'}
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        
        <body className={inter.className}>
          <ThemeProvider  
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange>
            <Toaster/>
            <main className='flex flex-col min-h-screen bg-secondary'>
              <NavBar/>
              <section className='flex-grow'>
              <Container>
                {children}
              </Container>
              </section>
            </main>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
