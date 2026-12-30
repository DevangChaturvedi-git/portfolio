import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/host-grotesk'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-600.css'
import '@fontsource/permanent-marker/latin-400.css'
import './globals.css'
import Shell from '@/components/Shell'
export const metadata: Metadata = {
  metadataBase: new URL('https://devang-chaturvedi.vercel.app'),
  title: { default: 'Devang Chaturvedi. Private AI, security, infrastructure', template: '%s. Devang Chaturvedi' },
  description: 'I build systems that keep running and keep their secrets: VaultOS, an operating system for a private LLM, my own cloud, and an AI control plane.',
  openGraph: { images: ['/img/og.png'] }, icons: '/icon.svg',
}
export const viewport: Viewport = { themeColor: '#101512' }
const first = `(function(){var h=document.documentElement;h.classList.add('js');try{if(location.pathname==='/'&&!sessionStorage.getItem('seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('first')}catch(e){}})()`
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: first }} /></head><body><Shell>{children}</Shell></body></html>
}
