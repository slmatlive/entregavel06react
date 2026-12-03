export default function Resultado({ endereco }) {
  const linhas = [
    ['CEP', endereco.cep], ['Logradouro', endereco.logradouro || 'Não informado'],
    ['Bairro', endereco.bairro || 'Não informado'], ['Município', endereco.localidade],
    ['UF', endereco.uf], ['Código IBGE', endereco.ibge || 'Não informado'],
  ]
  return (
    <article aria-label="Endereço encontrado" className="rounded-lg border border-rule bg-surface p-6">
      <h2 className="font-serif text-3xl">{endereco.localidade} · {endereco.uf}</h2>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">{linhas.map(([campo, valor]) => (
        <div key={campo} className="border-t border-rule pt-2">
          <dt className="text-sm text-muted">{campo}</dt>
          <dd className="font-semibold">{valor}</dd>
        </div>
))}</dl>
    </article>
  )
}
