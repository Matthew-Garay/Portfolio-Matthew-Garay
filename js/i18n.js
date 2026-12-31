// Idiomas: español, English, português, français, 中文 (zh) e हिन्दी (hi).
// Diccionario central: cada clave tiene la traducción en este orden: es, en, pt, fr, zh, hi.
// Si falta una traducción se usa el español. Nombres propios y marcas no se traducen
// (Matthew Garay, WeftScan, SIDE-B, MG-Toolkit, GitHub, Cloudflare).
// Para texto estático en HTML: data-i18n="clave" (texto), data-i18n-html="clave" (con etiquetas),
// data-i18n-attr="atributo:clave;otro:clave" (atributos). Para texto dinámico: tr("clave", { variable }).

const IDIOMAS = {
  es: { nombre: 'Español', codigo: 'ES', bandera: 'mx' },
  en: { nombre: 'English', codigo: 'EN', bandera: 'us' },
  pt: { nombre: 'Português', codigo: 'PT', bandera: 'br' },
  fr: { nombre: 'Français', codigo: 'FR', bandera: 'fr' },
  zh: { nombre: '中文', codigo: 'ZH', bandera: 'cn' },
  hi: { nombre: 'हिन्दी', codigo: 'HI', bandera: 'in' },
};
const IDX = { es: 0, en: 1, pt: 2, fr: 3, zh: 4, hi: 5 };

