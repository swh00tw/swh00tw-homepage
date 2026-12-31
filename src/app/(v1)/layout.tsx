import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import "./globals.css";

const familjen = Familjen_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Frank Hsu",
  description: "Full-stack developer from Taiwan, based in New York.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${familjen.className} bg-page text-lg leading-relaxed text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
