import { useCallback, useEffect, useRef, useState } from 'react'
import Moldura from './components/Moldura'
import Resultado from './components/Resultado'
import { consultarCep } from './services/cep'

const inicial = { etapa: 'inicial' }
const exemplo = '01001000'

export default function App() {
  const [cep, setCep] = useState('01001-000')
  const [estado, setEstado] = useState(inicial)
  const atual = useRef(null)
  const campo = useRef(null)
  const buscar = useCallback(async (numero) => {
    atual.current?.abort()
    const controle = new AbortController()
    atual.current = controle
    setEstado({ etapa: 'carregando' })
    try {
      const endereco = await consultarCep(numero, controle.signal)
      if (!controle.signal.aborted) setEstado(endereco ? { etapa: 'sucesso', endereco } : { etapa: 'vazio' })
    } catch (erro) {
      if (!controle.signal.aborted) setEstado({ etapa: 'erro', mensagem: erro instanceof TypeError ? 'Verifique a conexão e tente novamente.' : erro.message })
    }
  }, [])
  useEffect(() => {
    buscar(exemplo)
    return () => atual.current?.abort()
  }, [buscar])
  function enviar(evento) {
    evento.preventDefault()
    const valor = cep.trim()
    if (!/^\d{5}-?\d{3}$/.test(valor)) {
      atual.current?.abort()
      setEstado({ etapa: 'invalido' })
      campo.current.focus()
      return
    }
    buscar(valor.replace('-', ''))
  }
  function limpar() {
    atual.current?.abort()
    setCep('')
    setEstado(inicial)
    campo.current.focus()
  }
  return (
    <Moldura titulo="Consulta de CEP" descricao="Encontre logradouro, bairro e município a partir de um CEP brasileiro.">
      <form
        onSubmit={enviar}
        noValidate
        className="mb-5 max-w-2xl rounded-lg border border-rule bg-surface p-5"
      >
        <label htmlFor="cep" className="text-sm font-semibold">CEP</label>
        <div className="mt-2 flex flex-wrap gap-2">
          <input
            id="cep"
            ref={campo}
            value={cep}
            onChange={(e) => setCep(e.target.value)}
            autoComplete="postal-code"
            inputMode="numeric"
            placeholder="00000-000"
            aria-invalid={estado.etapa === 'invalido'}
            aria-describedby={estado.etapa === 'invalido' ? 'erro-cep' : undefined}
            className={`min-w-0 flex-1 rounded border bg-surface px-3 py-2.5 ${estado.etapa === 'invalido' ? 'border-red-700' : 'border-rule'}`}
          />
          <button className="rounded bg-accent px-5 py-2.5 font-semibold text-white">Buscar</button>
          <button
            type="button"
            onClick={limpar}
            className="rounded border border-rule px-4 py-2"
          >Limpar</button>
        </div>
        {estado.etapa === 'invalido' && <p
          id="erro-cep"
          role="alert"
          className="mt-2 text-sm text-red-800"
        >Digite oito números, com ou sem hífen.</p>}
      </form>
      <section
        aria-live="polite"
        aria-busy={estado.etapa === 'carregando'}
        className="max-w-2xl"
      >
        {estado.etapa === 'inicial' && <p className="text-muted">Digite um CEP para iniciar a consulta.</p>}
        {estado.etapa === 'carregando' && <p className="rounded bg-soft p-4">Consultando o ViaCEP…</p>}
        {estado.etapa === 'erro' && <p role="alert" className="rounded bg-red-50 p-4 text-red-900">Falha na consulta. {estado.mensagem}</p>}
        {estado.etapa === 'vazio' && <div className="rounded bg-soft p-4">
          <h2 className="font-semibold">CEP não encontrado</h2>
          <p>Confira os oito dígitos ou use Limpar para começar outra busca.</p>
        </div>}
        {estado.etapa === 'sucesso' && <Resultado endereco={estado.endereco} />}
      </section>
    </Moldura>
  )
}