const STR = {
  'exp.programas': ["Programas", "Programs", "Programas", "Programmes", '程序', 'प्रोग्राम'],
  'exp.papelera': ["Papelera", "Trash", "Lixeira", "Corbeille", '回收站', 'रीसायकल बिन'],
  'term.descargando-cv': ["Descargando assets/cv.pdf...", "Downloading assets/cv.pdf...", "Baixando assets/cv.pdf...", "Téléchargement de assets/cv.pdf...", '正在下载 assets/cv.pdf…', 'assets/cv.pdf डाउनलोड हो रहा है…'],
  'lienzo.lapiz': ["Lápiz", "Pencil", "Lápis", "Crayon", '铅笔', 'पेंसिल'],
  'lienzo.borrador': ["Borrador", "Eraser", "Borracha", "Gomme", '橡皮擦', 'इरेज़र'],
  'mines.nueva': ["Nueva partida", "New game", "Nova partida", "Nouvelle partie", '新游戏', 'नया गेम'],
  'mines.minas': ["Minas restantes", "Mines left", "Minas restantes", "Mines restantes", '剩余地雷', 'बची हुई सुरंगें'],
  'mines.segundos': ["Segundos", "Seconds", "Segundos", "Secondes", '秒', 'सेकंड'],
  'mines.bandera': ["Modo bandera (para pantallas táctiles)", "Flag mode (for touch screens)", "Modo bandeira (para telas sensíveis ao toque)", "Mode drapeau (pour écrans tactiles)", '旗帜模式（适用于触屏）', 'झंडा मोड (टचस्क्रीन के लिए)'],
  'mines.ayuda': ["Clic: abrir · Clic derecho o tecla F: bandera", "Click: open · Right-click or F key: flag", "Clique: abrir · Clique direito ou tecla F: bandeira", "Clic : ouvrir · Clic droit ou touche F : drapeau", '点击：打开 · 右键或 F 键：插旗', 'क्लिक: खोलें · दायाँ क्लिक या F कुंजी: झंडा'],
  'ajustes.escritorio': ["Escritorio personal de Matthew Garay", "Personal desktop of Matthew Garay", "Área de trabalho pessoal de Matthew Garay", "Bureau personnel de Matthew Garay", '马修·加雷的个人桌面', 'मैथ्यू गैरे का निजी डेस्कटॉप'],
  // Textos restantes: terminal, apps, GitHub, formulario y casos de proyecto.
  'term.uso': ["Uso: {u}", "Usage: {u}", "Uso: {u}", "Utilisation : {u}", '用法：{u}', 'उपयोग: {u}'],
  'term.ls-no': ["ls: {a}: no existe", "ls: {a}: does not exist", "ls: {a}: não existe", "ls : {a} n’existe pas", 'ls：{a}：不存在', 'ls: {a}: मौजूद नहीं है'],
  'term.ls-vacia': ["(carpeta vacía)", "(empty folder)", "(pasta vazia)", "(dossier vide)", '（文件夹为空）', '(फ़ोल्डर खाली है)'],
  'term.cd-no': ["cd: {a}: no existe", "cd: {a}: does not exist", "cd: {a}: não existe", "cd : {a} n’existe pas", 'cd：{a}：不存在', 'cd: {a}: मौजूद नहीं है'],
  'term.cd-no-carpeta': ["cd: {a}: no es una carpeta", "cd: {a}: is not a folder", "cd: {a}: não é uma pasta", "cd : {a} n’est pas un dossier", 'cd：{a}：不是文件夹', 'cd: {a}: यह फ़ोल्डर नहीं है'],
  'term.cat-no': ["cat: {a}: no existe", "cat: {a}: does not exist", "cat: {a}: não existe", "cat : {a} n’existe pas", 'cat：{a}：不存在', 'cat: {a}: मौजूद नहीं है'],
  'term.cat-carpeta': ["cat: {a}: es una carpeta", "cat: {a}: is a folder", "cat: {a}: é uma pasta", "cat : {a} est un dossier", 'cat：{a}：这是文件夹', 'cat: {a}: यह एक फ़ोल्डर है'],
  'term.cat-proyecto': ["cat: {a}: es un proyecto. Usa abrir {a}", "cat: {a}: is a project. Use open {a}", "cat: {a}: é um projeto. Use abrir {a}", "cat : {a} est un projet. Utilisez abrir {a}", 'cat：{a}：这是一个项目。请使用 abrir {a}', 'cat: {a}: यह एक प्रोजेक्ट है। abrir {a} का उपयोग करें'],
  'term.cat-programa': ["cat: {a}: es un programa. Usa abrir {a}", "cat: {a}: is a program. Use open {a}", "cat: {a}: é um programa. Use abrir {a}", "cat : {a} est un programme. Utilisez abrir {a}", 'cat：{a}：这是一个程序。请使用 abrir {a}', 'cat: {a}: यह एक प्रोग्राम है। abrir {a} का उपयोग करें'],
  'term.es-pdf': ["Es un PDF. Usa abrir cv.pdf para verlo, o cat cv.txt para el resumen en texto.", "It is a PDF. Use open cv.pdf to view it, or cat cv.txt for the text summary.", "É um PDF. Use abrir cv.pdf para vê-lo, ou cat cv.txt para o resumo em texto.", "C’est un PDF. Utilisez abrir cv.pdf pour le voir, ou cat cv.txt pour le résumé.", '这是 PDF。用 abrir cv.pdf 查看，或用 cat cv.txt 查看文字摘要。', 'यह PDF है। देखने के लिए abrir cv.pdf लिखें, या टेक्स्ट सारांश के लिए cat cv.txt लिखें।'],
  'term.abrir-no': ["abrir: {a}: no existe", "open: {a}: does not exist", "abrir: {a}: não existe", "abrir : {a} n’existe pas", 'abrir：{a}：不存在', 'abrir: {a}: मौजूद नहीं है'],
  'term.abrir-carpeta': ["abrir: {a}: es una carpeta. Usa cd.", "open: {a}: is a folder. Use cd.", "abrir: {a}: é uma pasta. Use cd.", "abrir : {a} est un dossier. Utilisez cd.", 'abrir：{a}：这是文件夹。请使用 cd。', 'abrir: {a}: यह एक फ़ोल्डर है। cd का उपयोग करें।'],
  'term.abrir-centro': ["Abriendo el centro de software...", "Opening the software center...", "Abrindo o centro de software...", "Ouverture du centre logiciel...", '正在打开软件中心…', 'सॉफ़्टवेयर केंद्र खोला जा रहा है…'],
  'term.abriendo': ["Abriendo {a}...", "Opening {a}...", "Abrindo {a}...", "Ouverture de {a}...", '正在打开 {a}…', '{a} खोला जा रहा है…'],
  'term.abriendo-proy': ["Abriendo {a} en el centro de software...", "Opening {a} in the software center...", "Abrindo {a} no centro de software...", "Ouverture de {a} dans le centre logiciel...", '正在软件中心打开 {a}…', 'सॉफ़्टवेयर केंद्र में {a} खोला जा रहा है…'],
  'term.no-abre': ["Este archivo no se puede abrir desde la terminal. Usa archivos.", "This file cannot be opened from the terminal. Use Files.", "Este arquivo não pode ser aberto pelo terminal. Use Arquivos.", "Ce fichier ne peut pas être ouvert depuis le terminal. Utilisez Fichiers.", '此文件无法从终端打开。请使用“文件”。', 'यह फ़ाइल टर्मिनल से नहीं खुल सकती। फ़ाइलें ऐप का उपयोग करें।'],
  'term.proyectos-pie': ["Abre proyectos/ para verlos con capturas", "Open proyectos/ to see them with screenshots", "Abra proyectos/ para vê-los com capturas", "Ouvrez proyectos/ pour les voir avec des captures", '打开 proyectos/ 可查看带截图的项目', 'स्क्रीनशॉट के साथ प्रोजेक्ट देखने के लिए proyectos/ खोलें'],
  'term.sin-commits': ["Sin commits públicos hoy. Los commits en repos privados no aparecen aquí.", "No public commits today. Commits in private repos don’t appear here.", "Nenhum commit público hoje. Commits em repositórios privados não aparecem aqui.", "Aucun commit public aujourd’hui. Les commits des dépôts privés n’apparaissent pas ici.", '今天没有公开提交。私有仓库的提交不会显示在这里。', 'आज कोई सार्वजनिक कमिट नहीं। निजी रिपॉज़िटरी के कमिट यहाँ नहीं दिखते।'],
  'term.gh-no': ["GitHub no respondió: {e}", "GitHub did not respond: {e}", "O GitHub não respondeu: {e}", "GitHub n’a pas répondu : {e}", 'GitHub 没有响应：{e}', 'GitHub ने जवाब नहीं दिया: {e}'],
  'term.commits-total': ["{n} commit(s) hoy", "{n} commit(s) today", "{n} commit(s) hoje", "{n} commit(s) aujourd’hui", '今天 {n} 次提交', 'आज {n} कमिट'],
  'term.desbloqueado': ["desbloqueado", "unlocked", "desbloqueado", "débloqué", '已解锁', 'अनलॉक'],
  'term.repos-vacio': ["Sin repos públicos.", "No public repos.", "Nenhum repositório público.", "Aucun dépôt public.", '没有公开仓库。', 'कोई सार्वजनिक रिपॉज़िटरी नहीं।'],
  'term.repos-total': ["{n} repos públicos", "{n} public repos", "{n} repositórios públicos", "{n} dépôts publics", '{n} 个公开仓库', '{n} सार्वजनिक रिपॉज़िटरी'],
  'term.gh-no-repo': ["gh: {n}: no es un repo público. Escribe gh repos.", "gh: {n}: is not a public repo. Type gh repos.", "gh: {n}: não é um repositório público. Digite gh repos.", "gh : {n} n’est pas un dépôt public. Tapez gh repos.", 'gh：{n}：不是公开仓库。请输入 gh repos。', 'gh: {n}: यह सार्वजनिक रिपॉज़िटरी नहीं है। gh repos लिखें।'],
  'term.gh-abre': ["Abriendo {n} en el navegador...", "Opening {n} in the browser...", "Abrindo {n} no navegador...", "Ouverture de {n} dans le navigateur...", '正在浏览器中打开 {n}…', 'ब्राउज़र में {n} खोला जा रहा है…'],
  'term.i.descripcion': ["descripción", "description", "descrição", "description", '描述', 'विवरण'],
  'term.i.sin-desc': ["sin descripción", "no description", "sem descrição", "sans description", '无描述', 'कोई विवरण नहीं'],
  'term.i.lenguaje': ["lenguaje", "language", "linguagem", "langage", '语言', 'भाषा'],
  'term.i.sin-lenguaje': ["sin lenguaje", "no language", "sem linguagem", "sans langage", '无语言', 'कोई भाषा नहीं'],
  'term.i.estrellas': ["estrellas", "stars", "estrelas", "étoiles", '星标', 'स्टार'],
  'term.i.bifurcaciones': ["bifurcaciones", "forks", "bifurcações", "forks", '分支', 'फ़ोर्क'],
  'term.i.actualizado': ["actualizado", "updated", "atualizado", "mis à jour", '更新时间', 'अपडेट किया गया'],
  'term.i.codigo': ["código", "code", "código", "code", '代码', 'कोड'],
  'term.ping-no': ["ping: {a}: dominio no válido", "ping: {a}: invalid domain", "ping: {a}: domínio inválido", "ping : {a} : domaine non valide", 'ping：{a}：域名无效', 'ping: {a}: मान्य डोमेन नहीं'],
  'term.ping-ok': ["PING {h}: respondió en {ms} ms (HTTP, no ICMP)", "PING {h}: responded in {ms} ms (HTTP, not ICMP)", "PING {h}: respondeu em {ms} ms (HTTP, não ICMP)", "PING {h} : réponse en {ms} ms (HTTP, pas ICMP)", 'PING {h}：已响应，耗时 {ms} 毫秒（HTTP，非 ICMP）', 'PING {h}: {ms} ms में जवाब (HTTP, ICMP नहीं)'],
  'term.ping-sin': ["ping: {h}: sin respuesta", "ping: {h}: no response", "ping: {h}: sem resposta", "ping : {h} : pas de réponse", 'ping：{h}：无响应', 'ping: {h}: कोई जवाब नहीं'],
  'term.whoami': ["Matthew Garay · Ingeniero en Sistemas Computacionales · Auxiliar de soporte de TI · Tecámac, Estado de México", "Matthew Garay · Computer Systems Engineer · IT support assistant · Tecámac, State of Mexico", "Matthew Garay · Engenheiro em Sistemas Computacionais · Assistente de suporte de TI · Tecámac, Estado do México", "Matthew Garay · Ingénieur en systèmes informatiques · Assistant support informatique · Tecámac, État de Mexico", '马修·加雷 · 计算机系统工程师· IT 支持助理 · 墨西哥州特卡马克', 'Matthew Garay · कंप्यूटर सिस्टम इंजीनियर · IT सपोर्ट सहायक · Tecámac, Estado de México'],
  'term.uptime': ["sesión activa {t}", "active session {t}", "sessão ativa {t}", "session active {t}", '会话已持续 {t}', 'सत्र सक्रिय {t}'],
  'neo.so': ["SO:", "OS:", "SO:", "SE :", '操作系统：', 'ऑपरेटिंग सिस्टम:'],
  'neo.rol': ["Rol:", "Role:", "Função:", "Rôle :", '角色：', 'भूमिका:'],
  'neo.estudios': ["Estudios:", "Studies:", "Estudos:", "Études :", '学历：', 'शिक्षा:'],
  'neo.ubicacion': ["Ubicación:", "Location:", "Localização:", "Lieu :", '位置：', 'स्थान:'],
  'neo.stack': ["Stack:", "Stack:", "Stack:", "Stack :", '技术栈：', 'स्टैक:'],
  'neo.proyectos': ["Proyectos:", "Projects:", "Projetos:", "Projets :", '项目：', 'प्रोजेक्ट:'],
  'neo.proyectos.v': ["{n} públicos (escribe gh projects)", "{n} public (type gh projects)", "{n} públicos (digite gh projects)", "{n} publics (tapez gh projects)", '{n} 个公开（输入 gh projects）', '{n} सार्वजनिक (gh projects लिखें)'],
  'neo.shell': ["Shell:", "Shell:", "Shell:", "Shell :", 'Shell：', 'शेल:'],
  'neo.shell.v': ["Matthew Garay OS 3.0 (escribe help)", "Matthew Garay OS 3.0 (type help)", "Matthew Garay OS 3.0 (digite help)", "Matthew Garay OS 3.0 (tapez help)", 'Matthew Garay OS 3.0（输入 help）', 'Matthew Garay OS 3.0 (help लिखें)'],
  'neo.navegador': ["Navegador:", "Browser:", "Navegador:", "Navigateur :", '浏览器：', 'ब्राउज़र:'],
  'neo.contacto': ["Contacto:", "Contact:", "Contato:", "Contact :", '联系方式：', 'संपर्क:'],
  'sys.navegador': ["Tu navegador", "Your browser", "Seu navegador", "Votre navigateur", '你的浏览器', 'आपका ब्राउज़र'],
  'sys.equipo': ["Tu sistema", "Your system", "Seu sistema", "Votre système", '你的系统', 'आपका सिस्टम'],
  'sys.pantalla': ["Pantalla", "Screen", "Tela", "Écran", '屏幕', 'स्क्रीन'],
  'sys.nucleos': ["Núcleos", "Cores", "Núcleos", "Cœurs", '核心数', 'कोर'],
  'sys.memoria': ["Memoria", "Memory", "Memória", "Mémoire", '内存', 'मेमोरी'],
  'sys.gb': ["{n} GB aprox.", "about {n} GB", "cerca de {n} GB", "environ {n} Go", '约 {n} GB', 'लगभग {n} GB'],
  'sys.nd': ["No disponible", "Not available", "Indisponível", "Non disponible", '不可用', 'उपलब्ध नहीं'],
  'sys.desconocido': ["Desconocido", "Unknown", "Desconhecido", "Inconnu", '未知', 'अज्ञात'],
  'sys.hecho': ["Hecho con", "Built with", "Feito com", "Réalisé avec", '使用以下技术构建', 'इससे बना'],
  'sys.hecho.v': ["HTML, CSS y JavaScript, sin frameworks", "HTML, CSS and JavaScript, no frameworks", "HTML, CSS e JavaScript, sem frameworks", "HTML, CSS et JavaScript, sans frameworks", 'HTML、CSS 和 JavaScript，无框架', 'HTML, CSS और JavaScript, बिना फ़्रेमवर्क के'],
  'sys.alojado': ["Alojado en", "Hosted on", "Hospedado em", "Hébergé sur", '托管于', 'होस्ट किया गया'],
  'hire.estado': ["Disponible (tiempo completo / freelance)", "Available (full-time / freelance)", "Disponível (tempo integral / freelance)", "Disponible (temps plein / freelance)", '可接受工作（全职 / 自由职业）', 'उपलब्ध (पूर्णकालिक / फ़्रीलांस)'],
  'hire.horario': ["lunes a viernes, 18:00 a 21:00 (hora de Ciudad de México)", "Monday to Friday, 6:00 pm to 9:00 pm (Mexico City time)", "segunda a sexta, 18h às 21h (horário da Cidade do México)", "du lundi au vendredi, de 18 h à 21 h (heure de Mexico)", '周一至周五，18:00 至 21:00（墨西哥城时间）', 'सोमवार से शुक्रवार, शाम 6:00 से 9:00 बजे (मेक्सिको सिटी समय)'],
  'hire.modalidad': ["remoto, o presencial en el Estado de México", "remote, or on site in the State of Mexico", "remoto, ou presencial no Estado do México", "à distance, ou sur place dans l’État de Mexico", '远程，或在墨西哥州现场工作', 'रिमोट, या Estado de México में ऑन-साइट'],
  'hire.respuesta': ["en menos de 24 horas hábiles", "within 24 business hours", "em menos de 24 horas úteis", "sous 24 heures ouvrées", '工作时间 24 小时内', '24 कार्य घंटों के भीतर'],
  'hire.l.estado': ["estado", "status", "situação", "statut", '状态', 'स्थिति'],
  'hire.l.horario': ["horario", "hours", "horário", "horaires", '时间', 'समय'],
  'hire.l.modalidad': ["modalidad", "format", "modalidade", "format", '方式', 'कार्य-प्रणाली'],
  'hire.l.respuesta': ["respuesta", "reply", "resposta", "réponse", '回复', 'जवाब'],
  'hire.l.correo': ["correo", "email", "e-mail", "e-mail", '邮箱', 'ईमेल'],
  'hire.l.telefono': ["teléfono", "phone", "telefone", "téléphone", '电话', 'फ़ोन'],
  'hire.cv-valor': ["escribe cv para descargarlo (PDF)", "type cv to download it (PDF)", "digite cv para baixá-lo (PDF)", "tapez cv pour le télécharger (PDF)", '输入 cv 下载 PDF 简历', 'PDF सीवी डाउनलोड करने के लिए cv लिखें'],
  'hire.enlace': ["Enlace directo", "Direct link", "Link direto", "Lien direct", '直接链接', 'सीधा लिंक'],
  'hire.asunto': ["Oportunidad", "Opportunity", "Oportunidade", "Opportunité", '工作机会', 'अवसर'],
  'hire.pie': ["Abre contacto.vcf para escribirme un mensaje o descargar mi tarjeta.", "Open contacto.vcf to write me a message or download my contact card.", "Abra contacto.vcf para me enviar uma mensagem ou baixar meu cartão de contato.", "Ouvrez contacto.vcf pour m’écrire ou télécharger ma carte de contact.", '打开 contacto.vcf 给我写信或下载我的名片。', 'मुझे संदेश लिखने या मेरा कार्ड डाउनलोड करने के लिए contacto.vcf खोलें।'],
  'vcard.org': ["Soporte de TI", "IT Support", "Suporte de TI", "Support informatique", 'IT 支持', 'IT सपोर्ट'],
  'vcard.titulo': ["Ingeniero en Sistemas Computacionales", "Computer Systems Engineer", "Engenheiro em Sistemas Computacionais", "Ingénieur en systèmes informatiques", '计算机系统工程师', 'कंप्यूटर सिस्टम इंजीनियर'],
  'vcard.nota': ["Ingeniero en Sistemas Computacionales", "Computer Systems Engineer", "Engenheiro em Sistemas Computacionais", "Ingénieur en systèmes informatiques", '计算机系统工程师', 'कंप्यूटर सिस्टम इंजीनियर'],
  'cv.preparacion': ["El CV en PDF está en preparación. Mientras tanto, mira cv.txt o LinkedIn.", "The PDF CV is being prepared. Meanwhile, see cv.txt or LinkedIn.", "O CV em PDF está sendo preparado. Enquanto isso, veja cv.txt ou o LinkedIn.", "Le CV en PDF est en préparation. En attendant, consultez cv.txt ou LinkedIn.", 'PDF 版简历正在准备中。你可以先看 cv.txt 或 LinkedIn。', 'PDF सीवी तैयार हो रहा है। तब तक cv.txt या LinkedIn देखें।'],
  'cv.descargando': ["Descargando el CV…", "Downloading the CV…", "Baixando o CV…", "Téléchargement du CV…", '正在下载简历…', 'सीवी डाउनलोड हो रहा है…'],
  'contacto.guardar': ["Para guardarla en tus contactos: abrir contacto.vcf", "To save it to your contacts, open contacto.vcf", "Para salvá-la nos seus contatos: abra contacto.vcf", "Pour l’enregistrer dans vos contacts : ouvrez contacto.vcf", '保存到通讯录：打开 contacto.vcf', 'संपर्कों में सहेजने के लिए: contacto.vcf खोलें'],
  'cv.txt.formacion': ["FORMACIÓN", "EDUCATION", "FORMAÇÃO", "FORMATION", '学历', 'शिक्षा'],
  'cv.txt.experiencia': ["EXPERIENCIA", "EXPERIENCE", "EXPERIÊNCIA", "EXPÉRIENCE", '工作经验', 'अनुभव'],
  'cv.txt.proyectos': ["PROYECTOS DESTACADOS", "FEATURED PROJECTS", "PROJETOS EM DESTAQUE", "PROJETS À LA UNE", '重点项目', 'प्रमुख प्रोजेक्ट'],
  'cv.txt.pdf': ["CV completo en PDF: abrir cv.pdf", "Full CV as PDF: open cv.pdf", "CV completo em PDF: abrir cv.pdf", "CV complet en PDF : abrir cv.pdf", '完整 PDF 简历：打开 cv.pdf', 'पूरा PDF सीवी: cv.pdf खोलें'],
  'visor.abriendo': ["Abriendo cv.pdf…", "Opening cv.pdf…", "Abrindo cv.pdf…", "Ouverture de cv.pdf…", '正在打开 cv.pdf…', 'cv.pdf खोला जा रहा है…'],
  'visor.descargar': ["Descargar PDF", "Download PDF", "Baixar PDF", "Télécharger le PDF", '下载 PDF', 'PDF डाउनलोड करें'],
  'visor.pestana': ["Abrir en otra pestaña", "Open in a new tab", "Abrir em outra aba", "Ouvrir dans un nouvel onglet", '在新标签页中打开', 'नए टैब में खोलें'],
  'visor.titulo': ["CV de Matthew Garay", "Matthew Garay’s CV", "CV de Matthew Garay", "CV de Matthew Garay", '马修·加雷的简历', 'मैथ्यू गैरे का सीवी'],
  'visor.prep-titulo': ["CV en preparación", "CV in preparation", "CV em preparação", "CV en préparation", '简历正在准备中', 'सीवी तैयार हो रहा है'],
  'visor.prep-texto': ["La versión en PDF llega pronto. Mientras tanto, mi experiencia está en LinkedIn y el resumen en cv.txt.", "The PDF version is coming soon. Meanwhile, my experience is on LinkedIn and the summary is in cv.txt.", "A versão em PDF chega em breve. Enquanto isso, minha experiência está no LinkedIn e o resumo em cv.txt.", "La version PDF arrive bientôt. En attendant, mon parcours est sur LinkedIn et le résumé dans cv.txt.", 'PDF 版即将推出。与此同时，你可以在 LinkedIn 查看我的经历，或在 cv.txt 查看摘要。', 'PDF संस्करण जल्द आएगा। तब तक मेरा अनुभव LinkedIn पर और सारांश cv.txt में है।'],
  'visor.linkedin': ["Abrir LinkedIn", "Open LinkedIn", "Abrir LinkedIn", "Ouvrir LinkedIn", '打开 LinkedIn', 'LinkedIn खोलें'],
  'visor.ver-txt': ["Ver cv.txt", "View cv.txt", "Ver cv.txt", "Voir cv.txt", '查看 cv.txt', 'cv.txt देखें'],
  'caso.WeftScan.problema': ["En una oficina pequeña nadie sabe qué equipos hay conectados a la red ni cuáles exponen servicios inseguros, y las herramientas profesionales piden servidor o configuración compleja.", "In a small office nobody knows which devices are connected to the network or which ones expose insecure services, and professional tools need a server or a complex setup.", "Em um escritório pequeno ninguém sabe quais equipamentos estão conectados à rede nem quais expõem serviços inseguros, e as ferramentas profissionais exigem servidor ou configuração complexa.", "Dans un petit bureau, personne ne sait quels appareils sont connectés au réseau ni lesquels exposent des services non sécurisés, et les outils professionnels demandent un serveur ou une configuration complexe.", '在小型办公室里，没人知道网络上连着哪些设备，哪些设备暴露了不安全的服务；而专业工具需要服务器或复杂的配置。', 'छोटे ऑफ़िस में किसी को नहीं पता कि नेटवर्क पर कौन-से डिवाइस जुड़े हैं या कौन-सी असुरक्षित सेवाएँ खुली हैं, और पेशेवर टूल्स के लिए सर्वर या जटिल सेटअप चाहिए।'],
  'caso.WeftScan.solucion': ["App de escritorio para Windows que descubre cada dispositivo (ARP, ICMP, SSDP, mDNS), identifica tipo, marca y modelo, revisa puertos abiertos y audita riesgos como SMBv1, FTP anónimo o certificados vencidos. Todo local, sin enviar datos fuera.", "Windows desktop app that discovers every device (ARP, ICMP, SSDP, mDNS), identifies its type, brand and model, checks open ports and audits risks such as SMBv1, anonymous FTP or expired certificates. Everything runs locally, with no data sent out.", "Aplicativo de desktop para Windows que descobre cada dispositivo (ARP, ICMP, SSDP, mDNS), identifica tipo, marca e modelo, verifica portas abertas e audita riscos como SMBv1, FTP anônimo ou certificados vencidos. Tudo local, sem enviar dados para fora.", "Application de bureau pour Windows qui découvre chaque appareil (ARP, ICMP, SSDP, mDNS), identifie son type, sa marque et son modèle, vérifie les ports ouverts et audite des risques comme SMBv1, le FTP anonyme ou les certificats expirés. Tout est local, aucune donnée n’est envoyée.", '为 Windows 开发的桌面应用，可发现每台设备（ARP、ICMP、SSDP、mDNS），识别类型、品牌和型号，检查开放端口，并审计 SMBv1、匿名 FTP 或过期证书等风险。全部在本地运行，不向外发送数据。', 'Windows के लिए डेस्कटॉप ऐप जो हर डिवाइस खोजता है (ARP, ICMP, SSDP, mDNS), उसका प्रकार, ब्रांड और मॉडल पहचानता है, खुले पोर्ट जाँचता है, और SMBv1, अनाम FTP या समाप्त प्रमाणपत्रों जैसे जोखिमों की जाँच करता है। सब कुछ स्थानीय रूप से, बिना डेटा बाहर भेजे।'],
  'caso.WeftScan.resultado': ["Clasifica dispositivos en 18 tipos, guarda historial y compara escaneos, programa escaneos con reporte HTML y está traducida a 5 idiomas.", "Classifies devices into 18 types, keeps history and compares scans, schedules scans with an HTML report, and is translated into 5 languages.", "Classifica dispositivos em 18 tipos, guarda histórico e compara varreduras, agenda varreduras com relatório HTML e está traduzido para 5 idiomas.", "Classe les appareils en 18 types, conserve l’historique et compare les analyses, programme des analyses avec rapport HTML et est traduit en 5 langues.", '将设备分为 18 种类型，保存历史记录并比较扫描结果，可定时扫描并生成 HTML 报告，已翻译为 5 种语言。', 'डिवाइस को 18 प्रकारों में बाँटता है, इतिहास सहेजता है और स्कैन की तुलना करता है, HTML रिपोर्ट के साथ शेड्यूल्ड स्कैन चलाता है, और 5 भाषाओं में अनुवादित है।'],
  'caso.simulador-terminal.problema': ["Practicar comandos de soporte y administración en tu propio equipo da miedo: un rm o un del mal escrito borra archivos reales.", "Practicing support and admin commands on your own machine is scary: one mistyped rm or del deletes real files.", "Praticar comandos de suporte e administração no próprio computador dá medo: um rm ou um del digitado errado apaga arquivos reais.", "S’entraîner aux commandes de support et d’administration sur sa propre machine fait peur : un rm ou un del mal tapé supprime de vrais fichiers.", '在自己的电脑上练习支持和管理命令很让人紧张：写错一个 rm 或 del 就可能删掉真实文件。', 'अपने ही कंप्यूटर पर सपोर्ट और एडमिन कमांड का अभ्यास डराता है: एक गलत लिखा rm या del असली फ़ाइलें मिटा सकता है।'],
  'caso.simulador-terminal.solucion': ["Simulador web de CMD, PowerShell, Linux y un servidor de laboratorio sobre un disco virtual aislado, con lecciones, ejercicios que se validan solos y escenarios de incidentes reales (disco lleno, fuerza bruta, nginx caído).", "Web simulator of CMD, PowerShell and Linux, plus a lab server on an isolated virtual disk, with lessons, self-checking exercises and real incident scenarios (full disk, brute force, nginx down).", "Simulador web de CMD, PowerShell e Linux, com um servidor de laboratório sobre um disco virtual isolado, com lições, exercícios que se validam sozinhos e cenários de incidentes reais (disco cheio, força bruta, nginx fora do ar).", "Simulateur web de CMD, PowerShell et Linux, avec un serveur de laboratoire sur un disque virtuel isolé, des leçons, des exercices auto-corrigés et des scénarios d’incidents réels (disque plein, force brute, nginx en panne).", '基于网页的 CMD、PowerShell、Linux 模拟器，以及运行在隔离虚拟磁盘上的实验室服务器，包含课程、可自动验证的练习和真实故障场景（磁盘已满、暴力破解、nginx 宕机）。', 'CMD, PowerShell, Linux और एक लैब सर्वर का वेब सिम्युलेटर, जो एक अलग वर्चुअल डिस्क पर चलता है। इसमें पाठ, स्वतः जाँचे जाने वाले अभ्यास और असली घटनाओं के परिदृश्य हैं (डिस्क भरी, ब्रूट-फ़ोर्स, nginx बंद)।'],
  'caso.simulador-terminal.resultado': ["27 lecciones, 41 retos y referencia de más de 150 comandos, cubiertos por 10 suites de pruebas automáticas. Se usa gratis desde el navegador.", "27 lessons, 41 challenges and a reference of more than 150 commands, covered by 10 automated test suites. Free to use from the browser.", "27 lições, 41 desafios e uma referência de mais de 150 comandos, cobertos por 10 suítes de testes automáticos. Gratuito, direto no navegador.", "27 leçons, 41 défis et une référence de plus de 150 commandes, couverts par 10 suites de tests automatisés. Gratuit, depuis le navigateur.", '27 节课、41 个挑战，以及 150 多条命令的参考，由 10 套自动测试覆盖。可直接在浏览器中免费使用。', '27 पाठ, 41 चुनौतियाँ और 150 से अधिक कमांड का संदर्भ, 10 स्वचालित परीक्षण सूट से जाँचा गया। ब्राउज़र से मुफ़्त में उपयोग करें।'],
  'caso.Microsoft-Office-Installer.problema': ["Instalar Office en cada equipo a mano (descargar, configurar la herramienta de implementación, elegir apps) es lento y repetitivo en el día a día del soporte.", "Installing Office by hand on each machine (downloading it, configuring the deployment tool, choosing apps) is slow and repetitive in day-to-day support.", "Instalar o Office manualmente em cada computador (baixar, configurar a ferramenta de implantação, escolher os aplicativos) é lento e repetitivo no dia a dia do suporte.", "Installer Office à la main sur chaque poste (télécharger, configurer l’outil de déploiement, choisir les applications) est lent et répétitif au quotidien.", '在每台电脑上手动安装 Office（下载、配置部署工具、选择组件）既慢又重复，是日常支持工作中的负担。', 'हर कंप्यूटर पर हाथ से Office इंस्टॉल करना (डाउनलोड, डिप्लॉयमेंट टूल सेट करना, ऐप चुनना) धीमा और दोहराव वाला है, जो रोज़ के सपोर्ट का हिस्सा है।'],
  'caso.Microsoft-Office-Installer.solucion': ["Script de PowerShell que descarga e instala Office LTSC desde los servidores de Microsoft con un solo comando, con interfaz gráfica o de consola y sin dependencias externas.", "PowerShell script that downloads and installs Office LTSC from Microsoft’s servers with a single command, with a graphical or console interface and no external dependencies.", "Script de PowerShell que baixa e instala o Office LTSC dos servidores da Microsoft com um único comando, com interface gráfica ou de console e sem dependências externas.", "Script PowerShell qui télécharge et installe Office LTSC depuis les serveurs de Microsoft en une seule commande, avec interface graphique ou console et sans dépendances externes.", '一个 PowerShell 脚本，只需一条命令即可从 Microsoft 服务器下载并安装 Office LTSC，提供图形界面或控制台两种方式，且无需任何外部依赖。', 'एक PowerShell स्क्रिप्ट जो एक ही कमांड से Microsoft के सर्वरों से Office LTSC डाउनलोड और इंस्टॉल करती है, ग्राफ़िकल या कंसोल मोड में, बिना किसी बाहरी निर्भरता के।'],
  'caso.Microsoft-Office-Installer.resultado': ["Una instalación completa con un comando, para 4 versiones (2024, 2021, 2019 y 2016), con guía de solución de problemas y página propia.", "A complete installation with one command, for 4 versions (2024, 2021, 2019 and 2016), with a troubleshooting guide and its own page.", "Uma instalação completa com um comando, para 4 versões (2024, 2021, 2019 e 2016), com guia de solução de problemas e página própria.", "Une installation complète en une commande, pour 4 versions (2024, 2021, 2019 et 2016), avec un guide de dépannage et sa propre page.", '一条命令完成整套安装，支持 4 个版本（2024、2021、2019、2016），附故障排除指南和独立页面。', 'एक कमांड से पूरा इंस्टॉलेशन, 4 संस्करणों के लिए (2024, 2021, 2019, 2016), समस्या-निवारण गाइड और अपने पेज के साथ।'],
  'alt.supportly': ["Supportly: página de inicio con el código de 9 números y la contraseña de un solo uso para la sesión", "Supportly: home page with the 9-digit code and the one-time password for the session", "Supportly: página inicial com o código de 9 dígitos e a senha de uso único da sessão", "Supportly : page d’accueil avec le code à 9 chiffres et le mot de passe à usage unique de la session", "Supportly：首页，显示 9 位数字代码和本次会话的一次性密码", "Supportly: होम पेज, जिसमें 9 अंकों का कोड और सत्र का एक-बारी पासवर्ड है"],
  'alt.side-b': ["SIDE B: escritorio con un disco y una tarjeta que muestran la canción que suena", "SIDE B: desktop with a record and a card showing the song that is playing", "SIDE B: área de trabalho com um disco e um cartão mostrando a música que está tocando", "SIDE B : bureau avec un disque et une carte affichant la chanson en cours", "SIDE B：桌面上有一张唱片和一张卡片，显示正在播放的歌曲", "SIDE B: डेस्कटॉप पर एक रिकॉर्ड और एक कार्ड, जिसमें चल रहा गाना दिख रहा है"],
  'alt.museo-3d': ["Museo Umbral: sala de pinturas en 3D con la portada de la galería", "Museo Umbral: 3D gallery room with paintings and the gallery cover", "Museu Umbral: sala de pinturas em 3D com a capa da galeria", "Musée Umbral : salle de peintures en 3D avec la page d’accueil de la galerie", "Museo Umbral：3D 画廊展厅，展示画作和画廊封面", "Museo Umbral: 3D गैलरी कक्ष, जिसमें चित्र और गैलरी का कवर है"],
  'alt.qr-studio': ["QR Studio: generador de códigos QR con controles de color, patrón y logo", "QR Studio: QR code generator with color, pattern and logo controls", "QR Studio: gerador de QR Code com controles de cor, padrão e logotipo", "QR Studio : générateur de codes QR avec commandes de couleur, de motif et de logo", "QR Studio：二维码生成器，可设置颜色、图案和 logo", "QR Studio: रंग, पैटर्न और लोगो के नियंत्रण वाला QR कोड जनरेटर"],
  'alt.weftscan': ["WeftScan: lista de dispositivos de una red de oficina con tipo, marca, modelo y puertos abiertos", "WeftScan: list of devices on an office network, with type, brand, model and open ports", "WeftScan: lista de dispositivos de uma rede de escritório, com tipo, marca, modelo e portas abertas", "WeftScan : liste des appareils d’un réseau de bureau, avec type, marque, modèle et ports ouverts", 'WeftScan：办公网络设备列表，包含类型、品牌、型号和开放端口', 'WeftScan: ऑफ़िस नेटवर्क के डिवाइसों की सूची, प्रकार, ब्रांड, मॉडल और खुले पोर्ट के साथ'],
  'alt.simulador': ["Simulador de terminal: consola de CMD junto a la referencia de comandos y el panel de sintaxis", "Terminal simulator: CMD console next to the command reference and the syntax panel", "Simulador de terminal: console do CMD ao lado da referência de comandos e do painel de sintaxe", "Simulateur de terminal : console CMD à côté de la référence des commandes et du panneau de syntaxe", '终端模拟器：CMD 控制台、命令参考和语法面板', 'टर्मिनल सिम्युलेटर: CMD कंसोल, कमांड संदर्भ और सिंटैक्स पैनल'],
  'alt.office': ["Página del instalador de Office: comando de PowerShell para copiar y versiones LTSC disponibles", "Office installer page: PowerShell command to copy and the available LTSC versions", "Página do instalador do Office: comando do PowerShell para copiar e versões LTSC disponíveis", "Page de l’installateur Office : commande PowerShell à copier et versions LTSC disponibles", 'Office 安装器页面：复制 PowerShell 命令及可用的 LTSC 版本', 'Office इंस्टॉलर पेज: PowerShell कमांड कॉपी करें और उपलब्ध LTSC संस्करण देखें'],
  'gh.limite': ["se alcanzó el límite de consultas a GitHub; prueba en unos minutos", "GitHub query limit reached; try again in a few minutes", "o limite de consultas do GitHub foi atingido; tente em alguns minutos", "la limite de requêtes GitHub est atteinte ; réessayez dans quelques minutes", '已达到 GitHub 查询上限，请几分钟后再试', 'GitHub क्वेरी सीमा पूरी हो गई; कुछ मिनट बाद कोशिश करें'],
  'gh.respondio': ["GitHub respondió {c}", "GitHub responded {c}", "O GitHub respondeu {c}", "GitHub a répondu {c}", 'GitHub 返回 {c}', 'GitHub ने {c} से जवाब दिया'],
  'gh.inesperada': ["GitHub devolvió una respuesta inesperada", "GitHub returned an unexpected response", "O GitHub devolveu uma resposta inesperada", "GitHub a renvoyé une réponse inattendue", 'GitHub 返回了意外的响应', 'GitHub ने एक अप्रत्याशित जवाब दिया'],
  'gh.sin-red': ["sin conexión con GitHub", "no connection to GitHub", "sem conexão com o GitHub", "pas de connexion à GitHub", '无法连接 GitHub', 'GitHub से कनेक्शन नहीं'],
  'gh.no-consulta': ["No se pudo consultar GitHub: {e}.", "Could not query GitHub: {e}.", "Não foi possível consultar o GitHub: {e}.", "Impossible d’interroger GitHub : {e}.", '无法查询 GitHub：{e}。', 'GitHub से जानकारी नहीं मिल सकी: {e}।'],
  'gh.ver-perfil': ["Ver el perfil en GitHub", "View the profile on GitHub", "Ver o perfil no GitHub", "Voir le profil sur GitHub", '在 GitHub 上查看个人主页', 'GitHub पर प्रोफ़ाइल देखें'],
  'gh.commit': ["commit", "commit", "commit", "commit", '次提交', 'कमिट'],
  'gh.commits': ["commits", "commits", "commits", "commits", '次提交', 'कमिट'],
  'gh.hoy': ["Actividad de hoy · {n} {c}", "Today’s activity · {n} {c}", "Atividade de hoje · {n} {c}", "Activité d’aujourd’hui · {n} {c}", '今日活动 · {n} {c}', 'आज की गतिविधि · {n} {c}'],
  'gh.logros': ["Logros", "Achievements", "Conquistas", "Succès", '成就', 'उपलब्धियाँ'],
  'gh.logros-nota': ["Se calculan con tus datos públicos visibles (unos 90 días de eventos).", "Calculated from your visible public data (about 90 days of events).", "Calculadas com seus dados públicos visíveis (cerca de 90 dias de eventos).", "Calculés à partir de vos données publiques visibles (environ 90 jours d’événements).", '根据你可见的公开数据计算（约 90 天的事件）。', 'आपकी दिखने वाली सार्वजनिक गतिविधि (लगभग 90 दिन के इवेंट) से गणना।'],
  'gh.recientes': ["Repos recientes", "Recent repos", "Repositórios recentes", "Dépôts récents", '最近的仓库', 'हाल के रिपॉज़िटरी'],
  'gh.actualizar': ["actualizar datos", "refresh data", "atualizar dados", "actualiser les données", '刷新数据', 'डेटा ताज़ा करें'],
  'gh.consultando': ["consultando GitHub…", "querying GitHub…", "consultando o GitHub…", "interrogation de GitHub…", '正在查询 GitHub…', 'GitHub से जानकारी ली जा रही है…'],
  'logro.primer-push': ["Primer push visible", "First visible push", "Primeiro push visível", "Premier push visible", '首次推送', 'पहला पुश'],
  'logro.primer-push.d': ["Al menos un push a un repo público en los eventos visibles.", "At least one push to a public repo in the visible events.", "Pelo menos um push para um repositório público nos eventos visíveis.", "Au moins un push vers un dépôt public dans les événements visibles.", '在可见事件中至少有一次推送到公开仓库。', 'दिखने वाले इवेंट में किसी सार्वजनिक रिपॉज़िटरी में कम से कम एक पुश।'],
  'logro.constancia': ["Constancia", "Consistency", "Constância", "Régularité", '持之以恒', 'निरंतरता'],
  'logro.constancia.d': ["10 días distintos con commits en los eventos visibles.", "10 different days with commits in the visible events.", "10 dias diferentes com commits nos eventos visíveis.", "10 jours différents avec des commits dans les événements visibles.", '可见事件中有 10 个不同日期有提交。', 'दिखने वाले इवेंट में 10 अलग दिनों पर कमिट।'],
  'logro.racha': ["Racha de 5 días", "5-day streak", "Sequência de 5 dias", "Série de 5 jours", '5 天连续', '5 दिनों की लकीर'],
  'logro.racha.d': ["5 días seguidos con commits, dentro de los eventos visibles.", "5 days in a row with commits, within the visible events.", "5 dias seguidos com commits, dentro dos eventos visíveis.", "5 jours consécutifs avec des commits, dans les événements visibles.", '在可见事件中连续 5 天有提交。', 'दिखने वाले इवेंट में लगातार 5 दिनों तक कमिट।'],
  'logro.multirepo': ["Multi-repo", "Multi-repo", "Multi-repo", "Multi-dépôts", '多仓库', 'मल्टी-रिपो'],
  'logro.multirepo.d': ["Commits en 5 repos distintos.", "Commits in 5 different repos.", "Commits em 5 repositórios diferentes.", "Commits dans 5 dépôts différents.", '在 5 个不同仓库中有提交。', '5 अलग रिपॉज़िटरी में कमिट।'],
  'logro.publicador': ["Publicador", "Publisher", "Publicador", "Éditeur", '发布者', 'प्रकाशक'],
  'logro.publicador.d': ["10 repos públicos en tu cuenta.", "10 public repos on your account.", "10 repositórios públicos na sua conta.", "10 dépôts publics sur votre compte.", '你的账户有 10 个公开仓库。', 'आपके खाते में 10 सार्वजनिक रिपॉज़िटरी।'],
  'logro.estrella': ["Estrella", "Star", "Estrela", "Étoile", '明星项目', 'स्टार'],
  'logro.estrella.d': ["Al menos una estrella recibida en tus repos.", "At least one star received on your repos.", "Pelo menos uma estrela recebida nos seus repositórios.", "Au moins une étoile reçue sur vos dépôts.", '你的仓库中至少获得一个星标。', 'आपके रिपॉज़िटरी को कम से कम एक स्टार मिला।'],
  'logro.poliglota': ["Políglota", "Polyglot", "Poliglota", "Polyglotte", '多语言', 'बहुभाषी'],
  'logro.poliglota.d': ["4 lenguajes distintos en tus repos públicos.", "4 different languages in your public repos.", "4 linguagens diferentes nos seus repositórios públicos.", "4 langages différents dans vos dépôts publics.", '你的公开仓库使用了 4 种不同语言。', 'आपकी सार्वजनिक रिपॉज़िटरी में 4 अलग भाषाएँ।'],
  'logro.comunidad': ["Comunidad", "Community", "Comunidade", "Communauté", '社区', 'समुदाय'],
  'logro.comunidad.d': ["Al menos un seguidor.", "At least one follower.", "Pelo menos um seguidor.", "Au moins un abonné.", '至少有一位关注者。', 'कम से कम एक फ़ॉलोअर।'],
  'nav.err-404': ["GitHub no encontró esa página. Revisa la dirección.", "GitHub couldn’t find that page. Check the address.", "O GitHub não encontrou essa página. Verifique o endereço.", "GitHub n’a pas trouvé cette page. Vérifiez l’adresse.", 'GitHub 找不到该页面，请检查地址。', 'GitHub को यह पेज नहीं मिला। पता जाँचें।'],
  'nav.err-403': ["GitHub limitó las consultas desde este navegador por un rato. Prueba en unos minutos.", "GitHub limited requests from this browser for a while. Try again in a few minutes.", "O GitHub limitou as consultas deste navegador por um tempo. Tente em alguns minutos.", "GitHub a limité les requêtes depuis ce navigateur pour un moment. Réessayez dans quelques minutes.", '此浏览器的 GitHub 查询已被暂时限制，请几分钟后再试。', 'इस ब्राउज़र से GitHub क्वेरी कुछ समय के लिए सीमित हो गई है। कुछ मिनट बाद कोशिश करें।'],
  'nav.err-otro': ["GitHub respondió con error {c}.", "GitHub responded with error {c}.", "O GitHub respondeu com erro {c}.", "GitHub a répondu avec l’erreur {c}.", 'GitHub 返回错误 {c}。', 'GitHub ने त्रुटि {c} दी।'],
  'nav.readme-de': ["README de {n}", "README of {n}", "README de {n}", "README de {n}", '{n} 的 README', '{n} का README'],
  'calc.teclado': ["Teclado: números, + − * /, Enter, Retroceso y Esc", "Keyboard: numbers, + − * /, Enter, Backspace and Esc", "Teclado: números, + − * /, Enter, Backspace e Esc", "Clavier : chiffres, + − * /, Entrée, Retour arrière et Échap", '键盘：数字、+ − * /、Enter、退格和 Esc', 'कीबोर्ड: अंक, + − * /, Enter, Backspace और Esc'],
  'notas.inicial': ["Notas rápidas.\nLo que escribes se guarda en este navegador.", "Quick notes.\nWhat you write is saved in this browser.", "Notas rápidas.\nO que você escreve fica salvo neste navegador.", "Notes rapides.\nCe que vous écrivez est enregistré dans ce navigateur.", '快速笔记。你输入的内容会保存在此浏览器中。', 'त्वरित नोट्स। जो लिखेंगे वह इस ब्राउज़र में सहेजा जाएगा।'],
  'notas.guardado': ["guardado {h}", "saved {h}", "salvo {h}", "enregistré {h}", '已保存 {h}', '{h} सहेजा गया'],
  'notas.resumen': ["{c} caracteres · {p} palabras", "{c} characters · {p} words", "{c} caracteres · {p} palavras", "{c} caractères · {p} mots", '{c} 个字符 · {p} 个词', '{c} अक्षर · {p} शब्द'],
  'snake.tablero': ["Tablero de la serpiente", "Snake board", "Tabuleiro da cobra", "Plateau du serpent", '贪吃蛇棋盘', 'साँप का बोर्ड'],
  'snake.direccion': ["Dirección", "Direction", "Direção", "Direction", '方向', 'दिशा'],
  'snake.ayuda': ["Flechas o WASD mueven · Espacio pausa · Enter reinicia", "Arrows or WASD move · Space pauses · Enter restarts", "Setas ou WASD movem · Espaço pausa · Enter reinicia", "Flèches ou WASD pour bouger · Espace pause · Entrée recommence", '方向键或 WASD 移动 · 空格暂停 · Enter 重新开始', 'तीर या WASD से चलाएँ · Space रोकें · Enter से दोबारा'],
  'snake.fin': ["fin de partida", "game over", "fim de jogo", "partie terminée", '游戏结束', 'गेम खत्म'],
  'mon.rend': ["Rendimiento", "Performance", "Desempenho", "Performances", '性能', 'प्रदर्शन'],
  'mon.proc': ["Procesos", "Processes", "Processos", "Processus", '进程', 'प्रक्रियाएँ'],
  'mon.vistas': ["Vistas del monitor", "Monitor views", "Visualizações do monitor", "Vues du moniteur", '监视器视图', 'मॉनिटर दृश्य'],
  'mon.grafica': ["Gráfica de cuadros por segundo", "Frames per second chart", "Gráfico de quadros por segundo", "Graphique des images par seconde", '每秒帧数图', 'फ़्रेम प्रति सेकंड का ग्राफ़'],
  'mon.nota-rend': ["Datos reales de tu navegador. Se actualiza cada segundo. La latencia mide la respuesta de este mismo sitio.", "Real data from your browser. Updates every second. Latency measures this same site’s response time.", "Dados reais do seu navegador. Atualiza a cada segundo. A latência mede a resposta deste mesmo site.", "Données réelles de votre navigateur. Mise à jour chaque seconde. La latence mesure la réponse de ce même site.", '来自你浏览器的真实数据，每秒更新。延迟是此网站的响应时间。', 'आपके ब्राउज़र का वास्तविक डेटा, हर सेकंड अपडेट। विलंबता इसी साइट के जवाब का समय है।'],
  'mon.nota-proc': ["Cada proceso es una tecnología que uso. Sin porcentajes: lo que sé hacer con ellas se ve en el centro de software.", "Each process is a technology I use. No percentages: what I can do with them is shown in the software center.", "Cada processo é uma tecnologia que eu uso. Sem porcentagens: o que sei fazer com elas aparece no centro de software.", "Chaque processus est une technologie que j’utilise. Sans pourcentages : ce que je sais en faire est dans le centre logiciel.", '每个进程代表我使用的一项技术。不显示百分比：我在这些技术上的能力可在软件中心查看。', 'हर प्रक्रिया एक तकनीक है जो मैं इस्तेमाल करता हूँ। प्रतिशत नहीं दिखाए गए: मैं इनसे क्या कर सकता हूँ, यह सॉफ़्टवेयर केंद्र में देखें।'],
  'mon.pid': ["PID", "PID", "PID", "PID", 'PID', 'PID'],
  'mon.proceso': ["proceso", "process", "processo", "processus", '进程', 'प्रक्रिया'],
  'mon.grupo': ["grupo", "group", "grupo", "groupe", '分组', 'समूह'],
  'mon.estado': ["estado", "status", "estado", "état", '状态', 'स्थिति'],
  'mon.ejecucion': ["en ejecución", "running", "em execução", "en cours", '运行中', 'चल रही है'],
  'mon.memoria': ["memoria JS", "JS memory", "memória JS", "mémoire JS", 'JS 内存', 'JS मेमोरी'],
  'mon.conexion': ["conexión", "connection", "conexão", "connexion", '连接', 'कनेक्शन'],
  'mon.latencia': ["latencia a este sitio", "latency to this site", "latência até este site", "latence vers ce site", '到此网站的延迟', 'इस साइट तक विलंबता'],
  'mon.bateria': ["batería", "battery", "bateria", "batterie", '电量', 'बैटरी'],
  'mon.en-linea': ["en línea", "online", "online", "en ligne", '在线', 'ऑनलाइन'],
  'mon.sin-conexion': ["sin conexión", "offline", "sem conexão", "hors ligne", '离线', 'ऑफ़लाइन'],
  'mon.cargando': ["cargando", "charging", "carregando", "en charge", '加载中', 'लोड हो रहा है'],
  'mon.mem-no': ["no disponible en este navegador", "not available in this browser", "indisponível neste navegador", "non disponible dans ce navigateur", '此浏览器不支持', 'इस ब्राउज़र में उपलब्ध नहीं'],
  'mon.midiendo': ["midiendo…", "measuring…", "medindo…", "mesure…", '测量中…', 'मापा जा रहा है…'],
  'juego.arriba': ["Arriba", "Up", "Cima", "Haut", '上', 'ऊपर'],
  'juego.abajo': ["Abajo", "Down", "Baixo", "Bas", '下', 'नीचे'],
  'juego.izq': ["Izquierda", "Left", "Esquerda", "Gauche", '左', 'बाएँ'],
  'juego.der': ["Derecha", "Right", "Direita", "Droite", '右', 'दाएँ'],
  'juego.girar': ["Girar", "Rotate", "Girar", "Pivoter", '旋转', 'घुमाएँ'],
  'juego.bajar': ["Bajar", "Move down", "Descer", "Descendre", '下落', 'नीचे गिराएँ'],
  'juego.caer': ["Caer", "Drop", "Cair", "Chute", '直接落下', 'तुरंत गिराएँ'],
  'juego.controles': ["Controles", "Controls", "Controles", "Commandes", '控制', 'नियंत्रण'],
  'juego.tab-tetris': ["Tablero de Tetris", "Tetris board", "Tabuleiro de Tetris", "Plateau de Tetris", '俄罗斯方块棋盘', 'टेट्रिस बोर्ड'],
  'juego.tab-2048': ["Tablero 2048", "2048 board", "Tabuleiro 2048", "Plateau 2048", '2048 棋盘', '2048 बोर्ड'],
  'juego.partida-pong': ["Partida de Pong", "Pong match", "Partida de Pong", "Partie de Pong", 'Pong 对局', 'Pong मैच'],
  'atajo.k.flechas': ["Flechas y Enter", "Arrows and Enter", "Setas e Enter", "Flèches et Entrée", '方向键和 Enter', 'तीर और Enter'],
  'lienzo.grosor': ["Grosor", "Width", "Espessura", "Épaisseur", '粗细', 'मोटाई'],
  'lienzo.limpiar': ["Limpiar", "Clear", "Limpar", "Effacer", '清空', 'साफ़ करें'],
  'lienzo.guardar': ["Guardar PNG", "Save PNG", "Salvar PNG", "Enregistrer le PNG", '保存为 PNG', 'PNG के रूप में सहेजें'],
  'lienzo.aria': ["Lienzo de dibujo", "Drawing canvas", "Tela de desenho", "Zone de dessin", '绘图画布', 'ड्रॉइंग कैनवास'],
  'lienzo.colores': ["Colores", "Colors", "Cores", "Couleurs", '颜色', 'रंग'],
  'lienzo.color': ["Color {c}", "Color {c}", "Cor {c}", "Couleur {c}", '颜色 {c}', 'रंग {c}'],
  'toast.cerrar': ["Cerrar aviso", "Dismiss notification", "Fechar aviso", "Fermer la notification", '关闭通知', 'सूचना बंद करें'],
  'form.asunto': ["Contacto desde el portafolio", "Contact from the portfolio", "Contato pelo portfólio", "Contact depuis le portfolio", '来自作品集的联系', 'पोर्टफोलियो से संपर्क'],
  'sobre.ubicacion.valor': ["Tecámac, Estado de México", "Tecámac, State of Mexico", "Tecámac, Estado do México", "Tecámac, État de Mexico", '墨西哥州特卡马克', 'Tecámac, Estado de México'],
  'term.ayuda': ["ayuda / help          muestra esta lista\npwd                   carpeta actual\nls [carpeta]          lista la carpeta actual o la que indiques\ncd <carpeta>          entra a una carpeta (cd .. sube, cd ~ vuelve)\ncat <archivo>         muestra un documento (cat sobre-mi.md, cat cv.txt, cat contacto.vcf)\nabrir / open <nombre> abre un programa o documento en una ventana\ngh repos              repos públicos de GitHub (caché de 5 min)\ngh projects           proyectos del centro de software\ngh info <repo>        datos de un repo público\ngh open <repo>        abre un repo en el navegador\ngithub               abre mi perfil de GitHub en el navegador\nrepos                lista los repos públicos (= gh repos)\nneofetch / whoami     mi perfil, al estilo de Linux\ncontacto / contact    correo, teléfono, LinkedIn y GitHub\nhire                  disponibilidad y cómo contactarme\ncv                    descarga el CV en PDF\nmkdir <carpeta>       crea una carpeta en Documentos\ntouch <archivo>       crea un archivo de texto en Documentos (ábrelo con el editor)\nrm <nombre>           mueve un elemento a la papelera\nping [dominio]        comprueba que un sitio responde (por defecto matthewgaray.dev)\nweb <url>             abre una dirección en el navegador\nproyectos / projects  lista de proyectos\ncommits               commits públicos de hoy (GitHub)\nlogros                logros calculados con tu actividad pública\natajos                lista de atajos de teclado\nsysinfo               datos de tu equipo\nuptime                tiempo de esta sesión\nfecha / date          fecha y hora\neco / echo <texto>    repite el texto\nlang <es|en|pt|fr|zh|hi>    cambia el idioma de la interfaz\nclear / cls           limpia la pantalla\n\nTab completa comandos y nombres de archivo. Flechas: comandos anteriores.", "ayuda / help          shows this list\npwd                   current folder\nls [carpeta]          lists the current folder or the one you name\ncd <carpeta>          opens a folder (cd .. goes up, cd ~ goes home)\ncat <archivo>         shows a document (cat sobre-mi.md, cat cv.txt, cat contacto.vcf)\nabrir / open <nombre> opens a program or document in a window\ngh repos              public GitHub repos (30-min cache)\ngh projects           projects in the software center\ngh info <repo>        details of a public repo\ngh open <repo>        opens a repo in the browser\ngithub               opens my GitHub profile in the browser\nrepos                lists public repos (= gh repos)\nneofetch / whoami     my profile, Linux style\ncontacto / contact    email, phone, LinkedIn and GitHub\nhire                  availability and how to reach me\ncv                    downloads the CV as PDF\nmkdir <carpeta>       creates a folder in Documents\ntouch <archivo>       creates a text file in Documents (open it with the editor)\nrm <nombre>           moves an item to the trash\nping [dominio]        checks that a site responds (default matthewgaray.dev)\nweb <url>             opens an address in the browser\nproyectos / projects  list of projects\ncommits               today’s public commits (GitHub)\nlogros                achievements based on your public activity\natajos                list of keyboard shortcuts\nsysinfo               details of your device\nuptime                time in this session\nfecha / date          date and time\neco / echo <texto>    repeats the text\nlang <es|en|pt|fr|zh|hi>    changes the interface language\nclear / cls           clears the screen\n\nTab completes commands and file names. Arrows: previous commands.", "ayuda / help          mostra esta lista\npwd                   pasta atual\nls [carpeta]          lista a pasta atual ou a que você indicar\ncd <carpeta>          entra em uma pasta (cd .. sobe, cd ~ volta)\ncat <archivo>         mostra um documento (cat sobre-mi.md, cat cv.txt, cat contacto.vcf)\nabrir / open <nombre> abre um programa ou documento em uma janela\ngh repos              repositórios públicos do GitHub (cache de 5 min)\ngh projects           projetos do centro de software\ngh info <repo>        dados de um repositório público\ngh open <repo>        abre um repositório no navegador\ngithub               abre meu perfil do GitHub no navegador\nrepos                lista os repositórios públicos (= gh repos)\nneofetch / whoami     meu perfil, no estilo Linux\ncontacto / contact    e-mail, telefone, LinkedIn e GitHub\nhire                  disponibilidade e como me contatar\ncv                    baixa o CV em PDF\nmkdir <carpeta>       cria uma pasta em Documentos\ntouch <archivo>       cria um arquivo de texto em Documentos (abra-o no editor)\nrm <nombre>           move um item para a lixeira\nping [dominio]        verifica se um site responde (padrão matthewgaray.dev)\nweb <url>             abre um endereço no navegador\nproyectos / projects  lista de projetos\ncommits               commits públicos de hoje (GitHub)\nlogros                conquistas calculadas com sua atividade pública\natajos                lista de atalhos de teclado\nsysinfo               dados do seu equipamento\nuptime                tempo desta sessão\nfecha / date          data e hora\neco / echo <texto>    repete o texto\nlang <es|en|pt|fr|zh|hi>    muda o idioma da interface\nclear / cls           limpa a tela\n\nTab completa comandos e nomes de arquivo. Setas: comandos anteriores.", "ayuda / help          affiche cette liste\npwd                   dossier actuel\nls [carpeta]          liste le dossier actuel ou celui que vous indiquez\ncd <carpeta>          ouvre un dossier (cd .. remonte, cd ~ revient)\ncat <archivo>         affiche un document (cat sobre-mi.md, cat cv.txt, cat contacto.vcf)\nabrir / open <nombre> ouvre un programme ou un document dans une fenêtre\ngh repos              dépôts GitHub publics (cache de 5 min)\ngh projects           projets du centre logiciel\ngh info <repo>        détails d’un dépôt public\ngh open <repo>        ouvre un dépôt dans le navigateur\ngithub               ouvre mon profil GitHub dans le navigateur\nrepos                liste les dépôts publics (= gh repos)\nneofetch / whoami     mon profil, façon Linux\ncontacto / contact    e-mail, téléphone, LinkedIn et GitHub\nhire                  disponibilité et façons de me contacter\ncv                    télécharge le CV en PDF\nmkdir <carpeta>       crée un dossier dans Documents\ntouch <archivo>       crée un fichier texte dans Documents (ouvrez-le avec l’éditeur)\nrm <nombre>           déplace un élément vers la corbeille\nping [dominio]        vérifie qu’un site répond (par défaut matthewgaray.dev)\nweb <url>             ouvre une adresse dans le navigateur\nproyectos / projects  liste des projets\ncommits               commits publics d’aujourd’hui (GitHub)\nlogros                succès calculés à partir de votre activité publique\natajos                liste des raccourcis clavier\nsysinfo               infos sur votre appareil\nuptime                durée de cette session\nfecha / date          date et heure\neco / echo <texto>    répète le texte\nlang <es|en|pt|fr|zh|hi>    change la langue de l’interface\nclear / cls           efface l’écran\n\nTab complète les commandes et les noms de fichiers. Flèches : commandes précédentes.", 'ayuda / help          显示此列表\npwd                   当前文件夹\nls [文件夹]           列出当前或指定文件夹\ncd <文件夹>           进入文件夹（cd .. 返回上级，cd ~ 回到起点）\ncat <文件>            显示文档（cat sobre-mi.md、cat cv.txt、cat contacto.vcf）\nabrir / open <名称>   在窗口中打开程序或文档\ngh repos              GitHub 公开仓库（缓存 5 分钟）\ngh projects           软件中心的项目\ngh info <repo>        某个公开仓库的信息\ngh open <repo>        在浏览器中打开仓库\ngithub               在浏览器中打开我的 GitHub 个人资料\nrepos                列出公开仓库（= gh repos）\nneofetch / whoami     我的个人资料（Linux 风格）\ncontacto / contact    邮箱、电话、LinkedIn 和 GitHub\nhire                  可接受工作的情况与联系方式\ncv                    下载 PDF 简历\nmkdir <文件夹>        在「文档」中创建文件夹\ntouch <文件>          在「文档」中创建文本文件（用编辑器打开）\nrm <名称>             将项目移到回收站\nping [域名]           检查网站是否可访问（默认 matthewgaray.dev）\nweb <url>             在浏览器中打开地址\nproyectos / projects  项目列表\ncommits               今日 GitHub 公开提交\nlogros                根据公开活动计算的成就\natajos                键盘快捷键列表\nsysinfo               设备信息\nuptime                本次会话时长\nfecha / date          日期和时间\neco / echo <文本>     重复输入的文本\nlang <es|en|pt|fr|zh|hi>  切换界面语言\nclear / cls           清屏\n\nTab 补全命令和文件名。方向键：上一条命令。', 'ayuda / help          यह सूची दिखाएँ\npwd                   वर्तमान फ़ोल्डर\nls [फ़ोल्डर]          वर्तमान या बताया गया फ़ोल्डर सूचीबद्ध करें\ncd <फ़ोल्डर>          फ़ोल्डर में जाएँ (cd .. ऊपर, cd ~ शुरुआत पर)\ncat <फ़ाइल>           दस्तावेज़ दिखाएँ (cat sobre-mi.md, cat cv.txt, cat contacto.vcf)\nabrir / open <नाम>   विंडो में प्रोग्राम या दस्तावेज़ खोलें\ngh repos              सार्वजनिक GitHub रिपॉज़िटरी (5 मिनट कैश)\ngh projects           सॉफ़्टवेयर केंद्र के प्रोजेक्ट\ngh info <repo>        एक सार्वजनिक रिपॉज़िटरी की जानकारी\ngh open <repo>        ब्राउज़र में रिपॉज़िटरी खोलें\ngithub               ब्राउज़र में मेरी GitHub प्रोफ़ाइल खोलें\nrepos                सार्वजनिक रिपॉज़िटरी की सूची (= gh repos)\nneofetch / whoami     मेरी प्रोफ़ाइल, Linux शैली में\ncontacto / contact    ईमेल, फ़ोन, LinkedIn और GitHub\nhire                  उपलब्धता और संपर्क का तरीका\ncv                    PDF सीवी डाउनलोड करें\nmkdir <फ़ोल्डर>       दस्तावेज़ में फ़ोल्डर बनाएँ\ntouch <फ़ाइल>         दस्तावेज़ में टेक्स्ट फ़ाइल बनाएँ (एडिटर से खोलें)\nrm <नाम>             आइटम को रीसायकल बिन में भेजें\nping [डोमेन]         जाँचें कि साइट जवाब देती है (डिफ़ॉल्ट matthewgaray.dev)\nweb <url>            ब्राउज़र में पता खोलें\nproyectos / projects  प्रोजेक्ट की सूची\ncommits               आज के सार्वजनिक GitHub कमिट\nlogros                सार्वजनिक गतिविधि से गणना की गई उपलब्धियाँ\natajos                कीबोर्ड शॉर्टकट की सूची\nsysinfo               आपके सिस्टम की जानकारी\nuptime                इस सत्र की अवधि\nfecha / date          तारीख और समय\neco / echo <पाठ>      लिखा हुआ पाठ दोहराएँ\nlang <es|en|pt|fr|zh|hi>  इंटरफ़ेस की भाषा बदलें\nclear / cls           स्क्रीन साफ़ करें\n\nTab कमांड और फ़ाइल नाम पूरे करता है। तीर: पिछले कमांड।'],
  'hab.arbol': ["habilidades/\n├── desarrollo/       Java · Python · C · C# · PHP · TypeScript · React · Node.js · HTML · CSS\n├── bases-de-datos/   MySQL · SQL Server\n└── infraestructura/  Windows · Linux · PowerShell · redes · Git · soporte técnico", "skills/\n├── development/      Java · Python · C · C# · PHP · TypeScript · React · Node.js · HTML · CSS\n├── databases/        MySQL · SQL Server\n└── infrastructure/   Windows · Linux · PowerShell · networking · Git · technical support", "habilidades/\n├── desenvolvimento/  Java · Python · C · C# · PHP · TypeScript · React · Node.js · HTML · CSS\n├── bancos-de-dados/  MySQL · SQL Server\n└── infraestrutura/   Windows · Linux · PowerShell · redes · Git · suporte técnico", "compétences/\n├── développement/    Java · Python · C · C# · PHP · TypeScript · React · Node.js · HTML · CSS\n├── bases-de-données/ MySQL · SQL Server\n└── infrastructure/   Windows · Linux · PowerShell · réseaux · Git · support technique", 'habilidades/\n├── 开发/             Java · Python · C · C# · PHP · TypeScript · React · Node.js · HTML · CSS\n├── 数据库/           MySQL · SQL Server\n└── 基础设施/         Windows · Linux · PowerShell · 网络 · Git · 技术支持', 'कौशल/\n├── विकास/            Java · Python · C · C# · PHP · TypeScript · React · Node.js · HTML · CSS\n├── डेटाबेस/          MySQL · SQL Server\n└── इन्फ़्रास्ट्रक्चर/  Windows · Linux · PowerShell · नेटवर्क · Git · तकनीकी सपोर्ट'],

  // Página y metadatos
  'meta.titulo': ['Matthew Garay | Ingeniero en Sistemas Computacionales y Soporte TI','Matthew Garay — Computer Systems Engineer', 'Matthew Garay — Engenheiro em Sistemas Computacionais', 'Matthew Garay — Ingénieur en systèmes informatiques', 'Matthew Garay | 计算机系统工程师与 IT 支持', 'Matthew Garay | कंप्यूटर सिस्टम इंजीनियर और IT सपोर्ट'],
  'meta.descripcion': ['Portafolio de Matthew Garay, Ingeniero en Sistemas Computacionales.','Matthew Garay, computer systems engineer: software development, IT support, databases and infrastructure. Projects, GitHub repositories and contact.', 'Matthew Garay, engenheiro em sistemas computacionais: desenvolvimento de software, suporte técnico, bancos de dados e infraestrutura. Projetos, repositórios do GitHub e contato.', 'Matthew Garay, ingénieur en systèmes informatiques : développement logiciel, support technique, bases de données et infrastructure. Projets, dépôts GitHub et contact.', '作品集 Matthew Garay，计算机系统工程师。', 'Matthew Garay का पोर्टफोलियो, कंप्यूटर सिस्टम इंजीनियर।'],
  'meta.og.descripcion': ['Desarrollo de software (Python, JavaScript/TypeScript, React, Node.js, SQL) y soporte técnico TI.', 'Computer systems engineer: software development, IT support, databases and infrastructure.', 'Engenheiro em sistemas computacionais: desenvolvimento de software, suporte técnico, bancos de dados e infraestrutura.', 'Ingénieur en systèmes informatiques : développement logiciel, support technique, bases de données et infrastructure.', '软件开发（Python、JavaScript/TypeScript、React、Node.js、SQL）与 IT 技术支持。', 'सॉफ़्टवेयर विकास (Python, JavaScript/TypeScript, React, Node.js, SQL) और IT तकनीकी सपोर्ट।'],

  // Barra superior, vista de Actividades y dock
  'top.actividades': ['Actividades', 'Activities', 'Atividades', 'Activités', '活动', 'गतिविधियाँ'],
  'top.actividades.title': ['Actividades (Ctrl+Esc)', 'Activities (Ctrl+Esc)', 'Atividades (Ctrl+Esc)', 'Activités (Ctrl+Échap)', '活动（Ctrl+Esc）', 'गतिविधियाँ (Ctrl+Esc)'],
  'top.escritorio': ['Escritorio', 'Desktop', 'Área de trabalho', 'Bureau', '桌面', 'डेस्कटॉप'],
  'top.atajos': ['Atajos', 'Shortcuts', 'Atalhos', 'Raccourcis', '快捷键', 'शॉर्टकट'],
  'top.buscar': ['Buscar', 'Search', 'Buscar', 'Rechercher', '搜索', 'खोजें'],
  'top.buscar.title': ['Buscar en el escritorio (Ctrl+K)', 'Search the desktop (Ctrl+K)', 'Buscar na área de trabalho (Ctrl+K)', 'Rechercher sur le bureau (Ctrl+K)', '搜索桌面（Ctrl+K）', 'डेस्कटॉप पर खोजें (Ctrl+K)'],
  'top.atajos.title': ['Atajos de teclado (Ctrl+Alt+K)', 'Keyboard shortcuts (Ctrl+Alt+K)', 'Atalhos de teclado (Ctrl+Alt+K)', 'Raccourcis clavier (Ctrl+Alt+K)', '键盘快捷键（Ctrl+Alt+K）', 'कीबोर्ड शॉर्टकट (Ctrl+Alt+K)'],
  'top.github.title': ['Actividad de GitHub (Ctrl+Alt+G)', 'GitHub activity (Ctrl+Alt+G)', 'Atividade do GitHub (Ctrl+Alt+G)', 'Activité GitHub (Ctrl+Alt+G)', 'GitHub 动态（Ctrl+Alt+G）', 'GitHub गतिविधि (Ctrl+Alt+G)'],
  'top.estado.title': ['Wi-Fi, sonido, tema y apagar', 'Wi-Fi, sound, theme and power off', 'Wi-Fi, som, tema e desligar', 'Wi-Fi, son, thème et arrêt', 'Wi-Fi、声音、主题和关机', 'Wi-Fi, ध्वनि, थीम और बंद करें'],
  'top.idioma.title': ['Idioma', 'Language', 'Idioma', 'Langue', '语言', 'भाषा'],
  'top.reloj.title': ['Ajustes del sistema', 'System settings', 'Configurações do sistema', 'Paramètres du système', '系统设置', 'सिस्टम सेटिंग्स'],
  'top.en-linea': ['en línea', 'online', 'online', 'en ligne', '在线', 'ऑनलाइन'],
  'vista.buscar': ['Escribe para buscar una app…', 'Type to search for an app…', 'Digite para buscar um app…', 'Tapez pour chercher une app…', '输入以搜索应用…', 'ऐप खोजने के लिए लिखें…'],
  'vista.buscar.aria': ['Buscar aplicaciones', 'Search apps', 'Buscar aplicativos', 'Rechercher des apps', '搜索应用', 'ऐप खोजें'],
  'vista.pie': ['Escribe para buscar · Flechas para moverte · Enter abre · Esc cierra', 'Type to search · Arrows to move · Enter opens · Esc closes', 'Digite para buscar · Setas para mover · Enter abre · Esc fecha', 'Tapez pour chercher · Flèches pour naviguer · Entrée ouvre · Échap ferme', '输入以搜索 · 方向键移动 · Enter 打开 · Esc 关闭', 'खोजने के लिए लिखें · तीर से चलें · Enter खोले · Esc बंद करे'],
  'vista.nada': ['Ninguna app ni proyecto coincide con la búsqueda.', 'No app or project matches your search.', 'Nenhum app ou projeto corresponde à busca.', 'Aucune app ni projet ne correspond à la recherche.', '没有应用或项目与搜索匹配。', 'कोई ऐप या प्रोजेक्ट इस खोज से मेल नहीं खाता।'],
  'vista.proyecto': ['proyecto', 'project', 'projeto', 'projet', '项目', 'प्रोजेक्ट'],
  'dock.abierta': ['(abierta)', '(open)', '(aberto)', '(ouvert)', '（已打开）', '(खुला)'],

  // Nombres de ventanas (los nombres de archivo se quedan igual en todos los idiomas)
  'app.proyectos': ['centro de software', 'software center', 'central de software', 'centre logiciel', '软件中心', 'सॉफ़्टवेयर केंद्र'],
  'app.navegador': ['navegador', 'browser', 'navegador', 'navigateur', '浏览器', 'ब्राउज़र'],
  'app.explorador': ['archivos', 'files', 'arquivos', 'fichiers', '文件', 'फ़ाइलें'],
  'app.buscaminas': ['buscaminas', 'minesweeper', 'campo minado', 'démineur', '扫雷', 'माइनस्वीपर'],
  'app.lienzo': ['lienzo', 'paint', 'tela', 'dessin', '画布', 'कैनवास'],
  'app.serpiente': ['serpiente', 'snake', 'cobra', 'serpent', '贪吃蛇', 'साँप'],
  'app.calculadora': ['calculadora', 'calculator', 'calculadora', 'calculatrice', '计算器', 'कैलकुलेटर'],
  'app.contacto': ['contacto.vcf', 'contact.vcf', 'contato.vcf', 'contact.vcf', 'contacto.vcf', 'contacto.vcf'],

  // Arranque
  'boot.titulo': ['Arranque de Matthew Garay OS', 'Matthew Garay OS startup', 'Inicialização do Matthew Garay OS', 'Démarrage de Matthew Garay OS', 'Matthew Garay OS 启动', 'Matthew Garay OS स्टार्टअप'],
  'boot.bienvenido': ['Bienvenido', 'Welcome', 'Bem-vindo', 'Bienvenue', '欢迎', 'स्वागत है'],
  'boot.rol': ['Ingeniero en Sistemas Computacionales · Auxiliar de soporte de TI', 'Computer Systems Engineer · IT support assistant', 'Engenheiro em Sistemas Computacionais · Assistente de suporte de TI', 'Ingénieur en systèmes informatiques · Assistant support informatique', '计算机系统工程师 · IT 支持助理', 'कंप्यूटर सिस्टम इंजीनियर · IT सपोर्ट सहायक'],
  'boot.paso.pantalla': ['Preparando la pantalla', 'Preparing the screen', 'Preparando a tela', "Préparation de l'écran", '正在准备屏幕', 'स्क्रीन तैयार की जा रही है'],
  'boot.paso.archivos': ['Montando archivos ({n} elementos)', 'Mounting files ({n} items)', 'Montando arquivos ({n} itens)', 'Montage des fichiers ({n} éléments)', '正在挂载文件（{n} 项）', 'फ़ाइलें माउंट हो रही हैं ({n} आइटम)'],
  'boot.paso.habilidades': ['Cargando habilidades ({n} grupos)', 'Loading skills ({n} groups)', 'Carregando habilidades ({n} grupos)', 'Chargement des compétences ({n} groupes)', '正在加载技能（{n} 组）', 'कौशल लोड हो रहे हैं ({n} समूह)'],
  'boot.paso.proyectos': ['Cargando proyectos ({n})', 'Loading projects ({n})', 'Carregando projetos ({n})', 'Chargement des projets ({n})', '正在加载项目（{n}）', 'प्रोजेक्ट लोड हो रहे हैं ({n})'],
  'boot.paso.github': ['Conectando con GitHub', 'Connecting to GitHub', 'Conectando ao GitHub', 'Connexion à GitHub', '正在连接 GitHub', 'GitHub से जुड़ा जा रहा है'],
  'boot.paso.escritorio': ['Abriendo el escritorio', 'Opening the desktop', 'Abrindo a área de trabalho', 'Ouverture du bureau', '正在打开桌面', 'डेस्कटॉप खोला जा रहा है'],
  'boot.nota.sin-respuesta': ['sin respuesta en 4 s, se continúa', 'no response in 4 s, continuing', 'sem resposta em 4 s, continuando', 'pas de réponse en 4 s, on continue', '4 秒内无响应，继续加载', '4 सेकंड में जवाब नहीं, आगे बढ़ रहे हैं'],
  'boot.nota.sin-datos': ['sin datos en vivo', 'no live data', 'sem dados ao vivo', 'pas de données en direct', '没有实时数据', 'लाइव डेटा उपलब्ध नहीं'],
  'boot.nota.repos': ['{r} repos · {c} commit(s) hoy', '{r} repos · {c} commit(s) today', '{r} repos · {c} commit(s) hoje', '{r} dépôts · {c} commit(s) aujourd’hui', '{r} 个仓库 · 今日 {c} 次提交', '{r} रिपॉज़िटरी · आज {c} कमिट'],
  'aviso.disponible': ['Matthew está disponible para trabajar', 'Matthew is available for work', 'Matthew está disponível para trabalhar', 'Matthew est disponible pour travailler', '马修目前可以接受工作', 'Matthew काम के लिए उपलब्ध है'],
  'aviso.pista': ['Consejo: escribe help en la terminal para explorar el sistema.', 'Tip: type help in the terminal to explore the system.', 'Dica: digite help no terminal para explorar o sistema.', 'Astuce : tapez help dans le terminal pour explorer le système.', '提示：在终端输入 help 即可探索系统。', 'सुझाव: सिस्टम देखने के लिए टर्मिनल में help लिखें।'],
  'aviso.pista.abrir': ['Abrir terminal', 'Open terminal', 'Abrir terminal', 'Ouvrir le terminal', '打开终端', 'टर्मिनल खोलें'],
  'aviso.contactar': ['Contactar', 'Contact', 'Contato', 'Contact', '联系', 'संपर्क करें'],

  // Sobre mí (sobre-mi.md)
  'sobre.rol': ['Ingeniero en Sistemas Computacionales', 'Computer Systems Engineer', 'Engenheiro em Sistemas Computacionais', 'Ingénieur en systèmes informatiques', '计算机系统工程师', 'कंप्यूटर सिस्टम इंजीनियर'],
  'sobre.lema': ['Desarrollo de software, soporte técnico e infraestructura: lo que construyo sale de resolver problemas reales.', 'Software development, IT support and infrastructure: what I build comes from solving real problems.', 'Desenvolvimento de software, suporte técnico e infraestrutura: o que construo nasce de resolver problemas reais.', 'Développement logiciel, support technique et infrastructure : ce que je construis naît de problèmes réels.', '软件开发、技术支持和基础设施：我构建的东西，都源于解决真实的问题。', 'सॉफ़्टवेयर विकास, तकनीकी सपोर्ट और इन्फ़्रास्ट्रक्चर: मैं जो बनाता हूँ, वह असली समस्याएँ सुलझाने से आता है।'],
  'sobre.disponible': ['Disponible (Tiempo completo / Freelance)', 'Available (Full-time / Freelance)', 'Disponível (Tempo integral / Freelance)', 'Disponible (Temps plein / Freelance)', '可接受工作（全职 / 自由职业）', 'उपलब्ध (पूर्णकालिक / फ़्रीलांस)'],
  'sobre.hire': ['(o escribe <b>hire</b> en la terminal)', '(or type <b>hire</b> in the terminal)', '(ou digite <b>hire</b> no terminal)', '(ou tapez <b>hire</b> dans le terminal)', '（或在终端输入 <b>hire</b>）', '(या टर्मिनल में <b>hire</b> लिखें)'],
  'sobre.ver': ['Ver proyectos', 'View projects', 'Ver projetos', 'Voir les projets', '查看项目', 'प्रोजेक्ट देखें'],
  'sobre.contactar': ['Contactar', 'Contact', 'Contato', 'Contact', '联系', 'संपर्क करें'],
  'sobre.estudia': ['formación', 'education', 'formação', 'formation', '学历', 'शिक्षा'],
  'sobre.estudia.valor': ['Ingeniería en Sistemas Computacionales', 'Computer Systems Engineering', 'Engenharia em Sistemas Computacionais', 'Ingénierie en systèmes informatiques', '计算机系统工程', 'कंप्यूटर सिस्टम इंजीनियरिंग'],
  'sobre.ubicacion': ['ubicación', 'location', 'localização', 'localisation', '位置', 'स्थान'],
  'sobre.perfil': ['Tengo un perfil híbrido: desarrollo software y soluciones web, doy soporte técnico, gestiono bases de datos y me ocupo de infraestructura. Muchos de mis proyectos nacen de problemas reales que veo en el día a día del soporte.', 'I have a hybrid profile: I develop software and web solutions, provide technical support, manage databases and look after infrastructure. Many of my projects start from real problems I see in day-to-day support.', 'Tenho um perfil híbrido: desenvolvo software e soluções web, presto suporte técnico, gerencio bancos de dados e cuido da infraestrutura. Muitos dos meus projetos nascem de problemas reais que vejo no dia a dia do suporte.', 'J’ai un profil hybride : je développe des logiciels et des solutions web, j’assure le support technique, je gère des bases de données et l’infrastructure. Beaucoup de mes projets naissent de problèmes réels rencontrés au quotidien.', '我是混合型人才：开发软件和网页解决方案，提供技术支持，管理数据库并负责基础设施。我的许多项目都源于支持工作中遇到的真实问题。', 'मैं एक हाइब्रिड प्रोफ़ाइल हूँ: सॉफ़्टवेयर और वेब समाधान विकसित करता हूँ, तकनीकी सपोर्ट देता हूँ, डेटाबेस संभालता हूँ और इन्फ़्रास्ट्रक्चर देखता हूँ। मेरे कई प्रोजेक्ट सपोर्ट के रोज़ के असली समस्याओं से शुरू हुए।'],
  'sobre.experiencia': ['Experiencia', 'Experience', 'Experiência', 'Expérience', '工作经历', 'अनुभव'],
  'sobre.puesto': ['Auxiliar de soporte de TI', 'IT support assistant', 'Assistente de suporte de TI', 'Assistant support informatique', 'IT 支持助理', 'IT सपोर्ट सहायक'],
  'sobre.puesto.1': ['Atiendo incidencias de usuarios: equipos, red, impresoras y cuentas.', 'I handle user tickets: computers, network, printers and accounts.', 'Atendo chamados de usuários: equipamentos, rede, impressoras e contas.', 'Je traite les demandes des utilisateurs : postes, réseau, imprimantes et comptes.', '处理用户故障：电脑、网络、打印机和账户。', 'उपयोगकर्ताओं की समस्याएँ सुलझाना: कंप्यूटर, नेटवर्क, प्रिंटर और खाते।'],
  'sobre.puesto.2': ['Gestiono bases de datos e infraestructura, y convierto las tareas repetidas del soporte en herramientas propias como el instalador de Office.', 'I manage databases and infrastructure, and turn repetitive support tasks into my own tools, like the Office installer.', 'Gerencio bancos de dados e infraestrutura, e transformo tarefas repetitivas do suporte em ferramentas próprias, como o instalador do Office.', 'Je gère des bases de données et l’infrastructure, et je transforme les tâches répétitives du support en outils maison, comme l’installeur d’Office.', '管理数据库和基础设施，并把重复的支持工作转化为自研工具，例如 Office 安装器。', 'डेटाबेस और इन्फ़्रास्ट्रक्चर संभालना, और दोहराए जाने वाले सपोर्ट कामों को अपने टूल में बदलना, जैसे Office इंस्टॉलर।'],
  'sobre.stack': ['Stack', 'Stack', 'Stack', 'Stack', '技术栈', 'स्टैक'],
  'sobre.stack.principal': ['Principal', 'Core', 'Principal', 'Principal', '主要', 'मुख्य'],
  'sobre.stack.secundario': ['Secundario / soporte', 'Secondary / support', 'Secundário / suporte', 'Secondaire / support', '次要 / 支持', 'सहायक / सपोर्ट'],

  // Contacto y formulario
  'contacto.intro': ['¿Tienes un proyecto o una vacante? Escríbeme. Para ver disponibilidad en la terminal, escribe <b>hire</b>.', 'Do you have a project or a job opening? Write to me. To see my availability in the terminal, type <b>hire</b>.', 'Tem um projeto ou uma vaga? Escreva para mim. Para ver a disponibilidade no terminal, digite <b>hire</b>.', 'Un projet ou un poste à pourvoir ? Écrivez-moi. Pour voir ma disponibilité dans le terminal, tapez <b>hire</b>.', '有项目或职位吗？请写信给我。想在终端查看可接受工作的情况，请输入 <b>hire</b>。', 'प्रोजेक्ट या नौकरी का अवसर है? मुझे लिखें। टर्मिनल में उपलब्धता देखने के लिए <b>hire</b> लिखें।'],
  'contacto.correo': ['correo', 'email', 'correio', 'courriel', '邮箱', 'ईमेल'],
  'contacto.telefono': ['teléfono', 'phone', 'telefone', 'téléphone', '电话', 'फ़ोन'],
  'form.nombre': ['Nombre', 'Name', 'Nome', 'Nom', '姓名', 'नाम'],
  'form.correo-remitente': ['Tu correo', 'Your email', 'Seu e-mail', 'Votre e-mail', '你的邮箱', 'आपका ईमेल'],
  'form.tipo': ['Tipo de consulta', 'Type of inquiry', 'Tipo de consulta', 'Type de demande', '咨询类型', 'पूछताछ का प्रकार'],
  'form.tipo.soporte': ['Soporte TI', 'IT support', 'Suporte de TI', 'Support informatique', 'IT 支持', 'IT सपोर्ट'],
  'form.tipo.desarrollo': ['Desarrollo de software', 'Software development', 'Desenvolvimento de software', 'Développement logiciel', '软件开发', 'सॉफ़्टवेयर विकास'],
  'form.tipo.vacante': ['Vacante', 'Job opening', 'Vaga de emprego', 'Poste à pourvoir', '职位', 'नौकरी'],
  'form.tipo.freelance': ['Freelance', 'Freelance', 'Freelance', 'Freelance', '自由职业', 'फ़्रीलांस'],
  'form.mensaje': ['Mensaje', 'Message', 'Mensagem', 'Message', '消息', 'संदेश'],
  'form.correo-invalido': ['Escribe un correo válido.', 'Enter a valid email address.', 'Digite um e-mail válido.', 'Saisissez une adresse e-mail valide.', '请输入有效的邮箱。', 'मान्य ईमेल लिखें।'],
  'form.nota': ['No se guarda nada en este sitio: tu app de correo abre el mensaje listo y tú decides enviarlo.', 'Nothing is stored on this site: your email app opens with the message ready and you decide to send it.', 'Nada é guardado neste site: seu app de e-mail abre a mensagem pronta e você decide enviá-la.', 'Rien n’est enregistré sur ce site : votre messagerie ouvre le message prêt et vous décidez de l’envoyer.', '此网站不保存任何内容：你的邮件应用会打开已写好的消息，由你决定是否发送。', 'इस साइट पर कुछ भी सहेजा नहीं जाता: आपका ईमेल ऐप संदेश तैयार करके खोलेगा, भेजना आप तय करेंगे।'],
  'form.paso': ['Paso {n} de {t}', 'Step {n} of {t}', 'Passo {n} de {t}', 'Étape {n} sur {t}', '第 {n} 步，共 {t} 步', 'चरण {n} / {t}'],
  'form.p1': ['¿Cómo te llamas?', 'What’s your name?', 'Qual é o seu nome?', 'Comment vous appelez-vous ?', '你叫什么名字？', 'आपका नाम क्या है?'],
  'form.p2': ['¿En qué te puedo ayudar?', 'How can I help you?', 'Em que posso ajudar?', 'En quoi puis-je vous aider ?', '我能帮你什么？', 'मैं आपकी किस तरह मदद कर सकता हूँ?'],
  'form.p3': ['Cuéntame más', 'Tell me more', 'Conte-me mais', 'Dites-m’en plus', '跟我说说详情', 'और बताइए'],
  'form.ph.nombre': ['Tu nombre', 'Your name', 'Seu nome', 'Votre nom', '你的名字', 'आपका नाम'],
  'form.ph.correo': ['tu@correo.com', 'you@email.com', 'seu@email.com', 'vous@email.com', 'tu@correo.com', 'tu@correo.com'],
  'form.ph.mensaje': ['Cuéntame tu proyecto, vacante o duda…', 'Tell me about your project, job or question…', 'Conte sobre seu projeto, vaga ou dúvida…', 'Parlez-moi de votre projet, poste ou question…', '介绍一下你的项目、职位或问题…', 'अपने प्रोजेक्ट, नौकरी या सवाल के बारे में बताएँ…'],
  'form.siguiente': ['Siguiente', 'Next', 'Próximo', 'Suivant', '下一步', 'आगे'],
  'form.atras': ['Atrás', 'Back', 'Voltar', 'Retour', '返回', 'पीछे'],
  'form.enviar-correo': ['Abrir correo y enviar', 'Open email and send', 'Abrir e-mail e enviar', 'Ouvrir l’e-mail et envoyer', '打开邮箱并发送', 'ईमेल खोलें और भेजें'],
  'form.r.de': ['De', 'From', 'De', 'De', '发件人', 'से'],
  'form.r.tema': ['Tema', 'Topic', 'Assunto', 'Sujet', '主题', 'विषय'],
  'form.aviso-paso': ['Completa este paso para continuar.', 'Complete this step to continue.', 'Preencha este passo para continuar.', 'Remplissez cette étape pour continuer.', '请完成此步骤后继续。', 'आगे बढ़ने के लिए यह चरण पूरा करें।'],
  'form.listo': ['Listo. Tu app de correo debería abrirse con el mensaje: solo falta pulsar Enviar.', 'Done. Your email app should open with the message: just press Send.', 'Pronto. Seu app de e-mail deve abrir com a mensagem: falta só clicar em Enviar.', 'C’est prêt. Votre messagerie devrait s’ouvrir avec le message : il ne reste plus qu’à cliquer sur Envoyer.', '完成。你的邮件应用应该会打开并带有这条消息，只需按发送即可。', 'हो गया। आपका ईमेल ऐप संदेश के साथ खुलना चाहिए: बस भेजें दबाएँ।'],
  'form.otro': ['Escribir otro mensaje', 'Write another message', 'Escrever outra mensagem', 'Écrire un autre message', '写另一条消息', 'एक और संदेश लिखें'],
  'form.vcard': ['Descargar tarjeta (.vcf)', 'Download contact card (.vcf)', 'Baixar cartão de contato (.vcf)', 'Télécharger la carte de contact (.vcf)', '下载名片（.vcf）', 'कार्ड डाउनलोड करें (.vcf)'],

  // Explorador de archivos
  'exp.atras': ['Atrás', 'Back', 'Voltar', 'Retour', '返回', 'पीछे'],
  'exp.arriba': ['Subir a la carpeta de arriba', 'Up one folder', 'Subir uma pasta', 'Dossier parent', '上一级文件夹', 'ऊपर के फ़ोल्डर पर जाएँ'],
  'exp.acceso': ['Accesos rápidos', 'Quick access', 'Acesso rápido', 'Accès rapides', '快速访问', 'त्वरित पहुँच'],
  'exp.vacia': ['Esta carpeta está vacía.', 'This folder is empty.', 'Esta pasta está vazia.', 'Ce dossier est vide.', '此文件夹为空。', 'यह फ़ोल्डर खाली है।'],
  'exp.elemento': ['elemento', 'item', 'item', 'élément', '项', 'आइटम'],
  'exp.elementos': ['elementos', 'items', 'itens', 'éléments', '项', 'आइटम'],
  'exp.doble': ['Doble clic o Enter para abrir.', 'Double-click or press Enter to open.', 'Clique duplo ou Enter para abrir.', 'Double-cliquez ou appuyez sur Entrée pour ouvrir.', '双击或按 Enter 打开。', 'खोलने के लिए डबल क्लिक करें या Enter दबाएँ।'],
  'exp.tipo': ['tipo', 'type', 'tipo', 'type', '类型', 'प्रकार'],
  'exp.contiene': ['contiene', 'contains', 'contém', 'contient', '包含', 'में'],
  'exp.abre': ['abre', 'opens', 'abre', 'ouvre', '打开', 'खोलता है'],
  'exp.tipo.carpeta': ['Carpeta', 'Folder', 'Pasta', 'Dossier', '文件夹', 'फ़ोल्डर'],
  'exp.tipo.proyecto': ['Proyecto', 'Project', 'Projeto', 'Projet', '项目', 'प्रोजेक्ट'],
  'exp.tipo.texto': ['Texto', 'Text', 'Texto', 'Texte', '文本', 'टेक्स्ट'],
  'exp.tipo.accion': ['Acción', 'Action', 'Ação', 'Action', '操作', 'क्रिया'],
  'exp.tipo.programa': ['Programa', 'Program', 'Programa', 'Programme', '程序', 'प्रोग्राम'],
  'exp.tipo.documento': ['Documento', 'Document', 'Documento', 'Document', '文档', 'दस्तावेज़'],
  'exp.abre.ficha': ['su ficha en el centro de software', 'its page in the software center', 'sua ficha na central de software', 'sa fiche dans le centre logiciel', '其在软件中心的详情页', 'सॉफ़्टवेयर केंद्र में इसका विवरण'],
  'exp.abre.cat': ['la terminal con cat', 'the terminal with cat', 'o terminal com cat', 'le terminal avec cat', '终端中的 cat', 'टर्मिनल में cat'],
  'exp.abre.ventana': ['una ventana', 'a window', 'uma janela', 'une fenêtre', '一个窗口', 'एक विंडो'],
  'exp.accion.vcard': ['descarga una tarjeta de contacto', 'downloads a contact card', 'baixa um cartão de contato', 'télécharge une carte de contact', '下载一张联系人名片', 'एक संपर्क कार्ड डाउनलोड करता है'],

  // Centro de software
  'res.supportly': ['Ayudar a alguien con su PC sin cuentas, sin servidor propio y sin abrir puertos.', 'Help someone with their PC without accounts, a server of your own or open ports.', 'Ajudar alguém com o PC sem contas, sem servidor próprio e sem abrir portas.', 'Aider quelqu’un sur son PC sans compte, sans serveur propre et sans ouvrir de ports.', '无需账号、自建服务器或开放端口，即可远程帮助他人处理电脑。', 'बिना खाते, अपने सर्वर या खुले पोर्ट के, किसी की Windows PC में मदद करें।'],
  'proy.supportly': ['Soporte remoto para Windows, gratuito y de código abierto: un código, una contraseña y conexión directa.', 'Free, open-source remote support for Windows: one code, one password and a direct connection.', 'Suporte remoto gratuito e de código aberto para Windows: um código, uma senha e conexão direta.', 'Support à distance gratuit et open source pour Windows : un code, un mot de passe et une connexion directe.', '免费开源的 Windows 远程协助：一个代码、一个密码，直连。', 'Windows के लिए मुफ़्त, ओपन-सोर्स रिमोट सहायता: एक कोड, एक पासवर्ड और सीधा कनेक्शन।'],
  'caso.supportly.problema': ['Ayudar a alguien a distancia no debería exigir cuentas, pagos ni confiar la contraseña a un servidor.', 'Helping someone remotely should not require accounts, payments or trusting a server with the password.', 'Ajudar alguém à distância não deveria exigir contas, pagamentos nem confiar a senha a um servidor.', 'Aider quelqu’un à distance ne devrait pas exiger de comptes, de paiements ni confier le mot de passe à un serveur.', '远程帮助他人不应要求账号、付费，也不应把密码交给服务器。', 'किसी की दूर से मदद के लिए खाते, भुगतान या पासवर्ड किसी सर्वर को सौंपने की ज़रूरत नहीं होनी चाहिए।'],
  'caso.supportly.solucion': ['Una app de escritorio en Rust y Tauri: quien recibe la ayuda dicta un código de 9 números y una contraseña de 6 caracteres. La contraseña nunca viaja: ambos equipos usan SPAKE2 para acordar una clave, y el servidor de señalización no puede suplantar a ninguno.', 'A desktop app in Rust and Tauri: the person getting help reads out a 9-digit code and a 6-character password. The password never travels: both machines use SPAKE2 to agree on a key, and the signaling server cannot impersonate either side.', 'Um app de desktop em Rust e Tauri: quem recebe a ajuda dita um código de 9 números e uma senha de 6 caracteres. A senha nunca viaja: os dois computadores usam SPAKE2 para acordar uma chave, e o servidor de sinalização não consegue se passar por nenhum dos lados.', 'Une application de bureau en Rust et Tauri : la personne qui reçoit l’aide dicte un code de 9 chiffres et un mot de passe de 6 caractères. Le mot de passe ne voyage jamais : les deux machines utilisent SPAKE2 pour s’accorder sur une clé, et le serveur de signalisation ne peut usurper aucune des deux parties.', '一个用 Rust 和 Tauri 开发的桌面应用：接受帮助的人告知 9 位数字代码和 6 位字符密码。密码从不传输：两台电脑使用 SPAKE2 协商密钥，信令服务器也无法冒充任何一方。', 'Rust और Tauri में बना डेस्कटॉप ऐप: मदद पाने वाला 9 अंकों का कोड और 6 अक्षरों का पासवर्ड बताता है। पासवर्ड कभी नहीं भेजा जाता: दोनों कंप्यूटर SPAKE2 से एक कुंजी तय करते हैं, और सिग्नलिंग सर्वर किसी एक की नकल नहीं कर सकता।'],
  'caso.supportly.resultado': ['Instalador de unos 1,7 MB, sin cuentas ni telemetría. Durante la sesión, quien recibe la ayuda puede quitar o devolver permisos, chatear y enviar archivos de hasta 300 MB. Código abierto con licencia MIT.', 'An installer of about 1.7 MB, with no accounts or telemetry. During the session, the person being helped can revoke or restore permissions, chat, and send files of up to 300 MB. Open source under the MIT license.', 'Instalador de cerca de 1,7 MB, sem contas nem telemetria. Durante a sessão, quem recebe a ajuda pode remover ou devolver permissões, conversar e enviar arquivos de até 300 MB. Código aberto com licença MIT.', 'Un installeur d’environ 1,7 Mo, sans compte ni télémétrie. Pendant la session, la personne aidée peut retirer ou rendre des autorisations, discuter et recevoir des fichiers de 300 Mo maximum. Code ouvert sous licence MIT.', '安装包约 1.7 MB，无账号、无遥测。会话期间，接受帮助的人可以撤销或恢复权限、聊天，并接收最大 300 MB 的文件。开源，采用 MIT 许可证。', 'लगभग 1.7 MB का इंस्टॉलर, बिना खाते और बिना टेलीमेट्री के। सत्र के दौरान मदद पाने वाला अनुमतियाँ हटा या लौटा सकता है, चैट कर सकता है और 300 MB तक की फ़ाइलें भेज सकता है। MIT लाइसेंस के तहत ओपन सोर्स।'],
  'res.rutas-cdmx': ['Planear un viaje en transporte público de la CDMX, incluso sin señal.', 'Plan a public transit trip in Mexico City, even without signal.', 'Planejar uma viagem de transporte público na CDMX, mesmo sem sinal.', 'Planifier un trajet en transports publics à Mexico, même sans réseau.', '规划墨西哥城公共交通出行，即使没有信号也能使用。', 'मेक्सिको सिटी में सार्वजनिक परिवहन से यात्रा की योजना बनाएँ, बिना सिग्नल के भी।'],
  'proy.rutas-cdmx': ['App para Android e iOS que planea viajes en Metro, Metrobús, Trolebús, Tren Ligero y más, y funciona sin conexión.', 'Android and iOS app that plans trips on the Metro, Metrobús, trolleybus, Tren Ligero and more, and works offline.', 'App para Android e iOS que planeja viagens no Metrô, Metrobús, trólebus, Tren Ligero e mais, e funciona offline.', 'Application Android et iOS qui planifie les trajets en métro, Metrobús, trolleybus, Tren Ligero et plus, hors ligne.', '适用于 Android 和 iOS 的应用，可规划地铁、Metrobús、无轨电车、Tren Ligero 等出行，并支持离线使用。', 'Android और iOS ऐप जो Metro, Metrobús, ट्रॉलीबस, Tren Ligero आदि पर यात्रा की योजना बनाता है और ऑफ़लाइन चलता है।'],
  'caso.rutas-cdmx.problema': ['Moverse por la Ciudad de México implica combinar varias redes, líneas y transbordos, y muchas veces no hay señal para consultar un mapa.', 'Getting around Mexico City means combining several networks, lines and transfers, and often there is no signal to check a map.', 'Moverse pela Cidade do México exige combinar várias redes, linhas e baldeações, e muitas vezes não há sinal para consultar um mapa.', 'Se déplacer à Mexico implique de combiner plusieurs réseaux, lignes et correspondances, et souvent il n’y a pas de réseau pour consulter une carte.', '在墨西哥城出行需要组合多个路网、线路和换乘，而且常常没有信号来查看地图。', 'मेक्सिको सिटी में घूमने के लिए कई नेटवर्क, लाइनें और बदलाव जोड़ने पड़ते हैं, और अक्सर नक्शा देखने के लिए सिग्नल नहीं होता।'],
  'caso.rutas-cdmx.solucion': ['Calcula las rutas en el teléfono: hasta 3 alternativas con caminata, esperas, transbordos y tarifa, con mapa o esquema sin conexión. Casa, Trabajo y recientes se guardan solo en el teléfono.', 'Routes are calculated on the phone: up to 3 options with walking, waits, transfers and fare, with a map or an offline diagram. Home, Work and recent places are stored only on the phone.', 'Calcula as rotas no celular: até 3 alternativas com caminhada, esperas, baldeações e tarifa, com mapa ou esquema offline. Casa, Trabalho e recentes ficam salvos só no celular.', 'Les itinéraires sont calculés sur le téléphone : jusqu’à 3 options avec marche, attentes, correspondances et tarif, avec une carte ou un schéma hors ligne. Domicile, Travail et récents restent uniquement sur le téléphone.', '在手机上计算路线：最多 3 个方案，包括步行、等待、换乘和票价，可使用地图或离线示意图。家、工作和最近位置只保存在手机上。', 'रूट फ़ोन पर ही निकाले जाते हैं: पैदल चलना, इंतज़ार, बदलाव और किराए के साथ अधिकतम 3 विकल्प, नक्शे या ऑफ़लाइन आरेख के साथ। घर, काम और हाल की जगहें केवल फ़ोन में सहेजी जाती हैं।'],
  'caso.rutas-cdmx.resultado': ['Sin cuentas ni analítica. Cubre Metro, Metrobús, Trolebús, Tren Ligero, Cablebús, RTP, Tren Suburbano, Tren Interurbano, Mexibús y Mexicable, con búsqueda tolerante a acentos y errores de dedo. Es un proyecto independiente, sin afiliación con el Gobierno de la Ciudad de México ni con los operadores.', 'No accounts or analytics. Covers the Metro, Metrobús, trolleybus, Tren Ligero, Cablebús, RTP, Tren Suburbano, Tren Interurbano, Mexibús and Mexicable, with search that tolerates accents and typos. It is an independent project, not affiliated with the Mexico City Government or any operator.', 'Sem contas nem analítica. Cobre Metrô, Metrobús, trólebus, Tren Ligero, Cablebús, RTP, Tren Suburbano, Tren Interurbano, Mexibús e Mexicable, com busca que tolera acentos e erros de digitação. É um projeto independente, sem vínculo com o Governo da Cidade do México nem com os operadores.', 'Sans compte ni analytique. Couvre le métro, le Metrobús, le trolleybus, le Tren Ligero, le Cablebús, le RTP, le Tren Suburbano, le Tren Interurbano, le Mexibús et le Mexicable, avec une recherche tolérante aux accents et aux fautes de frappe. Projet indépendant, sans lien avec le gouvernement de Mexico ni avec les opérateurs.', '无账号、无分析统计。覆盖地铁、Metrobús、无轨电车、Tren Ligero、Cablebús、RTP、Tren Suburbano、Tren Interurbano、Mexibús 和 Mexicable，搜索可容忍重音和打字错误。这是一个独立项目，与墨西哥城政府及任何运营商无关。', 'कोई खाता या एनालिटिक्स नहीं। Metro, Metrobús, ट्रॉलीबस, Tren Ligero, Cablebús, RTP, Tren Suburbano, Tren Interurbano, Mexibús और Mexicable को कवर करता है, खोज लहजों और टाइपिंग की गलतियों को सहन करती है। यह एक स्वतंत्र प्रोजेक्ट है, मेक्सिको सिटी सरकार या किसी ऑपरेटर से संबद्ध नहीं।'],
  'res.price-signal': ['Saber cuándo baja un precio sin revisar cada tienda a mano.', 'Know when a price drops without checking each store by hand.', 'Saber quando um preço cai sem conferir cada loja manualmente.', 'Savoir quand un prix baisse sans vérifier chaque boutique à la main.', '无需逐个手动查看商店，就能知道价格何时下降。', 'हर दुकान को हाथ से देखे बिना जानें कि कीमत कब घटती है।'],
  'proy.price-signal': ['Extensión de Chrome y bot en GitHub Actions que siguen precios, guardan su historial y avisan al llegar a tu precio.', 'Chrome extension and GitHub Actions bot that track prices, keep their history and alert you when they reach your target.', 'Extensão do Chrome e bot no GitHub Actions que acompanham preços, guardam o histórico e avisam ao chegar ao seu alvo.', 'Extension Chrome et bot GitHub Actions qui suivent les prix, gardent l’historique et vous alertent à votre seuil.', 'Chrome 扩展和 GitHub Actions 机器人：追踪价格、保存历史，并在达到目标价时提醒。', 'Chrome एक्सटेंशन और GitHub Actions बॉट जो कीमतें ट्रैक करते हैं, इतिहास रखते हैं और आपकी लक्ष्य कीमत पर सूचना देते हैं।'],
  'caso.price-signal.problema': ['Comparar precios entre tiendas exige abrir cada una, recordar cuánto costaba antes y calcular el total con envío e impuestos.', 'Comparing prices across stores means opening each one, remembering what it cost before and working out the total with shipping and taxes.', 'Comparar preços entre lojas exige abrir cada uma, lembrar quanto custava antes e calcular o total com frete e impostos.', 'Comparer les prix entre boutiques oblige à ouvrir chacune, à se souvenir du prix d’avant et à calculer le total avec livraison et taxes.', '比较各商店的价格需要逐个打开、记住之前的价格，并算出含运费和税费的总价。', 'दुकानों के बीच कीमतें तुलना करने के लिए हर दुकान खोलनी पड़ती है, पहले की कीमत याद रखनी पड़ती है और शिपिंग व करों के साथ कुल राशि निकालनी पड़ती है।'],
  'caso.price-signal.solucion': ['Sigues productos pegando su enlace. La extensión guarda el historial, muestra mínimo y promedio, calcula el costo total y avisa al bajar a tu precio objetivo. Un bot revisa las URLs exactas cada 3 horas en GitHub Actions y respeta robots.txt.', 'You track products by pasting their link. The extension keeps the history, shows the minimum and average, calculates the total cost and alerts you when the price reaches your target. A bot checks the exact URLs every 3 hours on GitHub Actions and respects robots.txt.', 'Você acompanha produtos colando o link. A extensão guarda o histórico, mostra o mínimo e a média, calcula o custo total e avisa quando o preço chega ao seu alvo. Um bot verifica as URLs exatas a cada 3 horas no GitHub Actions e respeita o robots.txt.', 'Vous suivez des produits en collant leur lien. L’extension garde l’historique, affiche le minimum et la moyenne, calcule le coût total et vous prévient quand le prix atteint votre seuil. Un bot vérifie les URL exactes toutes les 3 heures sur GitHub Actions et respecte robots.txt.', '粘贴商品链接即可追踪。扩展会保存历史、显示最低价和平均价、计算总成本，并在价格达到目标时提醒你。机器人每 3 小时在 GitHub Actions 上检查指定 URL，并遵守 robots.txt。', 'उत्पाद का लिंक चिपकाकर आप उन्हें ट्रैक करते हैं। एक्सटेंशन इतिहास रखता है, न्यूनतम और औसत दिखाता है, कुल लागत निकालता है और कीमत आपकी लक्ष्य राशि पर पहुँचने पर सूचना देता है। एक बॉट हर 3 घंटे में GitHub Actions पर सटीक URL जाँचता है और robots.txt का पालन करता है।'],
  'caso.price-signal.resultado': ['Exporta a CSV y guarda respaldos en JSON. Recomienda la tienda más barata entre las que sigues y marca como bloqueado un producto cuya tienda pide inicio de sesión o captcha. Amazon queda fuera por sus términos de uso.', 'Exports to CSV and saves JSON backups. Recommends the cheapest store among those you follow and marks a product as blocked when its store asks for login or a captcha. Amazon is excluded because of its terms of use.', 'Exporta para CSV e guarda backups em JSON. Recomenda a loja mais barata entre as que você acompanha e marca como bloqueado um produto cuja loja pede login ou captcha. A Amazon fica de fora por seus termos de uso.', 'Exporte en CSV et sauvegarde en JSON. Recommande la boutique la moins chère parmi celles que vous suivez, et marque un produit comme bloqué lorsque sa boutique demande une connexion ou un captcha. Amazon est exclu en raison de ses conditions d’utilisation.', '可导出 CSV 并保存 JSON 备份。在你关注的商店中推荐最便宜的一家；当商店要求登录或验证码时，将该商品标记为已阻止。亚马逊因其使用条款而被排除。', 'CSV में निर्यात और JSON बैकअप। आपकी ट्रैक की गई दुकानों में सबसे सस्ती दुकान सुझाता है, और जब दुकान लॉगिन या कैप्चा माँगे तो उत्पाद को अवरुद्ध चिह्नित करता है। Amazon उसकी उपयोग शर्तों के कारण बाहर है।'],
  'app.vivo': ['Vista en vivo', 'Live preview', 'Visualização ao vivo', 'Aperçu en direct', '实时预览', 'लाइव पूर्वावलोकन'],
  'app.resumen': ['Resumen para reclutadores', 'Recruiter summary', 'Resumo para recrutadores', 'Résumé pour les recruteurs', '招聘者摘要', 'भर्ती करने वालों के लिए सारांश'],
  'escritorio.resumen': ['Resumen para reclutadores', 'Recruiter summary', 'Resumo para recrutadores', 'Résumé pour les recruteurs', '招聘者摘要', 'भर्ती करने वालों के लिए सारांश'],
  'centro.probar': ['Probar aquí', 'Try it here', 'Testar aqui', 'Essayer ici', '在这里试用', 'यहाँ आज़माएँ'],
  'resumen.stack': ['Stack', 'Stack', 'Stack', 'Stack', '技术栈', 'स्टैक'],
  'resumen.proyectos': ['Proyectos destacados', 'Featured projects', 'Projetos em destaque', 'Projets phares', '精选项目', 'चुनिंदा प्रोजेक्ट'],
  'resumen.contacto': ['Contacto', 'Contact', 'Contato', 'Contact', '联系', 'संपर्क'],
  'resumen.cv': ['Descargar CV', 'Download CV', 'Baixar CV', 'Télécharger le CV', '下载简历', 'CV डाउनलोड करें'],
  'recorrido.1': ['Estas son tus apps. Haz clic en una para abrirla.', 'These are your apps. Click one to open it.', 'Estes são seus apps. Clique em um para abri-lo.', 'Voici vos applications. Cliquez sur l’une d’elles pour l’ouvrir.', '这些是你的应用。点击即可打开。', 'ये आपके ऐप्स हैं। खोलने के लिए किसी एक पर क्लिक करें।'],
  'recorrido.2': ['Busca proyectos, apps y archivos con Buscar o Ctrl+K.', 'Search projects, apps and files with Search or Ctrl+K.', 'Busque projetos, apps e arquivos com Buscar ou Ctrl+K.', 'Recherchez projets, applications et fichiers avec Rechercher ou Ctrl+K.', '使用“搜索”或 Ctrl+K 查找项目、应用和文件。', 'प्रोजेक्ट, ऐप्स और फ़ाइलें खोजने के लिए खोजें या Ctrl+K दबाएँ।'],
  'recorrido.3': ['El centro de software tiene cada proyecto con su ficha y, en varios, una vista en vivo.', 'The software center has every project with its card and, for several, a live preview.', 'O centro de software tem cada projeto com sua ficha e, em vários, uma visualização ao vivo.', 'Le centre de logiciels présente chaque projet avec sa fiche et, pour plusieurs, un aperçu en direct.', '软件中心展示每个项目的详情，多数还提供实时预览。', 'सॉफ़्टवेयर केंद्र में हर प्रोजेक्ट की जानकारी है, और कई में लाइव पूर्वावलोकन भी।'],
  'recorrido.4': ['Escribe help en la terminal para ver lo que puedes hacer.', 'Type help in the terminal to see what you can do.', 'Digite help no terminal para ver o que você pode fazer.', 'Tapez help dans le terminal pour voir ce que vous pouvez faire.', '在终端输入 help，查看可以做什么。', 'क्या-क्या कर सकते हैं, यह देखने के लिए टर्मिनल में help लिखें।'],
  'recorrido.siguiente': ['Siguiente', 'Next', 'Próximo', 'Suivant', '下一步', 'अगला'],
  'recorrido.saltar': ['Saltar', 'Skip', 'Pular', 'Passer', '跳过', 'छोड़ें'],
  'recorrido.listo': ['Listo', 'Done', 'Pronto', 'Terminé', '完成', 'हो गया'],
  'centro.intro': ['{n} proyectos públicos. Cada ficha dice qué resuelve, con qué está hecho y dónde verlo.', '{n} public projects. Each card says what it solves, what it is built with and where to see it.', '{n} projetos públicos. Cada ficha diz o que resolve, com o que foi feito e onde ver.', '{n} projets publics. Chaque fiche indique le problème résolu, les technologies utilisées et où le voir.', '{n} 个公开项目。每张卡片说明它解决什么问题、使用什么技术，以及在哪里查看。', '{n} सार्वजनिक प्रोजेक्ट। हर कार्ड बताता है कि यह क्या हल करता है, किससे बना है और कहाँ देखें।'],
  'centro.destacadas': ['Destacadas', 'Featured', 'Destaques', 'À la une', '精选', 'विशेष'],
  'centro.mas': ['Más proyectos', 'More projects', 'Mais projetos', 'Autres projets', '更多项目', 'और प्रोजेक्ट'],
  'centro.problema': ['Problema que resuelve:', 'Problem it solves:', 'Problema que resolve:', 'Problème résolu :', '解决的问题：', 'यह किस समस्या को हल करता है:'],
  'centro.stack': ['Stack técnico:', 'Tech stack:', 'Stack técnica:', 'Stack technique :', '技术栈：', 'तकनीकी स्टैक:'],
  'centro.codigo': ['Código en GitHub', 'Code on GitHub', 'Código no GitHub', 'Code sur GitHub', 'GitHub 上的代码', 'GitHub पर कोड'],
  'centro.demo': ['Demo', 'Demo', 'Demo', 'Démo', '演示', 'डेमो'],
  'centro.detalle': ['Ver detalle', 'View details', 'Ver detalhes', 'Voir le détail', '查看详情', 'विवरण देखें'],
  'centro.volver': ['‹ Todos los proyectos', '‹ All projects', '‹ Todos os projetos', '‹ Tous les projets', '‹ 所有项目', '‹ सभी प्रोजेक्ट'],
  'centro.desde': ['desde', 'since', 'desde', 'depuis', '自', 'से'],
  'centro.caso.problema': ['problema', 'problem', 'problema', 'problème', '问题', 'समस्या'],
  'centro.caso.solucion': ['solución', 'solution', 'solução', 'solution', '解决方案', 'समाधान'],
  'centro.caso.resultado': ['resultado', 'result', 'resultado', 'résultat', '结果', 'परिणाम'],
  'centro.mas-en': ['Más en', 'More at', 'Mais em', 'Plus sur', '更多内容见', 'और देखें'],
  'proy.WeftScan': ['Escáner de red y auditoría de seguridad para Windows: descubre dispositivos, puertos abiertos y riesgos.', 'Network scanner and security audit for Windows: finds devices, open ports and risks.', 'Scanner de rede e auditoria de segurança para Windows: descobre dispositivos, portas abertas e riscos.', 'Scanner réseau et audit de sécurité pour Windows : découvre les appareils, les ports ouverts et les risques.', '为 Windows 开发的网络扫描器和安全审计工具：发现设备、开放端口和风险。', 'Windows के लिए नेटवर्क स्कैनर और सुरक्षा ऑडिट: डिवाइस, खुले पोर्ट और जोखिम खोजें।'],
  'proy.simulador-terminal': ['Simulador web de CMD, PowerShell y Linux para practicar sin tocar tu equipo.', 'Web simulator of CMD, PowerShell and Linux to practice without touching your computer.', 'Simulador web de CMD, PowerShell e Linux para praticar sem mexer no seu computador.', 'Simulateur web de CMD, PowerShell et Linux pour s’entraîner sans toucher à votre ordinateur.', '用于练习的网页版 CMD、PowerShell 和 Linux 模拟器，无需改动你的电脑。', 'अभ्यास के लिए CMD, PowerShell और Linux का वेब सिम्युलेटर, आपके कंप्यूटर को छुए बिना।'],
  'proy.Microsoft-Office-Installer': ['Instala Office LTSC 2024, 2021, 2019 y 2016 en Windows con un solo comando de PowerShell.', 'Installs Office LTSC 2024, 2021, 2019 and 2016 on Windows with one PowerShell command.', 'Instala o Office LTSC 2024, 2021, 2019 e 2016 no Windows com um único comando do PowerShell.', 'Installe Office LTSC 2024, 2021, 2019 et 2016 sous Windows avec une seule commande PowerShell.', '只需一条 PowerShell 命令即可在 Windows 上安装 Office LTSC 2024、2021、2019 和 2016。', 'Windows पर Office LTSC 2024, 2021, 2019 और 2016 एक PowerShell कमांड से इंस्टॉल करें।'],
  'proy.SIDE-B': ['Lo que suena en Windows, convertido en CD, cassette o tocadiscos 3D en el escritorio.', 'What plays on Windows, turned into a CD, cassette or 3D turntable on the desktop.', 'O que toca no Windows, transformado em CD, fita cassete ou toca-discos 3D na área de trabalho.', 'Ce qui joue sous Windows, transformé en CD, cassette ou platine 3D sur le bureau.', '把 Windows 上的声音变成桌面上的 CD、磁带或 3D 唱机。', 'Windows की आवाज़ को डेस्कटॉप पर CD, कैसेट या 3D टर्नटेबल में बदलें।'],
  'proy.MG-Toolkit': ['Herramientas de limpieza, optimización y reparación de Windows 10 y 11 en un solo archivo .bat.', 'Cleaning, optimization and repair tools for Windows 10 and 11 in a single .bat file.', 'Ferramentas de limpeza, otimização e reparação do Windows 10 e 11 em um único arquivo .bat.', 'Outils de nettoyage, d’optimisation et de réparation pour Windows 10 et 11 dans un seul fichier .bat.', '在一个 .bat 文件中提供 Windows 10 和 11 的清理、优化和修复工具。', 'Windows 10 और 11 के लिए सफ़ाई, ऑप्टिमाइज़ेशन और मरम्मत के टूल, एक .bat फ़ाइल में।'],
  'proy.museo-3d': ['Museo de arte en 3D dentro del navegador, hecho con Three.js.', '3D art museum inside the browser, built with Three.js.', 'Museu de arte em 3D dentro do navegador, feito com Three.js.', 'Musée d’art en 3D dans le navigateur, réalisé avec Three.js.', '基于 Three.js 的浏览器 3D 艺术博物馆。', 'Three.js से बना, ब्राउज़र में 3D कला संग्रहालय।'],
  'proy.qr-studio': ['Generador de códigos QR con logo, patrones, colores y degradados.', 'QR code generator with logo, patterns, colors and gradients.', 'Gerador de códigos QR com logo, padrões, cores e degradês.', 'Générateur de codes QR avec logo, motifs, couleurs et dégradés.', '带 logo、图案、颜色和渐变的二维码生成器。', 'लोगो, पैटर्न, रंगों और ग्रेडिएंट वाला QR कोड जेनरेटर।'],
  'proy.Adobe-Genuine-Service-AGS-Alert': ['Script de PowerShell que detiene y desactiva Adobe Genuine Service para quitar sus avisos de Acrobat. Es reversible.', 'PowerShell script that stops and disables Adobe Genuine Service to remove its Acrobat alerts. Reversible.', 'Script do PowerShell que para e desativa o Adobe Genuine Service para remover os avisos do Acrobat. É reversível.', 'Script PowerShell qui arrête et désactive Adobe Genuine Service pour supprimer ses alertes Acrobat. Réversible.', '一个 PowerShell 脚本，停止并禁用 Adobe Genuine Service，以去除 Acrobat 的提示。可撤销。', 'एक PowerShell स्क्रिप्ट जो Adobe Genuine Service को रोकती और बंद करती है ताकि Acrobat की चेतावनियाँ हटें। इसे वापस किया जा सकता है।'],

  // Problema que resuelve cada proyecto (ficha del centro)
  'res.WeftScan': ['En una red de oficina nadie sabe qué equipos hay conectados ni cuáles exponen servicios inseguros.', 'In an office network, nobody knows which devices are connected or which ones expose insecure services.', 'Em uma rede de escritório, ninguém sabe quais equipamentos estão conectados nem quais expõem serviços inseguros.', 'Dans un réseau de bureau, personne ne sait quels appareils sont connectés ni lesquels exposent des services dangereux.', '在办公网络中，没人知道连着哪些设备，哪些设备暴露了不安全的服务。', 'ऑफ़िस नेटवर्क में किसी को नहीं पता कि कौन-से डिवाइस जुड़े हैं या कौन-सी असुरक्षित सेवाएँ खुली हैं।'],
  'res.simulador-terminal': ['Practicar comandos sin el riesgo de borrar archivos reales en tu propio equipo.', 'Practice commands without the risk of deleting real files on your own computer.', 'Praticar comandos sem o risco de apagar arquivos reais no seu próprio computador.', 'S’entraîner aux commandes sans risquer d’effacer de vrais fichiers sur votre ordinateur.', '在不冒删除真实文件风险的情况下练习命令。', 'असली फ़ाइलें मिटाने के जोखिम के बिना कमांड का अभ्यास।'],
  'res.Microsoft-Office-Installer': ['Instalar Office a mano en cada equipo es lento y repetitivo en el día a día del soporte.', 'Installing Office by hand on every computer is slow and repetitive in day-to-day support.', 'Instalar o Office manualmente em cada computador é lento e repetitivo no dia a dia do suporte.', 'Installer Office à la main sur chaque poste est lent et répétitif au quotidien.', '每台电脑手动安装 Office 既慢又重复，是日常支持的负担。', 'हर कंप्यूटर पर हाथ से Office इंस्टॉल करना धीमा और दोहराव वाला है।'],
  'res.SIDE-B': ['Convierte lo que suena en Windows en un escritorio de discos y tarjetas para compartir.', 'Turns whatever plays on Windows into a desktop of discs and cards to share.', 'Transforma o que toca no Windows em uma área de trabalho de discos e cartões para compartilhar.', 'Transforme ce qui joue sous Windows en un bureau de disques et de cartes à partager.', '把 Windows 上的声音变成可分享的桌面式唱片和磁带。', 'Windows की आवाज़ को साझा करने योग्य डेस्कटॉप डिस्क और कैसेट में बदलता है।'],
  'res.MG-Toolkit': ['Limpieza, optimización y reparación de Windows 10 y 11 en un solo archivo.', 'Cleaning, optimization and repair of Windows 10 and 11 in a single file.', 'Limpeza, otimização e reparo do Windows 10 e 11 em um único arquivo.', 'Nettoyage, optimisation et réparation de Windows 10 et 11 dans un seul fichier.', '在一个文件中完成 Windows 10 和 11 的清理、优化和修复。', 'Windows 10 और 11 की सफ़ाई, ऑप्टिमाइज़ेशन और मरम्मत, एक ही फ़ाइल में।'],
  'res.museo-3d': ['Visitar un museo de arte en 3D desde el navegador, sin instalar nada.', 'Visit a 3D art museum from the browser, without installing anything.', 'Visitar um museu de arte em 3D pelo navegador, sem instalar nada.', 'Visiter un musée d’art en 3D depuis le navigateur, sans rien installer.', '无需安装，直接在浏览器中参观 3D 艺术博物馆。', 'बिना कुछ इंस्टॉल किए ब्राउज़र से 3D कला संग्रहालय देखें।'],
  'res.qr-studio': ['Crear códigos QR con logo, patrones y colores sin salir del navegador.', 'Create QR codes with a logo, patterns and colors without leaving the browser.', 'Criar códigos QR com logo, padrões e cores sem sair do navegador.', 'Créer des codes QR avec logo, motifs et couleurs sans quitter le navigateur.', '在浏览器中直接创建带 logo、图案和颜色的二维码。', 'ब्राउज़र छोड़े बिना लोगो, पैटर्न और रंगों वाले QR कोड बनाएँ।'],
  'res.Adobe-Genuine-Service-AGS-Alert': ['Quitar los avisos de Acrobat desactivando Adobe Genuine Service. Es reversible.', 'Remove Acrobat alerts by disabling Adobe Genuine Service. It is reversible.', 'Remover os avisos do Acrobat desativando o Adobe Genuine Service. É reversível.', 'Supprimer les alertes d’Acrobat en désactivant Adobe Genuine Service. Réversible.', '禁用 Adobe Genuine Service 以去除 Acrobat 的提示。可撤销。', 'Adobe Genuine Service बंद करके Acrobat की चेतावनियाँ हटाएँ। इसे वापस किया जा सकता है।'],

  // GitHub (barra superior)
  'gh.sin-datos': ['github: sin datos', 'github: no data', 'github: sem dados', 'github : pas de données', 'github：没有数据', 'github: डेटा नहीं'],
  'gh.commits-hoy': ['commits hoy: {n}', 'commits today: {n}', 'commits hoje: {n}', 'commits aujourd’hui : {n}', '今日提交：{n}', 'आज के कमिट: {n}'],

  // Navegador
  'nav.atras': ['Atrás', 'Back', 'Voltar', 'Retour', '返回', 'पीछे'],
  'nav.adelante': ['Adelante', 'Forward', 'Avançar', 'Suivant', '前进', 'आगे'],
  'nav.inicio': ['Inicio', 'Home', 'Início', 'Accueil', '首页', 'होम'],
  'nav.direccion': ['Dirección', 'Address', 'Endereço', 'Adresse', '地址', 'पता'],
  'nav.cargando': ['cargando…', 'loading…', 'carregando…', 'chargement…', '加载中…', 'लोड हो रहा है…'],
  'nav.marcadores': ['Marcadores', 'Bookmarks', 'Favoritos', 'Signets', '书签', 'बुकमार्क'],
  'nav.pestana': ['(pestaña nueva)', '(new tab)', '(nova aba)', '(nouvel onglet)', '（新标签页）', '(नया टैब)'],
  'nav.explorador': ['Explorador de GitHub', 'GitHub explorer', 'Explorador do GitHub', 'Explorateur GitHub', 'GitHub 浏览器', 'GitHub एक्सप्लोरर'],
  'nav.buscar': ['buscar por nombre…', 'search by name…', 'buscar por nome…', 'rechercher par nom…', '按名称搜索…', 'नाम से खोजें…'],
  'nav.buscar.aria': ['Buscar repositorio por nombre', 'Search repository by name', 'Buscar repositório pelo nome', 'Rechercher un dépôt par nom', '按名称搜索仓库', 'नाम से रिपॉज़िटरी खोजें'],
  'nav.lenguaje': ['Todos los lenguajes', 'All languages', 'Todas as linguagens', 'Tous les langages', '所有语言', 'सभी भाषाएँ'],
  'nav.lenguaje.aria': ['Filtrar por lenguaje', 'Filter by language', 'Filtrar por linguagem', 'Filtrer par langage', '按语言筛选', 'भाषा से फ़िल्टर करें'],
  'nav.sin-filtro': ['Ningún repositorio coincide con el filtro.', 'No repository matches the filter.', 'Nenhum repositório corresponde ao filtro.', 'Aucun dépôt ne correspond au filtre.', '没有仓库符合筛选条件。', 'कोई रिपॉज़िटरी इस फ़िल्टर से मेल नहीं खाती।'],
  'nav.repos': ['Repositorios públicos de {u} ({n})', 'Public repositories of {u} ({n})', 'Repositórios públicos de {u} ({n})', 'Dépôts publics de {u} ({n})', '{u} 的公开仓库（{n}）', '{u} के सार्वजनिक रिपॉज़िटरी ({n})'],
  'nav.sin-descripcion': ['Sin descripción', 'No description', 'Sem descrição', 'Pas de description', '无描述', 'कोई विवरण नहीं'],
  'nav.sin-lenguaje': ['sin lenguaje', 'no language', 'sem linguagem', 'sans langage', '无语言', 'कोई भाषा नहीं'],
  'nav.bifurcacion': ['bifurcación', 'fork', 'fork', 'fork', '分支', 'फ़ोर्क'],
  'nav.ultimo': ['último cambio {f}', 'last change {f}', 'última mudança {f}', 'dernière modification {f}', '最近更新 {f}', 'आखिरी बदलाव {f}'],
  'nav.sin-readme': ['Este repositorio no tiene README.', 'This repository has no README.', 'Este repositório não tem README.', 'Ce dépôt n’a pas de README.', '此仓库没有 README。', 'इस रिपॉज़िटरी में README नहीं है।'],
  'nav.ver-codigo': ['Ver código en GitHub', 'View code on GitHub', 'Ver código no GitHub', 'Voir le code sur GitHub', '在 GitHub 上查看代码', 'GitHub पर कोड देखें'],
  'nav.ver-demo': ['Ver demo', 'View demo', 'Ver demo', 'Voir la démo', '查看演示', 'डेमो देखें'],
  'nav.ver-repos': ['Ver repositorios', 'View repositories', 'Ver repositórios', 'Voir les dépôts', '查看仓库', 'रिपॉज़िटरी देखें'],
  'nav.abrir-github': ['Abrir en GitHub', 'Open on GitHub', 'Abrir no GitHub', 'Ouvrir sur GitHub', '在 GitHub 中打开', 'GitHub में खोलें'],
  'nav.ver-perfil-github': ['Abrir mi perfil en GitHub', 'Open my GitHub profile', 'Abrir meu perfil no GitHub', 'Ouvrir mon profil GitHub', '打开我的 GitHub 主页', 'मेरी GitHub प्रोफ़ाइल खोलें'],
  'nav.actualizado': ['Actualizado a las {h}', 'Updated at {h}', 'Atualizado às {h}', 'Mis à jour à {h}', '{h} 更新', '{h} पर अपडेट किया गया'],
  'nav.desactualizado': ['No se pudo actualizar ({m}). Se muestran los últimos datos guardados, de las {h}.', 'Could not update ({m}). Showing the last saved data, from {h}.', 'Não foi possível atualizar ({m}). Mostrando os últimos dados salvos, de {h}.', 'Mise à jour impossible ({m}). Affichage des dernières données enregistrées, de {h}.', '无法更新（{m}）。显示的是上次保存的数据，保存于 {h}。', 'अपडेट नहीं हो सका ({m})। आखिरी सहेजा गया डेटा दिखाया जा रहा है, {h} का।'],
  'nav.seguidores': ['seguidores', 'followers', 'seguidores', 'abonnés', '关注者', 'फ़ॉलोअर'],
  'nav.siguiendo': ['siguiendo', 'following', 'seguindo', 'abonnements', '正在关注', 'फ़ॉलो कर रहे हैं'],
  'nav.repos-publicos': ['repos públicos', 'public repos', 'repositórios públicos', 'dépôts publics', '公开仓库', 'सार्वजनिक रिपॉज़िटरी'],
  'nav.en-github-desde': ['en GitHub desde', 'on GitHub since', 'no GitHub desde', 'sur GitHub depuis', '加入 GitHub 时间', 'GitHub पर शामिल हुए'],
  'nav.no-sitio': ['Este sitio no se puede mostrar aquí', 'This site cannot be shown here', 'Este site não pode ser exibido aqui', 'Ce site ne peut pas être affiché ici', '无法在此处显示此网站', 'यह साइट यहाँ नहीं दिखाई जा सकती'],
  'nav.nueva-pestana': ['Abrir en una pestaña nueva', 'Open in a new tab', 'Abrir em uma nova aba', 'Ouvrir dans un nouvel onglet', '在新标签页中打开', 'नए टैब में खोलें'],
  'nav.no-carga': ['No se pudo cargar', 'Could not load', 'Não foi possível carregar', 'Chargement impossible', '无法加载', 'लोड नहीं हो सका'],
  'nav.direccion-no-valida': ['Dirección no válida', 'Invalid address', 'Endereço inválido', 'Adresse non valide', '地址无效', 'अमान्य पता'],
  'nav.forks': ['bifurcaciones {n}', 'forks {n}', 'bifurcações {n}', 'forks {n}', '分支 {n}', 'फ़ोर्क {n}'],
  'nav.no-permite': ['no permite abrirse dentro de otra página.', 'does not allow being opened inside another page.', 'não permite ser aberto dentro de outra página.', 'ne permet pas d’être ouvert dans une autre page.', '不允许在其他页面中打开。', 'किसी दूसरे पेज के अंदर खुलने की अनुमति नहीं देती।'],
  'nav.tab-web': ['Página web', 'Web page', 'Página da web', 'Page web', '网页', 'वेब पेज'],
  'nav.bienvenida': ['Este navegador abre mi GitHub de verdad: perfil, repositorios y README. Escribe una dirección arriba o usa estos accesos.', 'This browser opens my real GitHub: profile, repositories and README. Type an address above or use these shortcuts.', 'Este navegador abre meu GitHub de verdade: perfil, repositórios e README. Digite um endereço acima ou use estes atalhos.', 'Ce navigateur ouvre mon vrai GitHub : profil, dépôts et README. Saisissez une adresse ci-dessus ou utilisez ces raccourcis.', '此浏览器直接打开我的 GitHub：主页、仓库和 README。在上方输入地址，或使用这些快捷方式。', 'यह ब्राउज़र मेरा असली GitHub खोलता है: प्रोफ़ाइल, रिपॉज़िटरी और README। ऊपर पता लिखें या ये शॉर्टकट इस्तेमाल करें।'],

  // Ajustes
  'ajustes.apariencia': ['Apariencia', 'Appearance', 'Aparência', 'Apparence', '外观', 'दिखावट'],
  'ajustes.tema': ['Tema', 'Theme', 'Tema', 'Thème', '主题', 'थीम'],
  'ajustes.oscuro': ['Oscuro', 'Dark', 'Escuro', 'Sombre', '深色', 'डार्क'],
  'ajustes.claro': ['Claro', 'Light', 'Claro', 'Clair', '浅色', 'लाइट'],
  'ajustes.acento': ['Color de acento', 'Accent color', 'Cor de destaque', 'Couleur d’accent', '强调色', 'एक्सेंट रंग'],
  'ajustes.acento.naranja': ['Naranja', 'Orange', 'Laranja', 'Orange', '橙色', 'नारंगी'],
  'ajustes.acento.azul': ['Azul', 'Blue', 'Azul', 'Bleu', '蓝色', 'नीला'],
  'ajustes.acento.verde': ['Verde', 'Green', 'Verde', 'Vert', '绿色', 'हरा'],
  'ajustes.acento.morado': ['Morado', 'Purple', 'Roxo', 'Violet', '紫色', 'बैंगनी'],
  'ajustes.fondo': ['Fondo de escritorio', 'Desktop background', 'Papel de parede', 'Fond d’écran', '桌面壁纸', 'डेस्कटॉप वॉलपेपर'],
  'ajustes.fondo.acento': ['Del color de acento', 'Follows accent color', 'Segue a cor de destaque', 'Suit la couleur d’accent', '使用强调色', 'एक्सेंट रंग से'],
  'ajustes.fondo.noche': ['Noche', 'Night', 'Noite', 'Nuit', '夜色', 'रात'],
  'ajustes.fondo.bosque': ['Bosque', 'Forest', 'Floresta', 'Forêt', '森林', 'जंगल'],
  'ajustes.fondo.arena': ['Arena', 'Sand', 'Areia', 'Sable', '沙滩', 'रेत'],
  'ajustes.sistema': ['Sistema', 'System', 'Sistema', 'Système', '系统', 'सिस्टम'],
  'ajustes.sesion': ['Sesión', 'Session', 'Sessão', 'Session', '会话', 'सत्र'],
  'ajustes.sesion.texto': ['La pantalla de arranque se muestra una vez por sesión del navegador.', 'The startup screen is shown once per browser session.', 'A tela de inicialização aparece uma vez por sessão do navegador.', 'L’écran de démarrage s’affiche une fois par session du navigateur.', '启动画面每个浏览器会话只显示一次。', 'स्टार्टअप स्क्रीन हर ब्राउज़र सत्र में एक बार दिखती है।'],
  'ajustes.ver-arranque': ['Ver el arranque otra vez', 'Show the startup again', 'Ver a inicialização novamente', 'Revoir le démarrage', '再次查看启动画面', 'स्टार्टअप फिर से देखें'],
  'ajustes.idioma': ['Idioma', 'Language', 'Idioma', 'Langue', '语言', 'भाषा'],

  // Atajos de teclado (ventana atajos.txt)
  'atajos.nota': ['Funcionan en todo el escritorio. Ctrl+Alt evita conflictos con los atajos del navegador.', 'They work across the whole desktop. Ctrl+Alt avoids conflicts with browser shortcuts.', 'Funcionam em toda a área de trabalho. Ctrl+Alt evita conflitos com os atalhos do navegador.', 'Ils fonctionnent sur tout le bureau. Ctrl+Alt évite les conflits avec les raccourcis du navigateur.', '在整个桌面都有效。Ctrl+Alt 可避免与浏览器快捷键冲突。', 'पूरे डेस्कटॉप पर काम करते हैं। Ctrl+Alt ब्राउज़र के शॉर्टकट से टकराव रोकता है।'],
  'atajos.tecla': ['tecla', 'key', 'tecla', 'touche', '按键', 'कुंजी'],
  'atajos.accion': ['acción', 'action', 'ação', 'action', '操作', 'क्रिया'],
  'atajos.reiniciar': ['Restablecer escritorio', 'Reset desktop', 'Restaurar área de trabalho', 'Réinitialiser le bureau', '恢复桌面', 'डेस्कटॉप रीसेट करें'],
  'atajos.reiniciar.title': ['Cierra las ventanas, restablece tema y acento, y vuelve a abrir sobre-mi.md y el centro de software', 'Closes windows, resets theme and accent, and reopens sobre-mi.md and the software center', 'Fecha as janelas, restaura tema e cor de destaque e reabre sobre-mi.md e a central de software', 'Ferme les fenêtres, réinitialise thème et accent, et rouvre sobre-mi.md et le centre logiciel', '关闭窗口，恢复主题和强调色，并重新打开 sobre-mi.md 和软件中心', 'विंडो बंद करता है, थीम और एक्सेंट रंग रीसेट करता है, और sobre-mi.md व सॉफ़्टवेयर केंद्र फिर से खोलता है'],
  'atajo.terminal': ['Abrir terminal', 'Open terminal', 'Abrir terminal', 'Ouvrir le terminal', '打开终端', 'टर्मिनल खोलें'],
  'atajo.hire': ['Abrir terminal y ejecutar hire (disponibilidad)', 'Open terminal and run hire (availability)', 'Abrir terminal e executar hire (disponibilidade)', 'Ouvrir le terminal et lancer hire (disponibilité)', '打开终端并执行 hire（可接受工作情况）', 'टर्मिनल खोलें और hire चलाएँ (उपलब्धता)'],
  'atajo.archivos': ['Abrir archivos', 'Open files', 'Abrir arquivos', 'Ouvrir les fichiers', '打开文件', 'फ़ाइलें खोलें'],
  'atajo.navegador': ['Abrir navegador', 'Open browser', 'Abrir navegador', 'Ouvrir le navigateur', '打开浏览器', 'ब्राउज़र खोलें'],
  'atajo.notas': ['Abrir notas', 'Open notes', 'Abrir notas', 'Ouvrir les notes', '打开笔记', 'नोट्स खोलें'],
  'atajo.calculadora': ['Abrir calculadora', 'Open calculator', 'Abrir calculadora', 'Ouvrir la calculatrice', '打开计算器', 'कैलकुलेटर खोलें'],
  'atajo.github': ['Abrir github.log (actividad y logros)', 'Open github.log (activity and achievements)', 'Abrir github.log (atividade e conquistas)', 'Ouvrir github.log (activité et succès)', '打开 github.log（动态与成就）', 'github.log खोलें (गतिविधि और उपलब्धियाँ)'],
  'atajo.monitor': ['Abrir monitor', 'Open monitor', 'Abrir monitor', 'Ouvrir le moniteur', '打开监视器', 'मॉनिटर खोलें'],
  'atajo.ajustes': ['Abrir ajustes', 'Open settings', 'Abrir configurações', 'Ouvrir les paramètres', '打开设置', 'सेटिंग्स खोलें'],
  'atajo.serpiente': ['Abrir serpiente', 'Open snake', 'Abrir serpente', 'Ouvrir le serpent', '打开贪吃蛇', 'साँप खोलें'],
  'atajo.atajos': ['Ver esta lista de atajos', 'Show this shortcut list', 'Ver esta lista de atalhos', 'Afficher cette liste de raccourcis', '查看此快捷键列表', 'यह शॉर्टकट सूची देखें'],
  'atajo.cerrar': ['Cerrar la ventana activa', 'Close the active window', 'Fechar a janela ativa', 'Fermer la fenêtre active', '关闭当前窗口', 'सक्रिय विंडो बंद करें'],
  'atajo.mostrar': ['Mostrar u ocultar las ventanas', 'Show or hide windows', 'Mostrar ou ocultar janelas', 'Afficher ou masquer les fenêtres', '显示或隐藏窗口', 'विंडो दिखाएँ या छिपाएँ'],
  'atajo.cambiar': ['Cambiar de ventana', 'Switch window', 'Trocar de janela', 'Changer de fenêtre', '切换窗口', 'विंडो बदलें'],
  'atajo.maximizar': ['Maximizar o restaurar la ventana activa', 'Maximize or restore the active window', 'Maximizar ou restaurar a janela ativa', 'Agrandir ou restaurer la fenêtre active', '最大化或还原当前窗口', 'सक्रिय विंडो बड़ी या छोटी करें'],
  'atajo.minimizar': ['Minimizar la ventana activa', 'Minimize the active window', 'Minimizar a janela ativa', 'Réduire la fenêtre active', '最小化当前窗口', 'सक्रिय विंडो छोटी करें'],
  'atajo.vista': ['Abrir o cerrar la vista de Actividades', 'Open or close the Activities view', 'Abrir ou fechar a visão de Atividades', 'Ouvrir ou fermer la vue Activités', '打开或关闭活动视图', 'गतिविधि दृश्य खोलें या बंद करें'],
  'atajo.esc': ['Cerrar la vista; si no, la ventana activa', 'Close the view; otherwise the active window', 'Fechar a visão; senão, a janela ativa', 'Fermer la vue ; sinon la fenêtre active', '关闭视图；否则关闭当前窗口', 'दृश्य बंद करें; वरना सक्रिय विंडो'],
  'atajo.flechas': ['Moverse y abrir en la vista de Actividades', 'Move and open in the Activities view', 'Mover e abrir na visão de Atividades', 'Naviguer et ouvrir dans la vue Activités', '在活动视图中移动并打开', 'गतिविधि दृश्य में चलें और खोलें'],
  'atajo.combinacion-cambio': ['Ctrl+Alt+Izq / Der', 'Ctrl+Alt+Left / Right', 'Ctrl+Alt+Esq / Dir', 'Ctrl+Alt+Gauche / Droite', 'Ctrl+Alt+左 / 右', 'Ctrl+Alt+बाएँ / दाएँ'],
  'atajo.combinacion-max': ['Ctrl+Alt+Arriba', 'Ctrl+Alt+Up', 'Ctrl+Alt+Cima', 'Ctrl+Alt+Haut', 'Ctrl+Alt+上', 'Ctrl+Alt+ऊपर'],
  'atajo.combinacion-min': ['Ctrl+Alt+Abajo', 'Ctrl+Alt+Down', 'Ctrl+Alt+Baixo', 'Ctrl+Alt+Bas', 'Ctrl+Alt+下', 'Ctrl+Alt+नीचे'],

  // Terminal (solo los mensajes de idioma)
  'term.idioma-actual': ['Idioma: {n}. Usa lang es, lang en, lang pt, lang fr, lang zh o lang hi.', 'Language: {n}. Use lang es, lang en, lang pt, lang fr, lang zh or lang hi.', 'Idioma: {n}. Use lang es, lang en, lang pt, lang fr, lang zh ou lang hi.', 'Langue : {n}. Utilisez lang es, lang en, lang pt, lang fr, lang zh ou lang hi.', '语言：{n}。使用 lang es、lang en、lang pt、lang fr、lang zh 或 lang hi。', 'भाषा: {n}। lang es, lang en, lang pt, lang fr, lang zh या lang hi लिखें।'],
  'term.idioma-cambiado': ['Idioma cambiado a {n}.', 'Language changed to {n}.', 'Idioma alterado para {n}.', 'Langue changée en {n}.', '语言已切换为 {n}。', 'भाषा {n} में बदल दी गई।'],
  'term.idioma-invalido': ['Idioma no disponible. Usa es, en, pt, fr, zh o hi.', 'Language not available. Use es, en, pt, fr, zh or hi.', 'Idioma indisponível. Use es, en, pt, fr, zh ou hi.', 'Langue non disponible. Utilisez es, en, pt, fr, zh ou hi.', '该语言不可用。请使用 es、en、pt、fr、zh 或 hi。', 'यह भाषा उपलब्ध नहीं। es, en, pt, fr, zh या hi इस्तेमाल करें।'],
  'term.form': ['Abriendo el formulario de contacto…', 'Opening the contact form…', 'Abrindo o formulário de contato…', 'Ouverture du formulaire de contact…', '正在打开联系表单…', 'संपर्क फ़ॉर्म खोला जा रहा है…'],
  'term.vcard': ['Descargando matthew-garay.vcf…', 'Downloading matthew-garay.vcf…', 'Baixando matthew-garay.vcf…', 'Téléchargement de matthew-garay.vcf…', '正在下载 matthew-garay.vcf…', 'matthew-garay.vcf डाउनलोड हो रहा है…'],
  // Explorador: barra de herramientas, nombres y avisos
  'exp.herramientas': ['Acciones de archivos', 'File actions', 'Ações de arquivos', 'Actions sur les fichiers', '文件操作', 'फ़ाइल क्रियाएँ'],
  'exp.nuevo-archivo': ['Nuevo archivo', 'New file', 'Novo arquivo', 'Nouveau fichier', '新建文件', 'नई फ़ाइल'],
  'exp.nueva-carpeta': ['Nueva carpeta', 'New folder', 'Nova pasta', 'Nouveau dossier', '新建文件夹', 'नया फ़ोल्डर'],
  'exp.renombrar': ['Renombrar', 'Rename', 'Renomear', 'Renommer', '重命名', 'नाम बदलें'],
  'exp.eliminar': ['Mover a la papelera', 'Move to trash', 'Mover para a lixeira', 'Mettre à la corbeille', '移到回收站', 'रीसायकल बिन में भेजें'],
  'exp.restaurar': ['Restaurar', 'Restore', 'Restaurar', 'Restaurer', '还原', 'पुनर्स्थापित करें'],
  'exp.eliminar-def': ['Eliminar para siempre', 'Delete permanently', 'Excluir definitivamente', 'Supprimer définitivement', '永久删除', 'हमेशा के लिए मिटाएँ'],
  'exp.vaciar': ['Vaciar papelera', 'Empty trash', 'Esvaziar lixeira', 'Vider la corbeille', '清空回收站', 'रीसायकल बिन खाली करें'],
  'exp.aceptar': ['Aceptar', 'OK', 'OK', 'OK', '确定', 'ठीक है'],
  'exp.cancelar': ['Cancelar', 'Cancel', 'Cancelar', 'Annuler', '取消', 'रद्द करें'],
  'exp.documentos': ['Documentos', 'Documents', 'Documentos', 'Documents', '文档', 'दस्तावेज़'],
  'exp.proyectos': ['Proyectos', 'Projects', 'Projetos', 'Projets', '项目', 'प्रोजेक्ट'],
  'exp.contenido': ['Contenido de la carpeta', 'Folder contents', 'Conteúdo da pasta', 'Contenu du dossier', '文件夹内容', 'फ़ोल्डर की सामग्री'],
  'exp.nombre-de': ['Nombre:', 'Name:', 'Nome:', 'Nom :', '名称：', 'नाम:'],
  'exp.nombre-archivo-def': ['nuevo.txt', 'new.txt', 'novo.txt', 'nouveau.txt', '新文件.txt', 'नई-फ़ाइल.txt'],
  'exp.nombre-carpeta-def': ['Nueva carpeta', 'New folder', 'Nova pasta', 'Nouveau dossier', '新建文件夹', 'नया फ़ोल्डर'],
  'exp.confirmar-def': ['¿Eliminar «{n}» para siempre? No se puede deshacer.', 'Delete “{n}” permanently? This cannot be undone.', 'Excluir “{n}” definitivamente? Não dá para desfazer.', 'Supprimer « {n} » définitivement ? Cette action est irréversible.', '要永久删除「{n}」吗？此操作无法撤销。', 'क्या «{n}» को हमेशा के लिए मिटाना है? यह वापस नहीं होगा।'],
  'exp.confirmar-vaciar': ['¿Vaciar la papelera? No se puede deshacer.', 'Empty the trash? This cannot be undone.', 'Esvaziar a lixeira? Não dá para desfazer.', 'Vider la corbeille ? Cette action est irréversible.', '要清空回收站吗？此操作无法撤销。', 'क्या रीसायकल बिन खाली करना है? यह वापस नहीं होगा।'],
  'exp.enviado-papelera': ['«{n}» movido a la papelera.', '“{n}” moved to the trash.', '“{n}” movido para a lixeira.', '« {n} » déplacé vers la corbeille.', '「{n}」已移到回收站。', '«{n}» को रीसायकल बिन में भेजा गया।'],
  'exp.restaurado': ['«{n}» restaurado en {c}.', '“{n}” restored to {c}.', '“{n}” restaurado em {c}.', '« {n} » restauré dans {c}.', '「{n}」已还原到 {c}。', '«{n}» को {c} में पुनर्स्थापित किया गया।'],
  'exp.eliminado': ['«{n}» eliminado para siempre.', '“{n}” deleted permanently.', '“{n}” excluído definitivamente.', '« {n} » supprimé définitivement.', '「{n}」已永久删除。', '«{n}» हमेशा के लिए मिटा दिया गया।'],
  'exp.vaciada': ['Papelera vaciada.', 'Trash emptied.', 'Lixeira esvaziada.', 'Corbeille vidée.', '回收站已清空。', 'रीसायकल बिन खाली किया गया।'],
  'exp.vacia-papelera': ['La papelera está vacía.', 'The trash is empty.', 'A lixeira está vazia.', 'La corbeille est vide.', '回收站是空的。', 'रीसायकल बिन खाली है।'],
  'exp.abre.editor': ['Editor de texto (doble clic)', 'Text editor (double-click)', 'Editor de texto (clique duplo)', 'Éditeur de texte (double-clic)', '文本编辑器（双击）', 'टेक्स्ट एडिटर (डबल क्लिक)'],
  'exp.sistema': ['Archivo', 'File', 'Arquivo', 'Fichier', '文件', 'फ़ाइल'],
  'exp.sistema.si': ['Del sistema: no se puede cambiar', 'System file: cannot be changed', 'Do sistema: não pode ser alterado', 'Du système : ne peut pas être modifié', '系统文件：无法修改', 'सिस्टम से: बदला नहीं जा सकता'],
  'exp.menu': ['Acciones', 'Actions', 'Ações', 'Actions', '操作', 'क्रियाएँ'],
  'exp.err.nombre': ['Nombre no válido.', 'Invalid name.', 'Nome inválido.', 'Nom non valide.', '名称无效。', 'अमान्य नाम।'],
  'exp.err.existe': ['Ya existe un elemento con ese nombre.', 'An item with that name already exists.', 'Já existe um item com esse nome.', 'Un élément porte déjà ce nom.', '已存在同名项目。', 'इस नाम का आइटम पहले से मौजूद है।'],
  'exp.err.solo-lectura': ['Solo se puede cambiar Documentos y su contenido.', 'Only Documents and its contents can be changed.', 'Só é possível alterar Documentos e o seu conteúdo.', 'Seuls Documents et son contenu peuvent être modifiés.', '只能修改「文档」及其内容。', 'केवल दस्तावेज़ और उसकी सामग्री बदली जा सकती है।'],
  'exp.err.fijo': ['Este archivo es del sistema y no se puede cambiar.', 'This file belongs to the system and cannot be changed.', 'Este arquivo é do sistema e não pode ser alterado.', 'Ce fichier appartient au système et ne peut pas être modifié.', '这是系统文件，无法修改。', 'यह सिस्टम फ़ाइल है और बदली नहीं जा सकती।'],
  'exp.err.guardar': ['No hay espacio para guardar más cambios en este navegador.', 'There is no room to save more changes in this browser.', 'Não há espaço para salvar mais alterações neste navegador.', 'Plus de place pour enregistrer des modifications dans ce navigateur.', '此浏览器中已没有空间保存更多更改。', 'इस ब्राउज़र में और बदलाव सहेजने की जगह नहीं है।'],
  // Editor de texto
  'editor.texto': ['Texto del archivo', 'File text', 'Texto do arquivo', 'Texte du fichier', '文件内容', 'फ़ाइल की सामग्री'],
  'editor.guardando': ['Guardando…', 'Saving…', 'Salvando…', 'Enregistrement…', '正在保存…', 'सहेजा जा रहा है…'],
  'editor.guardado': ['Guardado', 'Saved', 'Salvo', 'Enregistré', '已保存', 'सहेजा गया'],
  'editor.solo-lectura': ['Solo lectura', 'Read-only', 'Somente leitura', 'Lecture seule', '只读', 'केवल पढ़ने के लिए'],
  // Juegos
  'juego.puntos': ['puntos', 'score', 'pontos', 'score', '分', 'अंक'],
  'juego.mejor': ['mejor', 'best', 'melhor', 'meilleur', '最佳', 'सर्वश्रेष्ठ'],
  'juego.nivel': ['nivel', 'level', 'nível', 'niveau', '等级', 'स्तर'],
  'juego.siguiente': ['siguiente', 'next', 'próxima', 'suivante', '下一个', 'अगला'],
  'juego.nueva': ['Nueva partida', 'New game', 'Nova partida', 'Nouvelle partie', '新游戏', 'नया गेम'],
  'juego.pausa': ['pausa', 'paused', 'pausa', 'pause', '暂停', 'रुका हुआ'],
  'juego.fin': ['fin de partida', 'game over', 'fim de jogo', 'partie terminée', '游戏结束', 'गेम खत्म'],
  'juego.pulsa-enter': ['Pulsa Espacio o Enter para empezar', 'Press Space or Enter to start', 'Pressione Espaço ou Enter para começar', 'Appuyez sur Espace ou Entrée pour commencer', '按空格或 Enter 开始', 'शुरू करने के लिए Space या Enter दबाएँ'],
  'juego.toca-enter': ['Enter para jugar otra vez', 'Press Enter to play again', 'Enter para jogar de novo', 'Entrée pour rejouer', '按 Enter 再玩一次', 'फिर से खेलने के लिए Enter दबाएँ'],
  'juego.sin-movimientos': ['Sin movimientos posibles', 'No moves left', 'Sem movimentos possíveis', 'Plus aucun mouvement possible', '没有可移动的方块', 'कोई चाल संभव नहीं'],
  'juego.2048-gano': ['¡Llegaste a 2048! Sigue si quieres.', 'You reached 2048! Keep going if you like.', 'Você chegou a 2048! Continue se quiser.', 'Vous avez atteint 2048 ! Continuez si vous voulez.', '你达到了 2048！想继续就继续吧。', 'आप 2048 तक पहुँच गए! चाहें तो जारी रखें।'],
  'juego.controles-tetris': ['← → mueven · ↑ gira · ↓ baja · Espacio cae · P pausa · Enter reinicia', '← → move · ↑ rotate · ↓ soft drop · Space hard drop · P pause · Enter restarts', '← → movem · ↑ gira · ↓ desce · Espaço cai · P pausa · Enter reinicia', '← → déplacer · ↑ tourner · ↓ descendre · Espace chuter · P pause · Entrée recommencer', '← → 移动 · ↑ 旋转 · ↓ 下落 · 空格 直接落下 · P 暂停 · Enter 重新开始', '← → चलाएँ · ↑ घुमाएँ · ↓ नीचे · Space गिराएँ · P रोकें · Enter दोबारा'],
  'juego.controles-2048': ['Flechas o WASD unen las fichas · Enter reinicia', 'Arrow keys or WASD slide the tiles · Enter restarts', 'Setas ou WASD deslizam as peças · Enter reinicia', 'Flèches ou WASD font glisser les tuiles · Entrée recommence', '方向键或 WASD 合并方块 · Enter 重新开始', 'तीर या WASD से टाइल मिलाएँ · Enter दोबारा'],
  'juego.controles-pong': ['Ratón o ↑ ↓ / W S mueven tu pala · Espacio pausa · Enter reinicia', 'Mouse or ↑ ↓ / W S move your paddle · Space pauses · Enter restarts', 'Mouse ou ↑ ↓ / W S movem sua raquete · Espaço pausa · Enter reinicia', 'Souris ou ↑ ↓ / W S déplacent votre raquette · Espace pause · Entrée recommence', '鼠标或 ↑ ↓ / W S 移动球拍 · 空格暂停 · Enter 重新开始', 'माउस या ↑ ↓ / W S से पैडल चलाएँ · Space रोकें · Enter दोबारा'],
  'juego.tu': ['Tú', 'You', 'Você', 'Vous', '你', 'आप'],
  'juego.cpu': ['CPU', 'CPU', 'CPU', 'CPU', '电脑', 'CPU'],
  'juego.gana-tu': ['Ganaste la partida', 'You won the match', 'Você venceu a partida', 'Vous avez gagné la partie', '你赢了这局', 'आप यह मैच जीते'],
  'juego.gana-cpu': ['Gana la CPU', 'The CPU wins', 'A CPU venceu', 'L’ordinateur gagne', '电脑获胜', 'CPU जीता'],
  'term.bienvenida':['Escribe ayuda para ver los comandos.', 'Type help to list the commands.', 'Digite ajuda para ver os comandos.', 'Tapez aide pour afficher les commandes.', '输入 ayuda 查看命令。', 'कमांड देखने के लिए ayuda लिखें।'],
  'term.no-reconoce': ['no se reconoce. Escribe ayuda.', 'not recognized. Type help.', 'não reconhecido. Digite ajuda.', 'non reconnu. Tapez aide.', '无法识别。请输入 ayuda。', 'पहचाना नहीं गया। ayuda लिखें।'],
  'term.uso-contact':['Uso: contact [--form]', 'Usage: contact [--form]', 'Uso: contact [--form]', 'Usage : contact [--form]', '用法：contact [--form]', 'उपयोग: contact [--form]'],
  // Estado del sistema (menú de la barra)
  'estado.menu': ['Estado del sistema', 'System status', 'Estado do sistema', 'État du système', '系统状态', 'सिस्टम स्थिति'],
  'estado.wifi-on': ['Wi-Fi: conectado', 'Wi-Fi: connected', 'Wi-Fi: conectado', 'Wi-Fi : connecté', 'Wi-Fi：已连接', 'Wi-Fi: जुड़ा हुआ'],
  'estado.wifi-off': ['Wi-Fi: sin conexión', 'Wi-Fi: offline', 'Wi-Fi: sem conexão', 'Wi-Fi : hors ligne', 'Wi-Fi：离线', 'Wi-Fi: कनेक्शन नहीं'],
  'estado.sonido-on': ['Sonido: activado (silenciar)', 'Sound: on (mute)', 'Som: ativado (silenciar)', 'Son : activé (couper)', '声音：已开启（静音）', 'ध्वनि: चालू (म्यूट करें)'],
  'estado.sonido-off': ['Sonido: apagado (activar)', 'Sound: off (unmute)', 'Som: desativado (ativar)', 'Son : coupé (activer)', '声音：已关闭（开启）', 'ध्वनि: बंद (चालू करें)'],
  'estado.tema-claro': ['Cambiar a modo claro', 'Switch to light mode', 'Mudar para modo claro', 'Passer en mode clair', '切换到浅色模式', 'लाइट मोड पर जाएँ'],
  'estado.tema-oscuro': ['Cambiar a modo oscuro', 'Switch to dark mode', 'Mudar para modo escuro', 'Passer en mode sombre', '切换到深色模式', 'डार्क मोड पर जाएँ'],
  'estado.ajustes': ['Ajustes', 'Settings', 'Configurações', 'Paramètres', '设置', 'सेटिंग्स'],
  'estado.reiniciar': ['Reiniciar…', 'Restart…', 'Reiniciar…', 'Redémarrer…', '重启…', 'पुनः आरंभ करें…'],
  'estado.apagar': ['Apagar…', 'Shut down…', 'Desligar…', 'Éteindre…', '关机…', 'बंद करें…'],
  'estado.aria': ['Menú de estado: {c}, sonido {s}', 'System menu: {c}, sound {s}', 'Menu de estado: {c}, som {s}', 'Menu d’état : {c}, son {s}', '状态菜单：{c}，声音{s}', 'स्थिति मेनू: {c}, ध्वनि {s}'],
  'estado.conectado': ['conectado', 'connected', 'conectado', 'connecté', '已连接', 'जुड़ा हुआ'],
  'estado.sin-conexion': ['sin conexión', 'offline', 'sem conexão', 'hors ligne', '离线', 'कनेक्शन नहीं'],
  'estado.activado': ['activado', 'on', 'ativado', 'activé', '开启', 'चालू'],
  'estado.apagado': ['apagado', 'off', 'desativado', 'coupé', '关闭', 'बंद'],
  'estado.msg.conectado': ['Conectado a internet', 'Connected to the internet', 'Conectado à internet', 'Connecté à Internet', '已连接到互联网', 'इंटरनेट से जुड़ा हुआ'],
  'estado.msg.sin-conexion': ['Sin conexión: el portafolio sigue funcionando sin los datos de GitHub', 'Offline: the portfolio keeps working without GitHub data', 'Sem conexão: o portfólio continua funcionando sem os dados do GitHub', 'Hors ligne : le portfolio fonctionne toujours sans les données GitHub', '离线：作品集仍可使用，但没有 GitHub 数据', 'कनेक्शन नहीं: पोर्टफोलियो GitHub डेटा के बिना चलता रहता है'],
  'estado.msg.silencio-on': ['Sonido apagado', 'Sound off', 'Som desativado', 'Son coupé', '声音已关闭', 'ध्वनि म्यूट है'],
  'estado.msg.silencio-off': ['Sonido activado', 'Sound on', 'Som ativado', 'Son activé', '声音已开启', 'ध्वनि चालू है'],
  // Apagar
  'apagado.aria': ['Matthew Garay OS apagado', 'Matthew Garay OS is off', 'Matthew Garay OS desligado', 'Matthew Garay OS éteint', 'Matthew Garay OS 已关机', 'Matthew Garay OS बंद हो गया'],
  'apagado.texto': ['Matthew Garay OS se apagó.', 'Matthew Garay OS has shut down.', 'O Matthew Garay OS foi desligado.', 'Matthew Garay OS s’est éteint.', 'Matthew Garay OS 已关机。', 'Matthew Garay OS बंद हो गया।'],
  'apagado.encender': ['Encender', 'Power on', 'Ligar', 'Allumer', '开机', 'फिर से चालू करें'],
  'apagado.log.ventanas': ['Cerrando aplicaciones', 'Closing applications', 'Fechando aplicativos', 'Fermeture des applications', '正在关闭应用', 'ऐप्स बंद की जा रही हैं'],
  'apagado.log.preferencias': ['Guardando preferencias', 'Saving preferences', 'Salvando preferências', 'Enregistrement des préférences', '正在保存偏好设置', 'प्राथमिकताएँ सहेजी जा रही हैं'],
  'apagado.log.servicios': ['Deteniendo servicios del escritorio', 'Stopping desktop services', 'Parando serviços da área de trabalho', 'Arrêt des services du bureau', '正在停止桌面服务', 'डेस्कटॉप सेवाएँ रोकी जा रही हैं'],
  'apagado.log.fin': ['Sistema detenido', 'System halted', 'Sistema interrompido', 'Système arrêté', '系统已停止', 'सिस्टम रोका गया'],
  'apagado.log.reiniciar': ['Reiniciando Matthew Garay OS', 'Restarting Matthew Garay OS', 'Reiniciando o Matthew Garay OS', 'Redémarrage de Matthew Garay OS', '正在重启 Matthew Garay OS', 'Matthew Garay OS दोबारा शुरू हो रहा है'],
  // Calendario y trayectoria
  'cal.titulo': ['Calendario y trayectoria', 'Calendar and career path', 'Calendário e trajetória', 'Calendrier et parcours', '日历与经历', 'कैलेंडर और अनुभव'],
  'cal.dias': ['L M X J V S D', 'M T W T F S S', 'S T Q Q S S D', 'L M M J V S D', '一 二 三 四 五 六 日', 'सोम मंगल बुध गुरु शुक्र शनि रवि'],
  'cal.trayectoria': ['Trayectoria', 'Career path', 'Trajetória', 'Parcours', '经历', 'अनुभव की यात्रा'],
  'cal.proyecto': ['proyecto', 'project', 'projeto', 'projet', '项目', 'प्रोजेक्ट'],
  'tray.trabajo': ['trabajo', 'work', 'trabalho', 'travail', '工作', 'नौकरी'],
  'tray.estudios': ['estudios', 'education', 'estudos', 'formation', '学习', 'पढ़ाई'],
  'tray.puesto': ['Auxiliar de soporte de TI', 'IT support assistant', 'Auxiliar de suporte de TI', 'Assistant support informatique', 'IT 支持助理', 'IT सपोर्ट सहायक'],
  'tray.carrera': ['Ingeniería en Sistemas Computacionales', 'Computer Systems Engineering', 'Engenharia em Sistemas Computacionais', 'Ingénierie en systèmes informatiques', '计算机系统工程', 'कंप्यूटर सिस्टम इंजीनियरिंग'],
  'tray.actual': ['actual', 'current', 'atual', 'en cours', '当前', 'वर्तमान'],
  'tray.en-curso': ['en curso', 'in progress', 'em andamento', 'en cours', '进行中', 'जारी'],
  // Menú del escritorio y accesos
  'menu.escritorio': ['Menú del escritorio', 'Desktop menu', 'Menu da área de trabalho', 'Menu du bureau', '桌面菜单', 'डेस्कटॉप मेनू'],
  'menu.fondo': ['Cambiar fondo', 'Change wallpaper', 'Mudar papel de parede', 'Changer le fond d’écran', '更换壁纸', 'वॉलपेपर बदलें'],
  'menu.terminal': ['Abrir terminal', 'Open terminal', 'Abrir terminal', 'Ouvrir le terminal', '打开终端', 'टर्मिनल खोलें'],
  'menu.ver-cv': ['Ver cv.pdf', 'View cv.pdf', 'Ver cv.pdf', 'Voir cv.pdf', '查看 cv.pdf', 'cv.pdf देखें'],
  'escritorio.centro': ['Centro de software', 'Software center', 'Central de software', 'Centre logiciel', '软件中心', 'सॉफ़्टवेयर केंद्र'],
  'stack.WeftScan': ['Python · redes · seguridad', 'Python · networking · security', 'Python · redes · segurança', 'Python · réseaux · sécurité', 'Python · 网络 · 安全', 'Python · नेटवर्क · सुरक्षा'],
  // Nombres de proyecto que son frases en español (el resto son nombres propios)
  'nombre.simulador-terminal': ['Simulador de terminal', 'Terminal simulator', 'Simulador de terminal', 'Simulateur de terminal', '终端模拟器', 'टर्मिनल सिम्युलेटर'],
  'nombre.Microsoft-Office-Installer': ['Instalador de Microsoft Office', 'Microsoft Office Installer', 'Instalador do Microsoft Office', 'Installateur Microsoft Office', 'Microsoft Office 安装器', 'Microsoft Office इंस्टॉलर'],
  'nombre.Adobe-Genuine-Service-AGS-Alert': ['Quitar avisos de Adobe AGS', 'Remove Adobe AGS notices', 'Remover avisos do Adobe AGS', 'Supprimer les avisos d’Adobe AGS', '去除 Adobe AGS 提示', 'Adobe AGS अलर्ट हटाएँ'],
  'nav.readme-perfil': ['README del perfil', 'Profile README', 'README do perfil', 'README du profil', '个人资料 README', 'प्रोफ़ाइल README'],
  'nav.sin-readme-perfil': ['Este perfil no tiene README público.', 'This profile has no public README.', 'Este perfil não tem README público.', 'Ce profil n’a pas de README public.', '此个人资料没有公开的 README。', 'इस प्रोफ़ाइल में कोई सार्वजनिक README नहीं है।'],
  'nav.destacados': ['Repos destacados', 'Featured repos', 'Repositórios em destaque', 'Dépôts mis en avant', '精选仓库', 'प्रमुख रिपॉज़िटरी'],
  'nav.subir': ['Subir', 'Up', 'Subir', 'Remonter', '上一级', 'ऊपर'],
  'nav.tipo-carpeta': ['Carpeta', 'Folder', 'Pasta', 'Dossier', '文件夹', 'फ़ोल्डर'],
  'nav.tipo-archivo': ['Archivo', 'File', 'Arquivo', 'Fichier', '文件', 'फ़ाइल'],
  'nav.sin-archivos': ['Esta carpeta está vacía.', 'This folder is empty.', 'Esta pasta está vazia.', 'Ce dossier est vide.', '此文件夹为空。', 'यह फ़ोल्डर खाली है।'],
  'nav.pestana-resumen': ['Resumen', 'Overview', 'Resumo', 'Aperçu', '概览', 'सारांश'],
  'nav.pestana-repos': ['Repositorios', 'Repositories', 'Repositórios', 'Dépôts', '仓库', 'रिपॉज़िटरी'],
  'nav.pestana-readme': ['README', 'README', 'README', 'README', 'README', 'README'],
  'nav.pestana-archivos': ['Archivos', 'Files', 'Arquivos', 'Fichiers', '文件', 'फ़ाइलें'],
  'nav.recargar': ['Recargar', 'Reload', 'Recarregar', 'Actualiser', '重新加载', 'फिर से लोड करें'],
  'form.via.correo': ['Correo', 'Email', 'E-mail', 'E-mail', '邮件', 'ईमेल'],
  'form.via.linkedin': ['LinkedIn', 'LinkedIn', 'LinkedIn', 'LinkedIn', 'LinkedIn', 'LinkedIn'],
  'form.via.whatsapp': ['WhatsApp', 'WhatsApp', 'WhatsApp', 'WhatsApp', 'WhatsApp', 'WhatsApp'],
  'form.aviso-telefono': ['Escribe un número de WhatsApp válido (mínimo 8 dígitos).', 'Enter a valid WhatsApp number (at least 8 digits).', 'Digite um número de WhatsApp válido (mínimo 8 dígitos).', 'Saisissez un numéro WhatsApp valide (8 chiffres minimum).', '请输入有效的 WhatsApp 号码（至少 8 位数字）。', 'कृपया एक मान्य WhatsApp नंबर लिखें (कम से कम 8 अंक)।'],
  'form.r.responder': ['Responder por', 'Reply via', 'Responder por', 'Répondre par', '回复方式', 'जवाब देने का तरीका'],
  'form.copiado': ['¡Copiado!', 'Copied!', 'Copiado!', 'Copié !', '已复制！', 'कॉपी हो गया!'],
  'form.error-envio': ['No se pudo enviar desde aquí. Puedes intentar de nuevo o escribir por correo.', 'Couldn’t send from here. Try again or write by email.', 'Não foi possível enviar daqui. Tente novamente ou escreva por e-mail.', 'Envoi impossible depuis ici. Réessayez ou écrivez par e-mail.', '无法从这里发送。你可以重试，或通过邮件联系。', 'यहाँ से भेजा नहीं जा सका। फिर से कोशिश करें या ईमेल करें।'],
  'form.enviando': ['Enviando…', 'Sending…', 'Enviando…', 'Envoi…', '发送中…', 'भेजा जा रहा है…'],
  'form.q-ofrece': ['¿Qué necesitas?', 'What do you need?', 'O que você precisa?', 'De quoi avez-vous besoin ?', '你需要什么？', 'आपको क्या चाहिए?'],
  'form.opt.oferta': ['Oferta laboral', 'Job offer', 'Oferta de emprego', 'Offre d’emploi', '工作机会', 'नौकरी का प्रस्ताव'],
  'form.opt.freelance': ['Proyecto freelance', 'Freelance project', 'Projeto freelance', 'Projet freelance', '自由职业项目', 'फ़्रीलांस प्रोजेक्ट'],
  'form.opt.otro': ['Colaboración / otro', 'Collaboration / other', 'Colaboração / outro', 'Collaboration / autre', '合作 / 其他', 'सहयोग / अन्य'],
  'form.q-contacto': ['¿Cómo te respondo?', 'How should I reply?', 'Como posso responder?', 'Comment puis-je vous répondre ?', '我该如何回复你？', 'मैं आपको कैसे जवाब दूँ?'],
  'ajustes.clasico': ['Ubuntu clásico', 'Classic Ubuntu', 'Ubuntu clássico', 'Ubuntu classique', '经典 Ubuntu', 'क्लासिक Ubuntu'],
  'ajustes.idioma-ayuda': ['Cambia el idioma de toda la interfaz.', 'Changes the language of the whole interface.', 'Altera o idioma de toda a interface.', 'Change la langue de toute l’interface.', '更改整个界面的语言。', 'पूरे इंटरफ़ेस की भाषा बदलें।'],
  'atajo.ajustar': ['Ajustar la ventana a la mitad izquierda o derecha', 'Snap the window to the left or right half', 'Ajustar a janela à metade esquerda ou direita', 'Ajuster la fenêtre à la moitié gauche ou droite', '将窗口贴靠到左半或右半', 'विंडो को बाएँ या दाएँ आधे भाग में लगाएँ'],
  'mon.gh-repos': ['Repos públicos (GitHub)', 'Public repos (GitHub)', 'Repositórios públicos (GitHub)', 'Dépôts publics (GitHub)', '公开仓库（GitHub）', 'सार्वजनिक रिपॉज़िटरी (GitHub)'],
  'mon.gh-estrellas': ['Estrellas (GitHub)', 'Stars (GitHub)', 'Estrelas (GitHub)', 'Étoiles (GitHub)', '星标（GitHub）', 'स्टार (GitHub)'],
  'mon.gh-seguidores': ['Seguidores (GitHub)', 'Followers (GitHub)', 'Seguidores (GitHub)', 'Abonnés (GitHub)', '关注者（GitHub）', 'फ़ॉलोअर (GitHub)'],
  'mon.gh-sin': ['sin datos (límite de GitHub o sin conexión)', 'no data (GitHub limit or offline)', 'sem dados (limite do GitHub ou sem conexão)', 'aucune donnée (limite GitHub ou hors ligne)', '暂无数据（GitHub 限额或离线）', 'कोई डेटा नहीं (GitHub सीमा या ऑफ़लाइन)'],
  'exp.vista': ['Vista previa', 'Preview', 'Pré-visualização', 'Aperçu', '预览', 'पूर्वावलोकन'],
  'exp.vista-pdf': ['Documento PDF: doble clic o Enter para verlo.', 'PDF document: double-click or press Enter to view it.', 'Documento PDF: clique duplo ou Enter para ver.', 'Document PDF : double-clic ou Entrée pour le voir.', 'PDF 文档：双击或按 Enter 查看。', 'PDF दस्तावेज़: देखने के लिए डबल-क्लिक करें या Enter दबाएँ।'],
  'term.github-abriendo': ['Abriendo github.com/Matthew-Garay en el navegador…', 'Opening github.com/Matthew-Garay in the browser…', 'Abrindo github.com/Matthew-Garay no navegador…', 'Ouverture de github.com/Matthew-Garay dans le navigateur…', '正在浏览器中打开 github.com/Matthew-Garay…', 'ब्राउज़र में github.com/Matthew-Garay खोला जा रहा है…'],
  'form.plantilla.oferta': ['Hola Matthew, te escribo por una oportunidad laboral. Nos interesa tu perfil de Ingeniería en Sistemas. ¿Podemos conversar?', 'Hi Matthew, I’m writing about a job opportunity. Your profile fits what we need. Could we talk?', 'Olá Matthew, escrevo sobre uma oportunidade de trabalho. Seu perfil nos interessa. Podemos conversar?', 'Bonjour Matthew, je vous écris au sujet d’une opportunité d’emploi. Votre profil nous intéresse. Peut-on en discuter ?', '你好 Matthew，我想和你谈一个工作机会。你的背景很符合我们的需要，方便聊一聊吗？', 'नमस्ते Matthew, मैं एक नौकरी के अवसर के बारे में लिख रहा/रही हूँ। आपकी प्रोफ़ाइल हमारी ज़रूरत से मेल खाती है। क्या हम बात कर सकते हैं?'],
  'form.plantilla.freelance': ['Hola Matthew, tengo un proyecto de software y quisiera cotizarlo contigo. Te comparto el alcance general: ', 'Hi Matthew, I have a software project and would like a quote from you. Here is a general scope: ', 'Olá Matthew, tenho um projeto de software e gostaria de um orçamento com você. Segue o escopo geral: ', 'Bonjour Matthew, j’ai un projet logiciel et j’aimerais un devis avec vous. Voici le périmètre général : ', '你好 Matthew，我有一个软件项目，想请你报价。大致范围如下：', 'नमस्ते Matthew, मेरे पास एक सॉफ़्टवेयर प्रोजेक्ट है और मैं आपसे कोटेशन लेना चाहता/चाहती हूँ। सामान्य दायरा यह है: '],
  'form.plantilla.soporte': ['Hola Matthew, necesito apoyo de soporte técnico TI. El problema es: ', 'Hi Matthew, I need IT technical support. The problem is: ', 'Olá Matthew, preciso de suporte técnico de TI. O problema é: ', 'Bonjour Matthew, j’ai besoin d’un support technique informatique. Le problème est : ', '你好 Matthew，我需要 IT 技术支持。问题是：', 'नमस्ते Matthew, मुझे IT तकनीकी सहायता चाहिए। समस्या यह है: '],
  'form.plantilla.otro': ['Hola Matthew, quisiera conversar sobre una colaboración: ', 'Hi Matthew, I’d like to talk about a collaboration: ', 'Olá Matthew, gostaria de conversar sobre uma colaboração: ', 'Bonjour Matthew, j’aimerais discuter d’une collaboration : ', '你好 Matthew，我想聊聊合作的事情：', 'नमस्ते Matthew, मैं किसी सहयोग के बारे में बात करना चाहता/चाहती हूँ: '],
  'form.ph.linkedin': ['URL o usuario de LinkedIn', 'LinkedIn URL or username', 'URL ou usuário do LinkedIn', 'URL ou nom d’utilisateur LinkedIn', 'LinkedIn 链接或用户名', 'LinkedIn URL या उपयोगकर्ता नाम'],
  'form.ph.whatsapp': ['Número con código de país', 'Phone number with country code', 'Número com código do país', 'Numéro avec indicatif pays', '带国家代码的电话号码', 'देश कोड के साथ फ़ोन नंबर'],
  'form.copiar': ['Copiar correo', 'Copy email', 'Copiar e-mail', 'Copier l’e-mail', '复制邮箱', 'ईमेल कॉपी करें'],
  'form.reintentar': ['Reintentar', 'Try again', 'Tentar novamente', 'Réessayer', '重试', 'फिर से कोशिश करें'],
  'form.respaldo': ['Escribir por correo', 'Write by email', 'Escrever por e-mail', 'Écrire par e-mail', '通过邮件联系', 'ईमेल से लिखें'],
  'form.ok': ['¡Mensaje enviado! Te responderé pronto.', 'Message sent! I’ll reply soon.', 'Mensagem enviada! Responderei em breve.', 'Message envoyé ! Je répondrai bientôt.', '消息已发送！我会尽快回复。', 'संदेश भेज दिया गया! मैं जल्द जवाब दूँगा/दूँगी।'],
  'app.formulario': ['enviar mensaje', 'send message', 'enviar mensagem', 'envoyer un message', '发送消息', 'संदेश भेजें'],
  'contacto.abrir-form': ['Escribir un mensaje', 'Write a message', 'Escrever uma mensagem', 'Écrire un message', '写消息', 'संदेश लिखें'],
  'tray.terminada': ['terminada', 'completed', 'concluída', 'terminée', '已完成', 'पूरी'],
};

