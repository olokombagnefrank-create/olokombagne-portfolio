import type { Metadata } from 'next';
import './globals.css';
const title='Emmanuel Frank Olokombagne — Réseaux, systèmes & management de centre';
const description='Technicien réseaux et systèmes, responsable du centre KTC-Center Bertoua. Réseaux, vidéosurveillance, maintenance, formation et création de sites web.';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title, description,
  keywords: ['Emmanuel Frank Olokombagne','Technicien réseaux','Vidéosurveillance IP','Maintenance informatique','Starlink','Formation IT','Cameroun'],
  openGraph: { title, description, type: 'website', locale: 'fr_FR', images: [{ url: '/images/portrait-executive.jpg', width: 1086, height: 1448 }] },
  twitter: { card: 'summary_large_image', title, description }
};
const person={'@context':'https://schema.org','@type':'Person',name:'Emmanuel Frank Olokombagne',jobTitle:'Responsable de centre, technicien réseaux et systèmes',worksFor:{'@type':'Organization',name:'KTC-Center'},address:{'@type':'PostalAddress',addressLocality:'Yaoundé',addressCountry:'CM'}};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person)}}/></body></html>;
}
