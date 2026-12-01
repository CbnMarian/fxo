import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata = {
  title: "FXO — jurnal & analiză",
  description: "Panou intern de analiză și jurnal. Paper trading, bani virtuali, scop educativ.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
