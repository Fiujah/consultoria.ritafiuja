# Documentação do Sistema de Tradução (i18n)

## Visão Geral

Este documento descreve o sistema de tradução multi-idioma implementado no site da **Rita Fiuja – Consultoria em Enfermagem e Saúde**. O sistema suporta **Português (pt-BR)** e **Alemão (de-DE)** com troca instantânea sem recarregar a página.

---

## Ficheiros Modificados

| Ficheiro | Alterações Realizadas |
|----------|----------------------|
| `index.html` | Adicionados atributos `data-i18n`, `data-i18n-placeholder`, `data-i18n-alt` e `data-i18n-aria` a todos os elementos de texto; adicionado o seletor de idioma no header |
| `js/script.js` | Adicionado o objeto `translations` com pt e de; adicionadas funções `changeLanguage()`, `translatePage()`, `saveLanguage()`, `loadLanguage()`, `updateLangSelector()`; validação do formulário atualizada para usar traduções |
| `css/style.css` | Adicionados estilos para `.lang-selector`, `.lang-btn` e `.lang-btn.active`; adicionados estilos responsivos para mobile (768px e 480px) |

---

## Como Funciona

### Seletor de Idioma

O seletor de idioma está posicionado no canto superior direito do header, entre o botão CTA e o botão hambúrguer (em mobile). É composto por dois botões:

| Botão | Idioma | Código |
|-------|--------|--------|
| 🇧🇷 PT | Português | `pt` |
| 🇩🇪 DE | Alemão (Deutsch) | `de` |

### Fluxo de Tradução

1. Ao carregar a página, o sistema chama `loadLanguage()` que verifica o LocalStorage
2. Se houver um idioma salvo, usa-o; caso contrário, usa o idioma padrão
3. `translatePage()` percorre todos os elementos com atributos `data-i18n` e substitui o conteúdo
4. O título, meta description e atributo `lang` do HTML também são atualizados

### Funções Principais

| Função | Descrição |
|--------|-----------|
| `changeLanguage(lang)` | Altera o idioma, traduz a página e salva no LocalStorage |
| `translatePage()` | Percorre todos os elementos com `data-i18n` e aplica a tradução |
| `saveLanguage(lang)` | Salva o idioma no LocalStorage do navegador |
| `loadLanguage()` | Carrega o idioma salvo (ou o padrão) |
| `updateLangSelector()` | Atualiza a classe `active` nos botões do seletor |

---

## Como Adicionar um Novo Idioma

Para adicionar um novo idioma (por exemplo, Inglês), siga estes 3 passos:

### Passo 1: Adicionar as traduções no objeto `translations`

No ficheiro `js/script.js`, adicione uma nova chave no objeto `translations`:

```javascript
const translations = {
    pt: { /* ... existente ... */ },
    de: { /* ... existente ... */ },
    en: {  // <-- NOVO IDIOMA
        page_title: "Rita Fiuja – Nursing and Health Consulting",
        nav_home: "Home",
        nav_about: "About",
        // ... todas as outras chaves com a mesma estrutura
    }
};
```

> **Importante:** Todas as chaves devem ser idênticas às existentes. Se uma chave faltar, o texto não será traduzido.

### Passo 2: Adicionar o botão no HTML

No ficheiro `index.html`, dentro do `<div class="lang-selector">`, adicione um novo botão:

```html
<button class="lang-btn" data-lang="en" aria-label="English">
    🇺🇸 EN
</button>
```

### Passo 3: Pronto!

O sistema traduzirá automaticamente quando o utilizador clicar no novo botão. Não é necessário modificar nenhuma função.

---

## Como Alterar uma Tradução Existente

Para alterar qualquer texto traduzido:

1. Abra o ficheiro `js/script.js`
2. Localize o objeto `translations`
3. Encontre o idioma correspondente (`pt` ou `de`)
4. Altere o valor da chave desejada

Exemplo: Para alterar o título da hero em alemão:

```javascript
de: {
    // ...
    hero_title: "Neuer Titel em Alemão",  // Altere aqui
    // ...
}
```

> **Nota:** Não é necessário alterar o HTML. As traduções são aplicadas dinamicamente via JavaScript.

---

## Como Definir o Idioma Padrão

O idioma padrão é definido pela constante `IDIOMA_PADRAO` no ficheiro `js/script.js`:

```javascript
const IDIOMA_PADRAO = "pt";  // Altere para "de" se quiser alemão como padrão
```

> **Nota:** Se o utilizador já tiver um idioma salvo no LocalStorage, esse idioma terá prioridade sobre o padrão. Para forçar o idioma padrão, limpe o LocalStorage do navegador.

---

## Atributos HTML Utilizados

| Atributo | Elementos | Descrição |
|----------|-----------|-----------|
| `data-i18n` | Todos os elementos de texto | Define a chave de tradução para o conteúdo (textContent) |
| `data-i18n-placeholder` | Inputs e textareas | Define a chave de tradução para o atributo placeholder |
| `data-i18n-alt` | Imagens (`<img>`) | Define a chave de tradução para o atributo alt |
| `data-i18n-aria` | Botões e elementos acessíveis | Define a chave de tradução para o atributo aria-label |

---

## Compatibilidade

| Dispositivo | Funciona |
|-------------|----------|
| Desktop | Sim |
| Notebook | Sim |
| Tablet | Sim |
| Smartphone | Sim |

O seletor de idioma adapta-se a todos os tamanhos de ecrã, mantendo a responsividade original do site.

---

## Dependências

O sistema **não utiliza** nenhuma dependência externa. Funciona exclusivamente com:
- JavaScript puro (Vanilla JS)
- LocalStorage do navegador
- HTML5 (atributos data-*)

Não são necessárias bibliotecas, APIs ou serviços de tradução.
