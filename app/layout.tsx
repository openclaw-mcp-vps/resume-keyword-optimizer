import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume Keyword Optimizer – ATS Score & Keyword Analysis",
  description: "Analyze your resume against job descriptions, find missing keywords, and boost your ATS compatibility score. Land more interviews."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="da3bf11c-265f-42f9-be15-12e40fcbab4e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
