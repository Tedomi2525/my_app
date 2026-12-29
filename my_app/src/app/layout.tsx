import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Manage Employee",
  description: "Manage employees in the system.",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({
  children, 
}: Readonly<RootLayoutProps>) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}