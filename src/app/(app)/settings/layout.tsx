import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Pikibu',
    default: 'Ayarlar | Pikibu',
  },
}

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return children
}
