import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rentow - Access now. Decide later.',
  description: 'Premium monthly access to top products with buy-later flexibility.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="main-shell">{children}</main>
      </body>
    </html>
  );
}
