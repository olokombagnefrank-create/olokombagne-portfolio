import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Emmanuel Frank Olokombagne — Réseaux, systèmes & projets digitaux',
  description: 'Portfolio professionnel d’Emmanuel Frank Olokombagne : infrastructures IT, management opérationnel, formation et création web.',
  keywords: ['Emmanuel Frank Olokombagne','Technicien réseaux','Systèmes','Next.js','Formation IT','Yaoundé']
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
