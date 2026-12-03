export default function Moldura({ titulo, descricao, children }) {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      <header className="mb-8 border-b border-rule pb-7">
        <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">{titulo}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{descricao}</p>
      </header>
      {children}
    </main>
  )
}
