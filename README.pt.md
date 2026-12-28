<div align="center">

<img src="favicon.svg" alt="Logo do Matthew OS" width="88" height="88">

# Matthew Garay · Portfólio

**Um portfólio pessoal que funciona como uma área de trabalho: janelas, dock, Atividades, jogos e arquivos.**

HTML, CSS e JavaScript puros &nbsp;·&nbsp; Sem frameworks nem etapa de compilação &nbsp;·&nbsp; Quatro idiomas

[English](README.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; **Português** &nbsp;·&nbsp; [Français](README.fr.md)

<br>

<table>
  <tr>
    <td colspan="2" align="center"><a href="https://matthewgaray.dev"><img src="assets/screenshots/desktop.webp" alt="A área de trabalho com a janela sobre-mi.md, o centro de software e o dock" width="780"></a><br><sub><b>Área de trabalho</b> · o site no ar em matthewgaray.dev</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/games.webp" alt="Janelas de Tetris, 2048 e Pong na área de trabalho" width="380"><br><sub><b>Jogos</b> · Tetris, 2048 e Pong, com recordes salvos</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/files.webp" alt="O explorador de arquivos mostrando a pasta Documentos com sua barra de ações" width="380"><br><sub><b>Arquivos</b> · criar, renomear, lixeira e restaurar</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/terminal.webp" alt="O terminal executando neofetch" width="380"><br><sub><b>Terminal</b> · neofetch, gh, cat, mkdir e mais</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/contact.webp" alt="A janela de contato com o formulário" width="380"><br><sub><b>Contato</b> · um formulário sem servidor próprio</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/browser.webp" alt="O app navegador com repositórios do GitHub" width="380"><br><sub><b>Navegador</b> · perfil e repositórios do GitHub</sub></td>
    <td width="50%" align="center" valign="top"><img src="assets/screenshots/resized-windows.webp" alt="Quatro janelas em grade de 2 por 2" width="380"><br><sub><b>Disposição das janelas</b> · reorganizam-se ao reduzir a tela</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="assets/screenshots/mobile.webp" alt="Uma única janela em uma tela de celular" width="200"><br><sub><b>Celular</b> · uma janela de cada vez abaixo de 760 px</sub></td>
  </tr>
</table>

</div>

<br>

## Como abrir

<table>
  <tr>
    <td width="33%" valign="top"><a href="#opção-1--abrir-o-site-recomendado"><b>1 · Abrir o site</b></a><br><sub>Para a maioria. Não há nada para instalar.</sub></td>
    <td width="33%" valign="top"><a href="#opção-2--cópia-local"><b>2 · Cópia local</b></a><br><sub>Leia o código, altere-o e execute-o no seu computador.</sub></td>
    <td width="33%" valign="top"><a href="#opção-3--publique-sua-própria-cópia"><b>3 · Sua própria cópia</b></a><br><sub>Publique uma cópia com seus dados no Cloudflare Pages ou no GitHub Pages.</sub></td>
  </tr>
</table>

> [!IMPORTANT]
> O formulário de contato só funciona depois que o FormSubmit for ativado para o e-mail de destino. Veja [Notas e limitações](#notas-e-limitações).

### Opção 1 · Abrir o site (recomendado)

Acesse **[matthewgaray.dev](https://matthewgaray.dev)**. A tela de inicialização aparece uma vez por sessão do navegador e depois a área de trabalho se abre. Pressione `Ctrl+Esc` (ou só a tecla Super) para abrir Atividades.

### Opção 2 · Cópia local

**1.** Clone o repositório, ou baixe-o com **Code → Download ZIP** e extraia:

```bash
git clone https://github.com/Matthew-Garay/Portfolio-Matthew-Garay.git
cd Portfolio-Matthew-Garay
```

**2.** Sirva a pasta com qualquer servidor estático. Com Python já basta:

```bash
python -m http.server 8000
```

**3.** Abra <http://localhost:8000>.

É preciso um servidor porque a página carrega seus scripts e o CV com caminhos relativos. Abrir o `index.html` diretamente pelo explorador de arquivos funciona para quase todos os apps, mas não para o visualizador do CV.

### Opção 3 · Publique sua própria cópia

O site é estático, então qualquer hospedagem estática serve.

**Cloudflare Pages**

1. Faça um fork do repositório e crie um projeto de Pages a partir dele.
2. Deixe o comando de build vazio e defina `/` como diretório de saída.
3. Troque seus dados de contato e o endereço do formulário (veja [Personalize](#personalize)).

**GitHub Pages**

1. Faça um fork do repositório.
2. Em **Settings → Pages**, publique a partir da branch `main`, pasta `/ (root)`.

## O que tem aqui

| Área | O que você pode fazer |
|---|---|
| **Área de trabalho** | Arrastar, minimizar, maximizar e fechar janelas. O dock mantém os apps fixados e os abertos. Abaixo de 760 px só uma janela é mostrada por vez. |
| **Disposição das janelas** | Ao reduzir a janela do navegador, as janelas abertas são organizadas em grade para que nenhuma fique fora da tela. |
| **Atividades** | Busque apps e projetos com `Ctrl+Esc`. As setas movem e Enter abre. |
| **Centro de software** | Cada projeto tem o problema que resolve, a solução, o resultado, a stack e os links. As demos ao vivo só aparecem quando estão confirmadas. |
| **Formulário de contato** | Envia a mensagem para o meu e-mail pelo [FormSubmit](https://formsubmit.co). Mostra os estados de envio, sucesso e erro, e oferece tentar de novo e uma alternativa com `mailto:`. |
| **Navegador** | Perfil do GitHub, repositórios e READMEs, lidos da API pública do GitHub, com filtros por linguagem e nome. |
| **Terminal** | Comandos reais sobre o mesmo sistema de arquivos do app Arquivos (veja a tabela abaixo). Tab completa e as setas recuperam o histórico. |
| **Jogos** | Tetris, 2048 e Pong contra o computador. Os melhores placares ficam salvos no navegador. A cobrinha e o campo minado estão em `Programas/Jogos`. |
| **Arquivos** | Crie, renomeie, mande para a lixeira, restaure e apague para sempre arquivos e pastas em `Documentos`. Menu com o botão direito, barra de ações e as teclas `Delete` e `F2`. |
| **Editor de texto** | Os arquivos de texto abrem em um editor integrado que salva enquanto você escreve (`Ctrl+S` também salva). |
| **Apps pequenos** | Calculadora, notas, cobrinha, campo minado, uma tela para desenhar, um monitor de desempenho e ajustes (tema, cor de destaque e papel de parede). |
| **Menu de status** | Wi-Fi, som, tema e desligar. Clique no relógio para ver os ajustes e a trajetória profissional. |
| **Atalhos** | A lista completa está em `atajos.txt` na área de trabalho, com o botão "Restaurar área de trabalho". |

### Comandos do terminal

| Comando | O que faz |
|---|---|
| `ajuda` (ou `help`) | Lista todos os comandos |
| `ls`, `cd`, `pwd`, `cat` | Navega pelo sistema de arquivos e lê documentos e o resumo do CV (`cat cv.txt`) |
| `mkdir`, `touch`, `rm` | Cria uma pasta ou um arquivo de texto em `Documentos`, ou manda um item para a lixeira |
| `abrir` (ou `open`) | Abre um programa, um documento ou um projeto |
| `proyectos` (ou `projects`) | Lista os projetos |
| `gh repos`, `gh projects`, `gh info <repo>`, `gh open <repo>` | Repositórios públicos do GitHub e o centro de software |
| `commits`, `logros` | Commits públicos de hoje e conquistas calculadas com a sua atividade pública |
| `neofetch`, `whoami`, `sysinfo`, `uptime`, `fecha` | Perfil, dados do equipamento e tempo da sessão |
| `contacto` (ou `contact`), `hire`, `cv` | Dados de contato, disponibilidade e download do CV |
| `ping [domínio]`, `web <url>` | Verifica se um site responde, ou abre um endereço no navegador |
| `lang <es\|en\|pt\|fr>` | Muda o idioma de toda a interface |
| `clear` (ou `cls`) | Limpa a tela |

## Idiomas

A interface está disponível em quatro idiomas. Use o seletor no canto superior direito, ou digite `lang pt` no terminal.

| Código | Idioma |
|---|---|
| `ES` | Español (padrão) |
| `EN` | English |
| `PT` | Português |
| `FR` | Français |

Na primeira visita, o idioma vem do navegador (`navigator.languages`). Depois, a escolha fica salva no `localStorage` com a chave `portfolio_lang`, e o `<html lang>`, o título e a descrição da página são atualizados. Nomes próprios (Matthew Garay, TESCo, WeftScan, SIDE-B, MG-Toolkit, GitHub, Cloudflare) não são traduzidos.

## Rodar os testes

Os testes usam o executor de testes integrado do Node, sem dependências:

```bash
node --test test/
```

Eles cobrem o autocompletar do terminal, as regras do Tetris (rotação e remoção de linhas), os movimentos do 2048 e a detecção de fim de jogo.

## Personalize

| O quê | Onde |
|---|---|
| Todo o texto da interface | `js/i18n.js`: uma linha por texto, na ordem es, en, pt, fr |
| Projetos (cards, terminal, calendário) | `PROYECTOS` em `js/archivos.js` |
| Textos dos projetos (problema, solução, resultado) | Chaves `caso.<id>.problema`, `caso.<id>.solucion` e `caso.<id>.resultado` em `js/i18n.js` |
| Trajetória no calendário | `TRAYECTORIA` em `js/barra.js` (os projetos são adicionados sozinhos) |
| Disponibilidade (comando `hire`) | Chaves `hire.*` em `js/i18n.js` |
| Dados de contato | Os links do modelo `#contacto` em `index.html` |
| Destinatário do formulário | O `action` do formulário em `index.html` (`formsubmit.co/ajax/<e-mail>`) |
| Apps | Cada `<template>` em `index.html` é um app: `data-title`, `data-icon`, `data-app` |
| Ícones | `js/iconos.js` |
| Cores, temas e papéis de parede | `css/tema.css` |
| CV | Coloque o PDF em `assets/cv.pdf`. O visualizador o mostra e o baixa como `Matthew-Garay-CV.pdf`. Sem o arquivo, mostra a mensagem "CV em preparação". |

## Estrutura do projeto

```
index.html            área de trabalho, barra superior, dock, vista de Atividades e modelos dos apps
css/tema.css          variáveis do tema: cores claras e escuras, destaques, tipografia
css/escritorio.css    área de trabalho, barra superior, dock, janelas, Atividades, avisos, inicialização e celular
css/apps.css          conteúdo dos apps: cards de projetos, navegador, jogos, explorador, editor e formulário
js/util.js            lógica pura (autocompletar, Tetris, 2048), testada em test/
js/i18n.js            dicionário de traduções, seletor de idioma e troca de idioma
js/escritorio.js      janelas, dock, Atividades, papéis de parede, atalhos e disposição das janelas
js/archivos.js        projetos, sistema de arquivos virtual e visualizador do CV
js/gestion.js         arquivos do usuário: salvamento, lixeira, restauração e o editor de texto
js/explorador.js      app Arquivos: barra de ações, menu com o botão direito e atalhos
js/barra.js           menu de status, calendário, menu de contexto da área de trabalho e desligamento
js/navegador.js       navegador do GitHub
js/github.js          dados do GitHub com cache de 30 minutos
js/apps.js            centro de software, terminal, campo minado, tela de desenho e ajustes
js/programas.js       calculadora, notas, cobrinha e monitor
js/juegos.js          Tetris, 2048 e Pong
js/contacto.js        formulário de contato (FormSubmit) com estados e alternativa
js/boot.js            tela de inicialização (uma vez por sessão do navegador)
test/                 testes do Node
assets/               capturas dos projetos, capturas do README, imagem de capa e o CV (opcional)
favicon.svg           ícone da aba
```

## Notas e limitações

- **Ativação do formulário**: o FormSubmit envia um e-mail de confirmação para o endereço de destino na primeira vez que o formulário é usado. As mensagens só chegam depois que esse link é confirmado uma vez. As mensagens seguintes não precisam de nova confirmação.
- **API do GitHub**: o navegador, o painel de atividade e o terminal usam a API pública sem autenticação, que permite cerca de 60 consultas por hora por visitante. Quando o limite é atingido, são usados os dados guardados em cache.
- **Cobertura de idiomas**: toda a interface, os apps, a saída do terminal, os textos dos projetos e o resumo do CV estão traduzidos. Continuam em espanhol, por escolha: as descrições de repositórios que vêm do GitHub, o texto alternativo para navegadores sem JavaScript, os nomes das pastas internas usadas nos caminhos do terminal (`Documentos`, `Proyectos`, `Programas`, `Papelera`, que a interface mostra traduzidas) e os comentários do código.
- **Comentários do código**: os comentários dos arquivos JavaScript estão em espanhol.
- **Arquivo do CV**: `assets/cv.pdf` ainda não está no repositório, então o visualizador do CV e o comando `cv` mostram a mensagem "em preparação".
- **Fontes**: Ubuntu e Ubuntu Mono são carregadas do Google Fonts; sem conexão, são usadas as fontes do sistema.
- **Arquivos salvos**: os arquivos e pastas que você cria, as pontuações e as notas ficam no armazenamento local deste navegador (`mos-archivos`, `mos-tetris`, `mos-2048`, `mos-pong`, `mos-notas`). Apagar os dados do site os remove. Os arquivos do sistema (`sobre-mi.md`, `cv.pdf`, `contacto.vcf`, `habilidades.tree`) não podem ser alterados.
- **Dados de disponibilidade**: os valores do comando `hire` são de exemplo e convém revisá-los antes de publicar.

## Licença

Publicado sob a [licença MIT](LICENSE).
