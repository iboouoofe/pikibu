import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pikibu Premium',
}

export default function PremiumLayout({ children }: { children: React.ReactNode }) {
  return children
}
