import './globals.css';

export const metadata = {
  title: 'CV Builder - Créez votre CV professionnel',
  description: 'Éditeur de CV personnalisable avec export PDF et Word',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}