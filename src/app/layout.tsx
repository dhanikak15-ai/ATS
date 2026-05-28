import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ATS & Resume Auditor | Professional Hiring Solution',
  description:
    'Enterprise-grade Applicant Tracking System with AI-powered resume optimization for students and recruiters',
  authors: [{ name: 'Your Company' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