let LANG = 'es';
const oyentesIdioma = [];

// Texto en el idioma actual. "vars" reemplaza {nombre}. Sin traducción, se usa el español.
function tr(clave, vars) {
  const fila = STR[clave];
  let s = fila ? (fila[IDX[LANG]] ?? fila[0]) : clave;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll('{' + k + '}', v);
  return s;
}

// Idioma guardado, o el del navegador (es, en, pt, fr, zh o hi), o español.
function idiomaInicial() {
  const guardado = localStorage.getItem('portfolio_lang');
  if (IDIOMAS[guardado]) return guardado;
  for (const l of navigator.languages || [navigator.language]) {
    const base = (l || '').slice(0, 2).toLowerCase();
    if (IDIOMAS[base]) return base;
  }
  return 'es';
}

// Traduce los nodos con data-i18n dentro de "raiz" (la página entera o una ventana).
function traducir(raiz) {
  raiz.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = tr(el.dataset.i18n); });
  raiz.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = tr(el.dataset.i18nHtml); });
  raiz.querySelectorAll('[data-i18n-attr]').forEach(el => {
    for (const par of el.dataset.i18nAttr.split(';')) {
      const [attr, clave] = par.split(':');
      if (attr && clave) el.setAttribute(attr, tr(clave));
    }
  });
}

