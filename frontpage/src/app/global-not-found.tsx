import type { Metadata } from "next";
import Link from "next/link";
import Mascot from "@/components/ui/Mascot";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | AnimeCaos",
  robots: { index: false },
};

// Serves unknown URLs in either language, outside the localized layouts, so it speaks both.
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR">
      <body>
        <div className="grid-bg" aria-hidden="true" />
        <main className="not-found">
          <Mascot name="terrified" size={280} />
          <p className="not-found-code">404</p>
          <h1 className="heading-md">Essa página se perdeu no caos.</h1>
          <p>O endereço não existe ou mudou de lugar.</p>
          <div className="not-found-actions">
            <Link href="/" className="btn btn-primary">Voltar para o início</Link>
            <Link href="/en" className="btn btn-ghost" lang="en" hrefLang="en">Back to home</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
