import type { Metadata } from "next";
import "./globals.css";
import { ToastContainer } from "@/components/Toast";

export const metadata: Metadata = {
  title: "SQL Mastery — Premium Interview Prep Platform",
  description:
    "Master SQL for FAANG interviews. Structured roadmap, 150+ curated problems, window functions guide, cheatsheets, and company-tagged questions from Google, Amazon, Meta & more.",
  keywords: "SQL, interview prep, LeetCode, DataLemur, window functions, FAANG, SQL roadmap",
  authors: [{ name: "SQL Mastery" }],
  openGraph: {
    title: "SQL Mastery — Premium Interview Prep",
    description: "FAANG-level SQL interview preparation platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased" style={{ background: "#0a0f1e" }}>
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