// Pone el idioma: atributo lang, título, descripción y el resto de la página. Avisa a las apps que dibujan texto.
function aplicarIdioma(codigo) {
  LANG = IDIOMAS[codigo] ? codigo : 'es';
  document.documentElement.lang = LANG;
  document.title = tr('meta.titulo');
  document.querySelector('meta[name="description"]')?.setAttribute('content', tr('meta.descripcion'));
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', tr('meta.titulo'));
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', tr('meta.og.descripcion'));
  traducir(document);
  actualizarSelectorIdioma();
  oyentesIdioma.forEach(f => f());
}

// Cambia el idioma al instante y lo guarda para la próxima visita.
function setIdioma(codigo) {
  if (!IDIOMAS[codigo]) return false;
  localStorage.setItem('portfolio_lang', codigo);
  aplicarIdioma(codigo);
  return true;
}

// Las apps que dibujan texto con JavaScript se registran aquí para volver a dibujarse al cambiar de idioma.
const alCambiarIdioma = fn => oyentesIdioma.push(fn);

// Nombre de un proyecto en el idioma actual. Los nombres propios (WeftScan, SIDE-B...) no tienen traducción y se muestran tal cual.
const nombreDe = p => (STR['nombre.' + p.id] ? tr('nombre.' + p.id) : p.nombre);
// Pila tecnológica: solo se traduce la que tiene palabras comunes (redes, seguridad); el resto son nombres de tecnologías.
const stackDe = p => (STR['stack.' + p.id] ? tr('stack.' + p.id) : p.stack);

