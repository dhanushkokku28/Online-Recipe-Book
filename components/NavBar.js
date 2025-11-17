import Link from 'next/link'

export default function NavBar(){
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <div style={{flex:1}}>
          <Link href="/" className="brand">RecipeBook</Link>
        </div>
        <div style={{display:'flex',gap:12}}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/recipes">Recipes</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
