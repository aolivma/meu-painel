const form = document.getElementById("form");
const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const categoryInput = document.getElementById("category");
const categoryOptions = document.getElementById("category-options");
const statusEl = document.getElementById("status");
const submitBtn = document.getElementById("submit");
const fileAccessBtn = document.getElementById("file-access");

function setStatus(message, kind) {
  statusEl.textContent = message;
  statusEl.className = kind ? `status ${kind}` : "status";
}

fileAccessBtn.addEventListener("click", () => {
  if (typeof chrome !== "undefined" && chrome.tabs && chrome.tabs.create) {
    chrome.tabs.create({ url: `chrome://extensions/?id=${chrome.runtime.id}` });
    window.close();
  }
});

async function init() {
  const links = await Store.init();

  categoryOptions.replaceChildren();
  for (const name of categoriesOf(links)) {
    const option = document.createElement("option");
    option.value = name;
    categoryOptions.append(option);
  }

  if (typeof chrome !== "undefined" && chrome.tabs && chrome.tabs.query) {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = (tab && tab.url) || "";
    if (/^(https?|file):/i.test(url)) {
      titleInput.value = (tab && tab.title) || url;
      urlInput.value = url;
    } else if (!(await Store.isFileSchemeAllowed())) {
      setStatus(
        "Não foi possível ler esta página. Para páginas locais (file://), ative “Permitir acesso a URLs de arquivo” ou cole o caminho abaixo.",
        "warn"
      );
      fileAccessBtn.hidden = false;
    } else {
      setStatus("Não é possível salvar esta página.", "warn");
      submitBtn.disabled = true;
    }
  }

  titleInput.focus();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const rawUrl = urlInput.value.trim();
  const title = titleInput.value.trim() || localFileName(rawUrl) || rawUrl;
  if (!rawUrl || !title) return;

  const url = normalizeUrl(rawUrl);
  const category = categoryInput.value.trim();

  submitBtn.disabled = true;
  const links = await Store.init();

  if (links.some((link) => link.url === url)) {
    setStatus("Este link já está salvo.", "warn");
    submitBtn.disabled = false;
    return;
  }

  links.push({ id: crypto.randomUUID(), title, url, category });
  await Store.save(links);

  setStatus("Adicionado a meus links!", "ok");
  setTimeout(() => window.close(), 700);
});

init();
