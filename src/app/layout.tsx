import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Usamos Inter em vez de Geist
import "./globals.scss";

// Inicializa a fonte Inter
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Quiz Show",
  description: "Jogo de perguntas e respostas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      {/* Aplicamos a classe da fonte no body */}
      <body className={inter.className}>{children}</body>
    </html>
  );
}
