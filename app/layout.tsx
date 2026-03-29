import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "Product Catalog Filter Engine",
    description:
        "A Next.js demo showcasing faceted catalog filtering, URL-synced state, and resilient product UI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body
                className={`${inter.variable} ${inter.className} min-h-screen bg-background text-foreground antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
