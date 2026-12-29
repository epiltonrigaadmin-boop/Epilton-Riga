import type { Metadata } from "next";
import { KeepSection } from "@/components/KeepSection";
import { onest } from "@/lib/fonts";
import { baseMetadata } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="lv">
      <body className={onest.variable}>
        {children}
        <KeepSection />
      </body>
    </html>
  );
}
