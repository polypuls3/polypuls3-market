import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Polypulse Market',
  description: 'Prediction market for verified reviewers and testers',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