// Bandera de un idioma (SVG local en assets/flags). Un emoji de bandera se vería como letras en Windows.
function banderaEl(codigo) {
  const img = document.createElement('img');
  img.className = 'bandera';
  img.src = `assets/flags/${IDIOMAS[codigo].bandera}.svg`;
  img.alt = '';
  img.width = 20;
  img.height = 14;
  return img;
}

// Selector de la barra superior: botón con bandera y código, y un menú con los seis idiomas.
// Se navega con flechas, Enter o Espacio; Escape cierra el menú y devuelve el foco al botón.
let idiomaAbierto = false;
function pintarSelectorIdioma() {
  const btn = document.getElementById('idioma');
  if (!btn) return;
  const wrap = btn.parentElement;
  const lista = Object.assign(document.createElement('ul'), { id: 'idioma-lista', className: 'idioma-lista', role: 'listbox', hidden: true });
  lista.setAttribute('aria-label', tr('top.idioma.title'));
  lista.replaceChildren(...Object.entries(IDIOMAS).map(([codigo, i]) => {
    const li = Object.assign(document.createElement('li'), { role: 'option', tabIndex: -1 });
    li.dataset.codigo = codigo;
    li.append(banderaEl(codigo), Object.assign(document.createElement('span'), { textContent: i.nombre }), Object.assign(document.createElement('small'), { textContent: i.codigo }));
    li.addEventListener('click', () => { setIdioma(codigo); cerrarIdioma(true); });
    li.addEventListener('keydown', e => {
      const items = [...lista.children];
      const k = items.indexOf(li);
      if (e.key === 'ArrowDown') items[(k + 1) % items.length].focus();
      else if (e.key === 'ArrowUp') items[(k - 1 + items.length) % items.length].focus();
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIdioma(codigo); cerrarIdioma(true); }
      else if (e.key === 'Escape') cerrarIdioma(true);
    });
    return li;
  }));
  wrap.append(lista);
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-controls', 'idioma-lista');
  btn.addEventListener('click', () => (idiomaAbierto ? cerrarIdioma(false) : abrirIdioma()));
  btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' && !idiomaAbierto) { e.preventDefault(); abrirIdioma(true); } });
  document.addEventListener('click', e => { if (idiomaAbierto && !wrap.contains(e.target)) cerrarIdioma(false); });
  actualizarSelectorIdioma();
}
function abrirIdioma(enfocar = false) {
  const lista = document.getElementById('idioma-lista');
  if (!lista) return;
  idiomaAbierto = true;
  lista.hidden = false;
  document.getElementById('idioma').setAttribute('aria-expanded', 'true');
  const actual = lista.querySelector(`[data-codigo="${LANG}"]`) || lista.firstElementChild;
  if (enfocar) actual.focus(); else actual.focus({ preventScroll: true });
}
function cerrarIdioma(devolverFoco) {
  const lista = document.getElementById('idioma-lista');
  const btn = document.getElementById('idioma');
  if (!lista || !btn) return;
  idiomaAbierto = false;
  lista.hidden = true;
  btn.setAttribute('aria-expanded', 'false');
  if (devolverFoco) btn.focus({ preventScroll: true });
}
// Refleja el idioma actual en el botón y en el menú (aria-selected y bandera).
function actualizarSelectorIdioma() {
  const btn = document.getElementById('idioma');
  if (!btn) return;
  btn.replaceChildren(banderaEl(LANG), Object.assign(document.createElement('span'), { textContent: IDIOMAS[LANG].codigo }));
  btn.title = tr('top.idioma.title');
  document.querySelectorAll('#idioma-lista [role="option"]').forEach(li => li.setAttribute('aria-selected', String(li.dataset.codigo === LANG)));
}

pintarSelectorIdioma();
aplicarIdioma(idiomaInicial());
