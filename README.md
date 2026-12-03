# Consulta de CEP

**Entregável 6 · Semana 13 · Consumo de API pública**

Buscador de endereços brasileiros com ViaCEP. A página consulta um CEP de exemplo na abertura e aceita novas buscas pelo formulário.

## Tecnologias

React 19, JavaScript com JSX, Vite 8, Tailwind CSS 4 com PostCSS e ESLint 9.

## Como executar

Use Node.js 22.12 ou superior. Abra o terminal na pasta desta atividade, onde está o arquivo `package.json`.

```sh
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite. Para verificar o código, gerar a versão de produção e abri-la localmente, execute estes comandos na mesma pasta.

```sh
npm run lint
npm run build
npm run preview
```

## O que conferir no código

- `services/cep.js` usa `async/await`, confere `response.ok` e interpreta ausência indicada por `erro` no JSON ou HTTP 404.
- `App.jsx` dispara a carga inicial em `useEffect`. O envio do formulário chama a mesma função assíncrona no evento de `submit`.
- A interface diferencia início, entrada inválida, carregamento, endereço encontrado, CEP ausente e falha de rede ou servidor.
- `Resultado.jsx` exibe o endereço em um card Tailwind. `AbortController` cancela a consulta anterior ao buscar outro CEP, limpar ou desmontar.

## Roteiro de verificação

Use `01001-000` para consultar o exemplo da Praça da Sé. Busque `99999-999` para ver o estado vazio. Use Limpar para recomeçar. Digite `123` para testar a validação. Para simular falha, ative o modo offline nas ferramentas do navegador e faça uma consulta de oito dígitos.

Serviço público utilizado: [ViaCEP](https://viacep.com.br/).

## Reflexão

**Quando usar `useEffect` para chamadas de API? Como `try/catch` e `response.ok` se complementam?**

Uma consulta que deve acompanhar a presença de um componente, como a busca inicial do exemplo, cabe em um efeito. O cleanup cancela a requisição se a tela for desmontada. Quando o usuário pede uma busca ao enviar o formulário, o próprio evento informa o momento da consulta e pode chamar o serviço diretamente.

`fetch` rejeita a promessa em falhas como interrupção da rede, mas normalmente a resolve quando o servidor responde 404 ou 500. Verificar `response.ok` permite distinguir o status HTTP. O `try/catch` reúne falhas de transporte, leitura do JSON e erros lançados pelo serviço. No ViaCEP, um CEP inexistente também pode chegar com HTTP 200 e o campo `erro` no corpo.
