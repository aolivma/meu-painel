# Meu Painel

Extensão para Google Chrome (Manifest V3) que substitui a página de nova aba por um painel de links favoritos exibidos em cards.

## Funcionalidades

- Página de nova aba personalizada com seus links em cards
- Adição rápida do site atual pelo popup da extensão ou pelo menu de contexto
- Links para arquivos do computador (`file://`), abertos em uma nova aba
- Categorias com filtros rápidos
- Ícones automáticos (favicon) ou personalizados por URL/arquivo
- Cores de fundo e dos cards configuráveis, com tamanho dos cards ajustável
- Opções de exibição: ícone, título e endereço do site
- Exportação e importação de backup em JSON
- Dados armazenados apenas localmente no navegador (`chrome.storage` / `localStorage`)

## Instalação (modo desenvolvedor)

1. Baixe ou clone este repositório:
   ```bash
   git clone https://github.com/aolivma/meu-painel.git
   ```
2. Abra `chrome://extensions` no Google Chrome.
3. Ative o **Modo do desenvolvedor** (canto superior direito).
4. Clique em **Carregar sem compactação** e selecione a pasta do projeto.
5. Abra uma nova aba.

## Links de arquivos locais

O painel também aceita arquivos do seu computador, como um relatório `.html` salvo na pasta Downloads.

1. Abra `chrome://extensions`, clique em **Detalhes** na extensão **Meu Painel** e ative
   **Permitir acesso a URLs de arquivo**. O Chrome só permite que extensões abram arquivos locais com
   essa opção ligada.
2. No painel, clique no card **Adicionar link** e cole o endereço do arquivo
   (`file:///Users/voce/arquivo.html`) ou apenas o caminho (`/Users/voce/arquivo.html`). No Finder,
   segure **Option** e escolha **Copiar como nome do caminho** para obter o caminho completo.
3. O título do card é preenchido com o nome do arquivo; ajuste se quiser.

Esses links são salvos como qualquer outro e entram no backup em JSON. Como o caminho é específico da
sua máquina, o card pode não funcionar em outro computador que receba a sincronização — e, se o arquivo
for movido ou renomeado, basta editar o link com o novo caminho.

## Estrutura

| Arquivo | Descrição |
| --- | --- |
| `manifest.json` | Configuração da extensão (Manifest V3) |
| `newtab.html` / `newtab.js` / `style.css` | Página de nova aba (painel de links) |
| `popup.html` / `popup.js` / `popup.css` | Popup para adicionar o site atual |
| `background.js` | Service worker e menu de contexto |
| `store.js` | Camada de armazenamento local |
| `docs/privacy.html` | Política de privacidade (publicada no GitHub Pages) |
| `docs/index.html` | Página inicial do site publicado |
| `docs/icon128.png` | Ícone usado na página publicada |
| `docs/assets/screenshots/` | Capturas reais da extensão usadas na página inicial |
| `store-assets/screenshots/` | Imagens 1280×800 prontas para a Chrome Web Store |
| `store-assets/promo/` | Tile 440×280 e marquee 1400×560 da loja |
| `icons/` | Ícones da extensão |

## Privacidade

A extensão não envia dados ao desenvolvedor. Títulos, URLs e preferências ficam armazenados apenas no seu navegador. Veja [docs/privacy.html](docs/privacy.html) ou a versão publicada em <https://aolivma.github.io/meu-painel/privacy.html>.

## Licença

Distribuído sob a licença Apache 2.0. Veja [LICENSE](LICENSE).
