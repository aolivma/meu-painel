# Textos da listagem — Chrome Web Store (pt-BR)

Textos prontos para colar no Developer Dashboard. Não use Markdown na loja: o conteúdo abaixo
já está em texto simples.

## Nome do item

```text
Meu Painel
```

## Descrição curta (campo `description` do manifest — máx. 132 caracteres)

A Chrome Web Store **não tem um campo separado de descrição curta** no dashboard: o texto exibido
sob o nome do item vem do `description` do `manifest.json`. O valor atual do pacote (106 caracteres) é:

```text
Transforme a nova aba do Chrome em um painel de links favoritos em cards, com categorias e personalização.
```

Qualquer mudança nesse texto precisa entrar no `manifest.json` e o pacote precisa ser reenviado com uma
**versão maior**.

## Categoria e idioma

- **Categoria:** Produtividade
- **Idioma:** Português (Brasil)

## Descrição detalhada

```text
Meu Painel transforma a nova aba do Google Chrome em um painel limpo e personalizável com todos os seus links favoritos.

Em vez de uma página em branco, você abre uma nova aba e encontra seus sites organizados em cards, com ícone, título e endereço. Adicione a página atual em um clique e mantenha tudo à mão.

PRINCIPAIS RECURSOS

• Nova aba personalizada: substitui a página inicial padrão do Chrome.
• Adição rápida: salve o site atual pelo popup da extensão ou pelo menu de contexto (clique direito).
• Cards organizados: favicon, título e endereço do site, com tamanho ajustável.
• Categorias: crie categorias e filtre seus links com um clique.
• Personalização: escolha a cor de fundo, a cor dos cards e o que aparece em cada card (ícone, título e URL).
• Ícones do seu jeito: use o favicon automático, uma imagem própria ou uma URL de imagem.
• Arraste e solte: reordene os cards na ordem que fizer sentido para você.
• Backup em JSON: exporte e importe seus links e configurações quando quiser.
• Sincronização do Chrome: com a sincronização ativa, seus links acompanham sua conta do Google.
• Arquivos locais: salve links para arquivos HTML do seu computador (file://) e abra-os em uma nova aba (requer ativar "Permitir acesso a URLs de arquivo" nas configurações da extensão).

COMO USAR

1. Instale a extensão e abra uma nova aba.
2. Clique em "Adicionar link" ou no ícone da extensão para salvar o site atual.
3. Escolha categoria, ícone e cor. Pronto: seu painel está montado.

PRIVACIDADE E DADOS

Para adicionar um site, o Meu Painel lê o título e o endereço da aba em que você clicou — somente quando você manda salvar, nunca as outras abas nem seu histórico. Ao abrir a nova aba, ele pode baixar o HTML de um site salvo para descobrir o ícone declarado por ele. Seus links e ajustes ficam no armazenamento do Chrome e, se você usa a sincronização, na sua conta do Google. O desenvolvedor não tem servidores, não recebe seus dados e não os vende. Não há anúncios, analytics ou rastreamento.

Política de privacidade completa: https://aolivma.github.io/meu-painel/privacy.html

Código aberto (licença Apache 2.0): https://github.com/aolivma/meu-painel
```
