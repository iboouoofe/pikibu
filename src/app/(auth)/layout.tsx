import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Pikibu',
    default: 'Giriş Yap | Pikibu',
  },
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="auth-layout">
      {children}
    </div>
  )
}
