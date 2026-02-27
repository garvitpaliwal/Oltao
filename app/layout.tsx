import './globals.css'

export const metadata = {
  title: 'OLTAO - Premium Ceiling Fans',
  description: 'Luxury ceiling fans and lighting',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
