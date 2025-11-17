import '../styles/globals.css'
import NavBar from '../components/NavBar'

export const metadata = {
  title: 'Online Recipe Book',
  description: 'A simple recipe book using Next.js App Router'
}

export default function RootLayout({children}){
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main className="container">{children}</main>
      </body>
    </html>
  )
}
