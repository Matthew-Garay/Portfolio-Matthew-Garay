<div align="center">

[![Pruebas](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml/badge.svg)](https://github.com/Matthew-Garay/Portfolio-Matthew-Garay/actions/workflows/pruebas.yml)

<img src="favicon.svg" alt="Logo do Matthew Garay OS" width="88" height="88">

# Matthew Garay · Portfólio

**Um portfólio pessoal que funciona como um desktop Linux: janelas, dock, Atividades, navegador do GitHub, arquivos, jogos e terminal.**

HTML, CSS e JavaScript puros &nbsp;·&nbsp; Sem frameworks nem etapa de compilação &nbsp;·&nbsp; Seis idiomas

[English](README.en.md) · [Español](README.es.md) · [Português](README.pt.md) · [Français](README.fr.md) · [中文](README.zh.md) · [हिन्दी](README.hi.md)

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="A área de trabalho com a janela Sobre mim, o centro de software e o dock" width="780"></a><br><sub><b>Área de trabalho</b> · o site ao vivo em matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="O navegador do GitHub com o perfil e os repositórios" width="380"><br><sub><b>Navegador do GitHub</b> · perfil, repositórios e README ao vivo</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="O terminal com a lista de ajuda" width="380"><br><sub><b>Terminal</b> · comandos, autocompletar com Tab e histórico</sub></td>
  </tr>
</table>

</div>

## Como abrir

1. **Acesse o site:** [matthewgaray.dev](https://matthewgaray.dev). A tela de inicialização aparece uma vez por sessão do navegador e depois abre a área de trabalho.
2. **Ou execute uma cópia local:** clone o repositório, ou baixe-o com **Code → Download ZIP**, e abra um terminal na pasta:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`. O site precisa de um servidor HTTP porque algumas funções carregam arquivos e JSON; abrir `index.html` diretamente pode bloqueá-las.

> [!IMPORTANT]
> O formulário de contato não envia nada sem a sua configuração. Por padrão, ele abre o app de e-mail de quem escreve com a mensagem pronta. Você pode ativar o envio direto para a sua caixa de entrada em dois passos (veja abaixo).

## Recursos

| Área | O que faz |
|---|---|
| **Seis idiomas** | Espanhol, inglês, português, francês, chinês simplificado e hindi. Escolha na barra superior ou em *Ajustes*. A escolha fica salva no navegador e `<html lang>` é atualizado. |
| **Área de trabalho** | Janelas que você pode arrastar, redimensionar, minimizar, maximizar, fechar e encaixar em metade da tela (`Ctrl+Alt+Shift+←/→`). Dock, papéis de parede, menu de contexto e avisos. |
| **Atividades e lançador** | `Ctrl+Esc` ou `Ctrl+K` abrem Atividades, um buscador de apps e arquivos. |
| **Contato** | Janela de contato com links de e-mail, LinkedIn e GitHub, e download do cartão vCard. Ao escrever uma mensagem, abre-se um app separado, **Enviar mensagem** (com janela e ícone próprios no dock): formulário de três passos com o que você precisa (vaga, projeto freelance, suporte de TI, colaboração), seu nome e como responder (e-mail, LinkedIn ou WhatsApp), e a mensagem com um modelo sugerido. Alternativa com `mailto:` e botão para copiar o e-mail. |
| **Navegador do GitHub** | Barra de endereço com voltar, avançar, recarregar e início, e abas. Mostra o perfil, a lista de repositórios com busca instantânea e filtro por linguagem, e o README e os arquivos de cada repositório. Somente dados públicos. |
| **Monitor** | Desempenho real do navegador (FPS, memória, conexão, latência, bateria) e números reais do GitHub (repositórios públicos, estrelas, seguidores). |
| **Arquivos** | Explorador com caminhos para Sobre mim, Projetos, Skills e Contato. Pré-visualização dos documentos de texto; os PDFs mostram um aviso. Menu de contexto e atalhos de teclado. |
| **Terminal** | `help`, `lang es\|en\|pt\|fr\|zh\|hi`, `github`, `repos`, `gh …`, `contact`, `cv`, `whoami`, `neofetch`, `clear` e mais. Tab completa comandos e nomes de arquivo; as setas recuperam o histórico. |
| **Ajustes** | Tema (claro, escuro, Ubuntu clássico), papel de parede, cor de destaque e idioma. |
| **Jogos** | Tetris, 2048, Pong, Snake e Campo Minado, com as melhores pontuações salvas. |

## Ativar o envio direto (opcional)

1. Crie uma **chave de acesso pública** gratuita em [web3forms.com](https://web3forms.com) com o seu e-mail.
2. Cole-a entre as aspas de `const WEB3FORMS_KEY = '';` no início de `js/contacto.js`. A chave é pública por design; não é uma senha.

Sem a chave, o formulário usa `mailto:` e o site não envia nada.

## Executar os testes

Os testes usam o executor integrado do Node e não têm dependências:

```bash
node --test
```

Eles cobrem o autocompletar do terminal, as regras do Tetris, os movimentos do 2048 e a verificação de fim de jogo.

## Personalizar

| O quê | Onde |
|---|---|
| Todo o texto da interface (seis idiomas) | `js/i18n.js`: uma linha por chave, na ordem es, en, pt, fr, zh, hi |
| Projetos | `PROYECTOS` em `js/archivos.js` |
| Mensagens e modelos do formulário | Chaves `form.*` em `js/i18n.js`; a lógica está em `js/contacto.js` |
| Dados de contato | Os links do modelo `#contacto` em `index.html`; o formulário de mensagens está no modelo `#formulario` |
| Apps | Cada `<template>` em `index.html` é um app: `data-title`, `data-icon`, `data-app` |
| Cores e temas | `css/tema.css` |
| CV | Coloque o PDF em `assets/cv.pdf`. Sem o arquivo, o visualizador mostra o aviso "CV em preparação". |

## Estrutura do projeto

```
index.html            área de trabalho, barra superior, dock, Atividades e modelos dos apps
css/tema.css          tokens de tema: claro, escuro e Ubuntu clássico; fontes para CJK e devanágari
css/escritorio.css    área de trabalho, barra, dock, janelas, Atividades, avisos, inicialização e mobile
css/apps.css          conteúdo dos apps: abas do navegador, monitor, explorador, formulários e ajustes
js/util.js            lógica pura (autocompletar, Tetris, 2048), testada em test/
js/i18n.js            dicionário de seis idiomas, seletor e troca de idioma
js/escritorio.js      janelas, dock, encaixe de janelas, Atividades, atalhos e papéis de parede
js/archivos.js        projetos, sistema de arquivos virtual, visualizador do CV
js/gestion.js         arquivos do usuário: salvar, lixeira, restaurar e editor de texto
js/explorador.js      app Arquivos: barra, pré-visualização, menu de contexto e atalhos
js/barra.js           menu de status, calendário, menu da área de trabalho e desligamento
js/navegador.js       navegador do GitHub com abas, recarregar e vistas de README e arquivos
js/github.js          dados do GitHub com cache de 5 minutos
js/apps.js            central de software, terminal, campo minado, tela e ajustes
js/programas.js       calculadora, notas, snake e monitor
js/juegos.js          Tetris, 2048 e Pong
js/contacto.js        janela de contato e formulário de mensagem em três passos; mailto: ou Web3Forms
js/boot.js            tela de inicialização (uma vez por sessão)
test/                 testes do Node
assets/               capturas, imagem de capa e o CV (opcional)
favicon.svg           ícone da aba
```

## Observações e limitações

- **API do GitHub:** o navegador, o monitor e o terminal usam a API pública sem autenticação, que permite cerca de 60 consultas por hora por visitante. As respostas ficam em cache por 5 minutos no navegador; *Recarregar* e *Atualizar* buscam dados novos. Ao atingir o limite, são mostrados os últimos dados salvos e um link para o perfil no GitHub.
- **Somente dados públicos:** o navegador mostra o perfil público e os repositórios públicos. Repositórios privados nunca aparecem.
- **Cobertura de idiomas:** a interface, os apps, a saída do terminal, os textos dos projetos e o resumo do CV estão traduzidos. As descrições dos repositórios vêm do GitHub no idioma original. Os nomes das pastas usadas nos caminhos do terminal mantêm o nome interno e são exibidos traduzidos.
- **Fontes para chinês e hindi:** o Ubuntu não inclui glifos CJK nem devanágari; a página usa as fontes de reserva do sistema.
- **Dados salvos:** arquivos, notas, pontuações, idioma e ajustes ficam no armazenamento local do navegador. Limpar os dados do site os remove.
- **Valores de disponibilidade:** os valores do comando `hire` são exemplos e devem ser revisados antes de publicar.
- **Comentários do código** estão em espanhol.

## Contato

<div align="center">

<a href="https://matthewgaray.dev" title="Site"><img src="assets/contact/web.svg" alt="Site" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://github.com/Matthew-Garay" title="GitHub"><img src="assets/contact/github.svg" alt="GitHub" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://www.linkedin.com/in/matthewgarayperez/" title="LinkedIn"><img src="assets/contact/linkedin.svg" alt="LinkedIn" width="52" height="52"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="mailto:1911.garay.perez@gmail.com" title="Gmail"><img src="assets/contact/gmail.svg" alt="Gmail" width="52" height="52"></a>

</div>

<br>

---

<div align="center">

<sub><b>Matthew Garay · Portfolio</b> &nbsp;·&nbsp; <a href="LICENSE">Licença MIT</a></sub>

</div>
