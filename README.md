# Landing Page: Creche São Jerônimo (AAE Jardim Santo André)

Projeto de extensão universitária do curso de Análise e Desenvolvimento de Sistemas da UNINTER. A proposta é uma landing page responsiva em página única (SPA) para reunir as informações públicas da Creche São Jerônimo Emiliani e facilitar o acesso aos canais oficiais da instituição.

## Setor de aplicação

- **Instituição:** Creche São Jerônimo Emiliani (Associação Assistencial e Educacional Jardim Santo André)
- **Localidade:** Jardim Santo André, Santo André/SP
- **Site oficial:** https://aaejardimsantoandre.wixsite.com/crechesaojeronimo
- **Facebook:** https://www.facebook.com/creche.saojeronimo

## Motivação técnica

Hoje a creche utiliza um site gratuito no Wix (`wixsite.com`), que fica um pouco pesado e menos prático de navegar no celular. Esta landing page organiza a história da instituição, as ações realizadas, as formas de apoio e os contatos em uma página leve, responsiva e acessível, direcionando qualquer doação ou contato diretamente para os canais oficiais da creche.

## ODS relacionadas

- **ODS 01 (Erradicação da pobreza):** dá visibilidade a uma entidade filantrópica que apoia famílias em vulnerabilidade social com cuidado infantil e alimentação diária.
- **ODS 10 (Redução das desigualdades):** destaca o acesso à educação infantil na primeira infância (0 a 3 anos e 11 meses) no Jardim Santo André.
- **ODS 17 (Parcerias e meios de implementação):** aplica o desenvolvimento web aprendido no curso para criar uma ferramenta simples de divulgação comunitária.

## Tecnologias utilizadas

- React 18
- Vite
- JavaScript (JSX)
- Tailwind CSS
- lucide-react e react-icons

## Como rodar o projeto localmente

Com o Node.js instalado, rode:

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

## Onde editar os dados e integrar o formulário

Os textos da página, imagens, contatos e a constante `GOOGLE_SHEETS_URL` (para registrar as mensagens do formulário em uma planilha via Google Apps Script) ficam centralizados em:

- `src/data/dados.js`

Se algum campo de contato em `dados.contato` ficar vazio (`""`), ele não aparece na interface.
