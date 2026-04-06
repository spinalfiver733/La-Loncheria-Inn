export function Header({ date }) {
  return (
    <header className="bg-lonchera-yellow text-black px-4 py-5 sticky top-0 z-10 shadow-lg">
      <h1 className="text-3xl font-black tracking-tight">🍱 La Lonchera Inn</h1>
      <p className="text-sm font-medium mt-1 capitalize">{date}</p>
    </header>
  )
}