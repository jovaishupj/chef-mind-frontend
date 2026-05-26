import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Chef Mind",
  description: "AI-powered cooking assistant",
};

export default function RootLayout({ children }) {
  return (
     <ClerkProvider>
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Header></Header>
        <main className="min-h-screen">
          {children}
        </main>

        <footer className="py-8 px-4 border-t">
          <div className="max-w-6xl mx-auto flex justify-center items-center">
            <p className="text-stone-500 text-sm">
            Powered by intelligence, made for your health
            </p>
          </div>
        </footer>
      </body>
    </html>
    </ClerkProvider>
  );
}