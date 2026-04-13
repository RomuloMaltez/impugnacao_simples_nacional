# Impugnação de Indeferimento do Simples Nacional (Porto Velho/RO)

Este é um sistema desenvolvido em [Next.js](https://nextjs.org/) para a geração automatizada do PDF de **Impugnação de Indeferimento do Simples Nacional**, voltado especificamente para a demanda da **Prefeitura Municipal de Porto Velho - Secretaria Municipal de Economia (SEMEC)**.

## 🚀 Sobre o Projeto

O objetivo desta aplicação web é simplificar o preenchimento e a formatação do Requerimento Específico de Impugnação. Através de um formulário interativo, os contribuintes ou seus representantes podem preencher os dados necessários, e o sistema gerará automaticamente um documento em PDF estruturado e pronto para impressão ou assinatura digital.

### 📋 Principais Funcionalidades

- **Formulário Completo**: Campos divididos de forma intuitiva para:
  - Dados do Optante (Nome Empresarial, CNPJ, Endereço, etc.)
  - Dados do Termo de Indeferimento
  - Fundamentação (Fatos e Direito)
  - Dados do Representante Legal
- **Geração Automática de PDF no Cliente**: Integração com a biblioteca `pdfmake` para gerar o documento inteiramente no navegador do usuário, garantindo rapidez e privacidade dos dados.
- **Validação de Dados Avançada**: Validação em tempo real dos campos utilizando `zod`, com rolagem automática (auto-scroll) orientando o usuário diretamente aos campos não preenchidos.

## 🛠️ Tecnologias Utilizadas

- **[Next.js (App Router)](https://nextjs.org/)**: Framework React com renderização moderna e sistema flexível de rotas.
- **[React](https://react.dev/)**: Biblioteca para interfaces conversacionais e componentes UI.
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework de CSS utilitário para responsividade e design.
- **[pdfmake](http://pdfmake.org/)**: Biblioteca para criação de PDFs com alto nível de customização via código.
- **[Zod](https://zod.dev/)**: Módulo para declaração de esquemas tipados e validação.
- **TypeScript**: Superset de JS que adiciona tipagem estática e proporciona maior segurança e manutenibilidade.

## ⚙️ Como Executar o Projeto Localmente

1. Clone o repositório ou faça o download dos arquivos em sua máquina.
2. Acesse a pasta do projeto pelo terminal.
3. Instale as dependências executando:

```bash
npm install
# ou
yarn install
# ou
pnpm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

5. Abra [http://localhost:3000](http://localhost:3000) no seu navegador para utilizar a aplicação.

## 🗂️ Documentação Exigida pela SEMEC

Para acompanhar a impugnação, em regra é necessário juntar a seguinte documentação ao processo gerado:
- Requerimento Específico de Impugnação (o formulário PDF gerado pelo sistema)
- Cópia do Contrato Social da empresa
- Cópia do CNPJ
- Certidão Negativa Municipal atualizada
- Procuração com cópia do RG e CPF do procurador (caso a assinatura não seja dos sócios)
- Cópia do RG e CPF dos sócios
- Alvará Atual
- Comprovante de pagamento da Taxa de Abertura de Processo
