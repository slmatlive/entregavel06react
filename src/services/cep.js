export async function consultarCep(cep, signal) {
  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`, { signal })
  if (resposta.status === 404) return null
  if (!resposta.ok) throw new Error(`O serviço respondeu com o código ${resposta.status}.`)
  const endereco = await resposta.json()
  if (endereco.erro === true || endereco.erro === 'true') return null
  if (!endereco.cep || !endereco.localidade || !endereco.uf) throw new Error('O serviço retornou um endereço incompleto.')
  return endereco
}
