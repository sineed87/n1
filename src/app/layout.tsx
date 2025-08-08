import './globals.css';
import { ReactNode } from 'react';
import ClientNav from './components/ClientNav';


export const metadata = {
  title: 'Trifecta Agency',
  description: 'Agency website with sidebar navigation',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body >
        <ClientNav/>
        <main className="ml-[28%]">
          {children}
        </main>
      </body>
    </html>
  )
}
