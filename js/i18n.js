// Idiomas: español, English, português y français.
// Diccionario central: cada clave tiene la traducción en este orden: es, en, pt, fr.
// Si falta una traducción se usa el español. Nombres propios y marcas no se traducen
// (Matthew Garay, TESCo, WeftScan, SIDE-B, MG-Toolkit, GitHub, Cloudflare).
// Para texto estático en HTML: data-i18n="clave" (texto), data-i18n-html="clave" (con etiquetas),
// data-i18n-attr="atributo:clave;otro:clave" (atributos). Para texto dinámico: tr("clave", { variable }).

const IDIOMAS = {
  es: { nombre: 'Español', codigo: 'ES' },
  en: { nombre: 'English', codigo: 'EN' },
  pt: { nombre: 'Português', codigo: 'PT' },
  fr: { nombre: 'Français', codigo: 'FR' },
};
const IDX = { es: 0, en: 1, pt: 2, fr: 3 };

const STR = {
  // Página y metadatos
  'meta.titulo': ['Matthew Garay — Ingeniero en Sistemas Computacionales', 'Matthew Garay — Computer Systems Engineer', 'Matthew Garay — Engenheiro em Sistemas Computacionais', 'Matthew Garay — Ingénieur en systèmes informatiques'],
  'meta.descripcion': ['Matthew Garay, ingeniero en sistemas computacionales (egresado de TESCo): desarrollo de software, soporte técnico, bases de datos e infraestructura. Proyectos, repositorios de GitHub y contacto.', 'Matthew Garay, computer systems engineer (TESCo graduate): software development, IT support, databases and infrastructure. Projects, GitHub repositories and contact.', 'Matthew Garay, engenheiro em sistemas computacionais (formado pelo TESCo): desenvolvimento de software, suporte técnico, bancos de dados e infraestrutura. Projetos, repositórios do GitHub e contato.', 'Matthew Garay, ingénieur en systèmes informatiques (diplômé du TESCo) : développement logiciel, support technique, bases de données et infrastructure. Projets, dépôts GitHub et contact.'],
  'meta.og.descripcion': ['Ingeniero en sistemas computacionales: desarrollo de software, soporte técnico, bases de datos e infraestructura.', 'Computer systems engineer: software development, IT support, databases and infrastructure.', 'Engenheiro em sistemas computacionais: desenvolvimento de software, suporte técnico, bancos de dados e infraestrutura.', 'Ingénieur en systèmes informatiques : développement logiciel, support technique, bases de données et infrastructure.'],

  // Barra superior, vista de Actividades y dock
  'top.actividades': ['Actividades', 'Activities', 'Atividades', 'Activités'],
  'top.actividades.title': ['Actividades (Ctrl+Esc)', 'Activities (Ctrl+Esc)', 'Atividades (Ctrl+Esc)', 'Activités (Ctrl+Échap)'],
  'top.escritorio': ['Escritorio', 'Desktop', 'Área de trabalho', 'Bureau'],
  'top.atajos': ['Atajos', 'Shortcuts', 'Atalhos', 'Raccourcis'],
  'top.atajos.title': ['Atajos de teclado (Ctrl+Alt+K)', 'Keyboard shortcuts (Ctrl+Alt+K)', 'Atalhos de teclado (Ctrl+Alt+K)', 'Raccourcis clavier (Ctrl+Alt+K)'],
  'top.github.title': ['Actividad de GitHub (Ctrl+Alt+G)', 'GitHub activity (Ctrl+Alt+G)', 'Atividade do GitHub (Ctrl+Alt+G)', 'Activité GitHub (Ctrl+Alt+G)'],
  'top.estado.title': ['Wi-Fi, sonido, tema y apagar', 'Wi-Fi, sound, theme and power off', 'Wi-Fi, som, tema e desligar', 'Wi-Fi, son, thème et arrêt'],
  'top.idioma.title': ['Idioma', 'Language', 'Idioma', 'Langue'],
  'top.reloj.title': ['Ajustes del sistema', 'System settings', 'Configurações do sistema', 'Paramètres du système'],
  'top.en-linea': ['en línea', 'online', 'online', 'en ligne'],
  'vista.buscar': ['Escribe para buscar una app…', 'Type to search for an app…', 'Digite para buscar um app…', 'Tapez pour chercher une app…'],
  'vista.buscar.aria': ['Buscar aplicaciones', 'Search apps', 'Buscar aplicativos', 'Rechercher des apps'],
  'vista.pie': ['Escribe para buscar · Flechas para moverte · Enter abre · Esc cierra', 'Type to search · Arrows to move · Enter opens · Esc closes', 'Digite para buscar · Setas para mover · Enter abre · Esc fecha', 'Tapez pour chercher · Flèches pour naviguer · Entrée ouvre · Échap ferme'],
  'vista.nada': ['Ninguna app ni proyecto coincide con la búsqueda.', 'No app or project matches your search.', 'Nenhum app ou projeto corresponde à busca.', 'Aucune app ni projet ne correspond à la recherche.'],
  'vista.proyecto': ['proyecto', 'project', 'projeto', 'projet'],
  'dock.abierta': ['(abierta)', '(open)', '(aberto)', '(ouvert)'],

  // Nombres de ventanas (los nombres de archivo se quedan igual en todos los idiomas)
  'app.proyectos': ['centro de software', 'software center', 'central de software', 'centre logiciel'],
  'app.navegador': ['navegador', 'browser', 'navegador', 'navigateur'],
  'app.explorador': ['archivos', 'files', 'arquivos', 'fichiers'],
  'app.buscaminas': ['buscaminas', 'minesweeper', 'campo minado', 'démineur'],
  'app.lienzo': ['lienzo', 'paint', 'tela', 'dessin'],
  'app.serpiente': ['serpiente', 'snake', 'cobra', 'serpent'],
  'app.calculadora': ['calculadora', 'calculator', 'calculadora', 'calculatrice'],
  'app.contacto': ['contacto.vcf', 'contact.vcf', 'contato.vcf', 'contact.vcf'],

  // Arranque
  'boot.titulo': ['Arranque de Matthew OS', 'Matthew OS startup', 'Inicialização do Matthew OS', 'Démarrage de Matthew OS'],
  'boot.bienvenido': ['Bienvenido', 'Welcome', 'Bem-vindo', 'Bienvenue'],
  'boot.rol': ['Ingeniero en Sistemas Computacionales · Auxiliar de soporte de TI', 'Computer Systems Engineer · IT support assistant', 'Engenheiro em Sistemas Computacionais · Assistente de suporte de TI', 'Ingénieur en systèmes informatiques · Assistant support informatique'],
  'boot.paso.pantalla': ['Preparando la pantalla', 'Preparing the screen', 'Preparando a tela', "Préparation de l'écran"],
  'boot.paso.archivos': ['Montando archivos ({n} elementos)', 'Mounting files ({n} items)', 'Montando arquivos ({n} itens)', 'Montage des fichiers ({n} éléments)'],
  'boot.paso.habilidades': ['Cargando habilidades ({n} grupos)', 'Loading skills ({n} groups)', 'Carregando habilidades ({n} grupos)', 'Chargement des compétences ({n} groupes)'],
  'boot.paso.proyectos': ['Cargando proyectos ({n})', 'Loading projects ({n})', 'Carregando projetos ({n})', 'Chargement des projets ({n})'],
  'boot.paso.github': ['Conectando con GitHub', 'Connecting to GitHub', 'Conectando ao GitHub', 'Connexion à GitHub'],
  'boot.paso.escritorio': ['Abriendo el escritorio', 'Opening the desktop', 'Abrindo a área de trabalho', 'Ouverture du bureau'],
  'boot.nota.sin-respuesta': ['sin respuesta en 4 s, se continúa', 'no response in 4 s, continuing', 'sem resposta em 4 s, continuando', 'pas de réponse en 4 s, on continue'],
  'boot.nota.sin-datos': ['sin datos en vivo', 'no live data', 'sem dados ao vivo', 'pas de données en direct'],
  'boot.nota.repos': ['{r} repos · {c} commit(s) hoy', '{r} repos · {c} commit(s) today', '{r} repos · {c} commit(s) hoje', '{r} dépôts · {c} commit(s) aujourd’hui'],
  'aviso.disponible': ['Matthew está disponible para trabajar', 'Matthew is available for work', 'Matthew está disponível para trabalhar', 'Matthew est disponible pour travailler'],
  'aviso.contactar': ['Contactar', 'Contact', 'Contato', 'Contact'],

  // Sobre mí (sobre-mi.md)
  'sobre.rol': ['Ingeniero en Sistemas Computacionales (Egresado - TESCo)', 'Computer Systems Engineer (TESCo graduate)', 'Engenheiro em Sistemas Computacionais (formado pelo TESCo)', 'Ingénieur en systèmes informatiques (diplômé du TESCo)'],
  'sobre.lema': ['Desarrollo de software, soporte técnico e infraestructura: lo que construyo sale de resolver problemas reales.', 'Software development, IT support and infrastructure: what I build comes from solving real problems.', 'Desenvolvimento de software, suporte técnico e infraestrutura: o que construo nasce de resolver problemas reais.', 'Développement logiciel, support technique et infrastructure : ce que je construis naît de problèmes réels.'],
  'sobre.disponible': ['Disponible (Tiempo completo / Freelance)', 'Available (Full-time / Freelance)', 'Disponível (Tempo integral / Freelance)', 'Disponible (Temps plein / Freelance)'],
  'sobre.hire': ['(o escribe <b>hire</b> en la terminal)', '(or type <b>hire</b> in the terminal)', '(ou digite <b>hire</b> no terminal)', '(ou tapez <b>hire</b> dans le terminal)'],
  'sobre.ver': ['Ver proyectos', 'View projects', 'Ver projetos', 'Voir les projets'],
  'sobre.contactar': ['Contactar', 'Contact', 'Contato', 'Contact'],
  'sobre.estudia': ['estudia', 'studies', 'estuda', 'études'],
  'sobre.estudia.valor': ['Ingeniería en Sistemas Computacionales · TESCo (egresado)', 'Computer Systems Engineering · TESCo (graduate)', 'Engenharia em Sistemas Computacionais · TESCo (formado)', 'Ingénierie en systèmes informatiques · TESCo (diplômé)'],
  'sobre.ubicacion': ['ubicación', 'location', 'localização', 'localisation'],
  'sobre.perfil': ['Tengo un perfil híbrido: desarrollo software y soluciones web, doy soporte técnico, gestiono bases de datos y me ocupo de infraestructura. Muchos de mis proyectos nacen de problemas reales que veo en el día a día del soporte.', 'I have a hybrid profile: I develop software and web solutions, provide technical support, manage databases and look after infrastructure. Many of my projects start from real problems I see in day-to-day support.', 'Tenho um perfil híbrido: desenvolvo software e soluções web, presto suporte técnico, gerencio bancos de dados e cuido da infraestrutura. Muitos dos meus projetos nascem de problemas reais que vejo no dia a dia do suporte.', 'J’ai un profil hybride : je développe des logiciels et des solutions web, j’assure le support technique, je gère des bases de données et l’infrastructure. Beaucoup de mes projets naissent de problèmes réels rencontrés au quotidien.'],
  'sobre.experiencia': ['Experiencia', 'Experience', 'Experiência', 'Expérience'],
  'sobre.puesto': ['Auxiliar de soporte de TI', 'IT support assistant', 'Assistente de suporte de TI', 'Assistant support informatique'],
  'sobre.puesto.1': ['Atiendo incidencias de usuarios: equipos, red, impresoras y cuentas.', 'I handle user tickets: computers, network, printers and accounts.', 'Atendo chamados de usuários: equipamentos, rede, impressoras e contas.', 'Je traite les demandes des utilisateurs : postes, réseau, imprimantes et comptes.'],
  'sobre.puesto.2': ['Gestiono bases de datos e infraestructura, y convierto las tareas repetidas del soporte en herramientas propias como el instalador de Office.', 'I manage databases and infrastructure, and turn repetitive support tasks into my own tools, like the Office installer.', 'Gerencio bancos de dados e infraestrutura, e transformo tarefas repetitivas do suporte em ferramentas próprias, como o instalador do Office.', 'Je gère des bases de données et l’infrastructure, et je transforme les tâches répétitives du support en outils maison, comme l’installeur d’Office.'],
  'sobre.stack': ['Stack', 'Stack', 'Stack', 'Stack'],
  'sobre.stack.principal': ['Principal', 'Core', 'Principal', 'Principal'],
  'sobre.stack.secundario': ['Secundario / soporte', 'Secondary / support', 'Secundário / suporte', 'Secondaire / support'],

  // Contacto y formulario
  'contacto.intro': ['¿Tienes un proyecto o una vacante? Escríbeme. Para ver disponibilidad en la terminal, escribe <b>hire</b>.', 'Do you have a project or a job opening? Write to me. To see my availability in the terminal, type <b>hire</b>.', 'Tem um projeto ou uma vaga? Escreva para mim. Para ver a disponibilidade no terminal, digite <b>hire</b>.', 'Un projet ou un poste à pourvoir ? Écrivez-moi. Pour voir ma disponibilité dans le terminal, tapez <b>hire</b>.'],
  'contacto.correo': ['correo', 'email', 'correio', 'courriel'],
  'contacto.telefono': ['teléfono', 'phone', 'telefone', 'téléphone'],
  'form.titulo': ['Escríbeme un mensaje', 'Send me a message', 'Envie-me uma mensagem', 'Écrivez-moi un message'],
  'form.nombre': ['Nombre', 'Name', 'Nome', 'Nom'],
  'form.correo-remitente': ['Tu correo', 'Your email', 'Seu e-mail', 'Votre e-mail'],
  'form.tipo': ['Tipo de consulta', 'Type of inquiry', 'Tipo de consulta', 'Type de demande'],
  'form.tipo.soporte': ['Soporte TI', 'IT support', 'Suporte de TI', 'Support informatique'],
  'form.tipo.desarrollo': ['Desarrollo de software', 'Software development', 'Desenvolvimento de software', 'Développement logiciel'],
  'form.tipo.vacante': ['Vacante', 'Job opening', 'Vaga de emprego', 'Poste à pourvoir'],
  'form.tipo.freelance': ['Freelance', 'Freelance', 'Freelance', 'Freelance'],
  'form.mensaje': ['Mensaje', 'Message', 'Mensagem', 'Message'],
  'form.enviar': ['Enviar mensaje', 'Send message', 'Enviar mensagem', 'Envoyer le message'],
  'form.enviando': ['Enviando…', 'Sending…', 'Enviando…', 'Envoi en cours…'],
  'form.ok': ['Mensaje enviado. Te respondo pronto.', 'Message sent. I will reply soon.', 'Mensagem enviada. Respondo em breve.', 'Message envoyé. Je réponds rapidement.'],
  'form.error': ['No se pudo enviar el mensaje. Revisa tu conexión o escríbeme directamente.', 'The message could not be sent. Check your connection or write to me directly.', 'Não foi possível enviar a mensagem. Verifique sua conexão ou escreva diretamente.', 'Le message n’a pas pu être envoyé. Vérifiez votre connexion ou écrivez-moi directement.'],
  'form.reintentar': ['Reintentar', 'Try again', 'Tentar novamente', 'Réessayer'],
  'form.respaldo': ['Escribir por correo', 'Write by email', 'Escrever por e-mail', 'Écrire par e-mail'],
  'form.requerido': ['Completa los campos marcados con *.', 'Fill in the fields marked with *.', 'Preencha os campos marcados com *.', 'Remplissez les champs marqués d’un *.'],
  'form.correo-invalido': ['Escribe un correo válido.', 'Enter a valid email address.', 'Digite um e-mail válido.', 'Saisissez une adresse e-mail valide.'],
  'form.nota': ['El mensaje llega a mi correo a través de FormSubmit, un servicio gratuito de formularios.', 'Messages reach my inbox through FormSubmit, a free form service.', 'As mensagens chegam ao meu e-mail pelo FormSubmit, um serviço gratuito de formulários.', 'Les messages arrivent dans ma boîte mail via FormSubmit, un service gratuit de formulaires.'],
  'form.vcard': ['Descargar tarjeta (.vcf)', 'Download contact card (.vcf)', 'Baixar cartão de contato (.vcf)', 'Télécharger la carte de contact (.vcf)'],
  'form.hacia-contacto': ['Mensaje', 'Message', 'Mensagem', 'Message'],

  // Explorador de archivos
  'exp.atras': ['Atrás', 'Back', 'Voltar', 'Retour'],
  'exp.arriba': ['Subir a la carpeta de arriba', 'Up one folder', 'Subir uma pasta', 'Dossier parent'],
  'exp.acceso': ['Accesos rápidos', 'Quick access', 'Acesso rápido', 'Accès rapides'],
  'exp.vacia': ['Esta carpeta está vacía.', 'This folder is empty.', 'Esta pasta está vazia.', 'Ce dossier est vide.'],
  'exp.elemento': ['elemento', 'item', 'item', 'élément'],
  'exp.elementos': ['elementos', 'items', 'itens', 'éléments'],
  'exp.doble': ['Doble clic o Enter para abrir.', 'Double-click or press Enter to open.', 'Clique duplo ou Enter para abrir.', 'Double-cliquez ou appuyez sur Entrée pour ouvrir.'],
  'exp.tipo': ['tipo', 'type', 'tipo', 'type'],
  'exp.contiene': ['contiene', 'contains', 'contém', 'contient'],
  'exp.abre': ['abre', 'opens', 'abre', 'ouvre'],
  'exp.tipo.carpeta': ['Carpeta', 'Folder', 'Pasta', 'Dossier'],
  'exp.tipo.proyecto': ['Proyecto', 'Project', 'Projeto', 'Projet'],
  'exp.tipo.texto': ['Texto', 'Text', 'Texto', 'Texte'],
  'exp.tipo.accion': ['Acción', 'Action', 'Ação', 'Action'],
  'exp.tipo.programa': ['Programa', 'Program', 'Programa', 'Programme'],
  'exp.tipo.documento': ['Documento', 'Document', 'Documento', 'Document'],
  'exp.abre.ficha': ['su ficha en el centro de software', 'its page in the software center', 'sua ficha na central de software', 'sa fiche dans le centre logiciel'],
  'exp.abre.cat': ['la terminal con cat', 'the terminal with cat', 'o terminal com cat', 'le terminal avec cat'],
  'exp.abre.ventana': ['una ventana', 'a window', 'uma janela', 'une fenêtre'],
  'exp.accion.vcard': ['descarga una tarjeta de contacto', 'downloads a contact card', 'baixa um cartão de contato', 'télécharge une carte de contact'],

  // Centro de software
  'centro.intro': ['{n} proyectos públicos. Cada ficha dice qué resuelve, con qué está hecho y dónde verlo.', '{n} public projects. Each card says what it solves, what it is built with and where to see it.', '{n} projetos públicos. Cada ficha diz o que resolve, com o que foi feito e onde ver.', '{n} projets publics. Chaque fiche indique le problème résolu, les technologies utilisées et où le voir.'],
  'centro.destacadas': ['Destacadas', 'Featured', 'Destaques', 'À la une'],
  'centro.mas': ['Más proyectos', 'More projects', 'Mais projetos', 'Autres projets'],
  'centro.problema': ['Problema que resuelve:', 'Problem it solves:', 'Problema que resolve:', 'Problème résolu :'],
  'centro.stack': ['Stack técnico:', 'Tech stack:', 'Stack técnica:', 'Stack technique :'],
  'centro.codigo': ['Código en GitHub', 'Code on GitHub', 'Código no GitHub', 'Code sur GitHub'],
  'centro.demo': ['Demo', 'Demo', 'Demo', 'Démo'],
  'centro.pendiente': ['Repo/Demo pendiente de enlazar', 'Repo/Demo link pending', 'Repo/Demo com link pendente', 'Repo/Démo : lien en attente'],
  'centro.detalle': ['Ver detalle', 'View details', 'Ver detalhes', 'Voir le détail'],
  'centro.volver': ['‹ Todos los proyectos', '‹ All projects', '‹ Todos os projetos', '‹ Tous les projets'],
  'centro.desde': ['desde', 'since', 'desde', 'depuis'],
  'centro.caso.problema': ['problema', 'problem', 'problema', 'problème'],
  'centro.caso.solucion': ['solución', 'solution', 'solução', 'solution'],
  'centro.caso.resultado': ['resultado', 'result', 'resultado', 'résultat'],
  'centro.mas-en': ['Más en', 'More at', 'Mais em', 'Plus sur'],
  'proy.WeftScan': ['Escáner de red y auditoría de seguridad para Windows: descubre dispositivos, puertos abiertos y riesgos.', 'Network scanner and security audit for Windows: finds devices, open ports and risks.', 'Scanner de rede e auditoria de segurança para Windows: descobre dispositivos, portas abertas e riscos.', 'Scanner réseau et audit de sécurité pour Windows : découvre les appareils, les ports ouverts et les risques.'],
  'proy.simulador-terminal': ['Simulador web de CMD, PowerShell y Linux para practicar sin tocar tu equipo.', 'Web simulator of CMD, PowerShell and Linux to practice without touching your computer.', 'Simulador web de CMD, PowerShell e Linux para praticar sem mexer no seu computador.', 'Simulateur web de CMD, PowerShell et Linux pour s’entraîner sans toucher à votre ordinateur.'],
  'proy.Microsoft-Office-Installer': ['Instala Office LTSC 2024, 2021, 2019 y 2016 en Windows con un solo comando de PowerShell.', 'Installs Office LTSC 2024, 2021, 2019 and 2016 on Windows with one PowerShell command.', 'Instala o Office LTSC 2024, 2021, 2019 e 2016 no Windows com um único comando do PowerShell.', 'Installe Office LTSC 2024, 2021, 2019 et 2016 sous Windows avec une seule commande PowerShell.'],
  'proy.SIDE-B': ['Lo que suena en Windows, convertido en CD, cassette o tocadiscos 3D en el escritorio.', 'What plays on Windows, turned into a CD, cassette or 3D turntable on the desktop.', 'O que toca no Windows, transformado em CD, fita cassete ou toca-discos 3D na área de trabalho.', 'Ce qui joue sous Windows, transformé en CD, cassette ou platine 3D sur le bureau.'],
  'proy.MG-Toolkit': ['Herramientas de limpieza, optimización y reparación de Windows 10 y 11 en un solo archivo .bat.', 'Cleaning, optimization and repair tools for Windows 10 and 11 in a single .bat file.', 'Ferramentas de limpeza, otimização e reparação do Windows 10 e 11 em um único arquivo .bat.', 'Outils de nettoyage, d’optimisation et de réparation pour Windows 10 et 11 dans un seul fichier .bat.'],
  'proy.museo-3d': ['Museo de arte en 3D dentro del navegador, hecho con Three.js.', '3D art museum inside the browser, built with Three.js.', 'Museu de arte em 3D dentro do navegador, feito com Three.js.', 'Musée d’art en 3D dans le navigateur, réalisé avec Three.js.'],
  'proy.qr-studio': ['Generador de códigos QR con logo, patrones, colores y degradados.', 'QR code generator with logo, patterns, colors and gradients.', 'Gerador de códigos QR com logo, padrões, cores e degradês.', 'Générateur de codes QR avec logo, motifs, couleurs et dégradés.'],
  'proy.Adobe-Genuine-Service-AGS-Alert': ['Script de PowerShell que detiene y desactiva Adobe Genuine Service para quitar sus avisos de Acrobat. Es reversible.', 'PowerShell script that stops and disables Adobe Genuine Service to remove its Acrobat alerts. Reversible.', 'Script do PowerShell que para e desativa o Adobe Genuine Service para remover os avisos do Acrobat. É reversível.', 'Script PowerShell qui arrête et désactive Adobe Genuine Service pour supprimer ses alertes Acrobat. Réversible.'],

  // Problema que resuelve cada proyecto (ficha del centro)
  'res.WeftScan': ['En una red de oficina nadie sabe qué equipos hay conectados ni cuáles exponen servicios inseguros.', 'In an office network, nobody knows which devices are connected or which ones expose insecure services.', 'Em uma rede de escritório, ninguém sabe quais equipamentos estão conectados nem quais expõem serviços inseguros.', 'Dans un réseau de bureau, personne ne sait quels appareils sont connectés ni lesquels exposent des services dangereux.'],
  'res.simulador-terminal': ['Practicar comandos sin el riesgo de borrar archivos reales en tu propio equipo.', 'Practice commands without the risk of deleting real files on your own computer.', 'Praticar comandos sem o risco de apagar arquivos reais no seu próprio computador.', 'S’entraîner aux commandes sans risquer d’effacer de vrais fichiers sur votre ordinateur.'],
  'res.Microsoft-Office-Installer': ['Instalar Office a mano en cada equipo es lento y repetitivo en el día a día del soporte.', 'Installing Office by hand on every computer is slow and repetitive in day-to-day support.', 'Instalar o Office manualmente em cada computador é lento e repetitivo no dia a dia do suporte.', 'Installer Office à la main sur chaque poste est lent et répétitif au quotidien.'],
  'res.SIDE-B': ['Convierte lo que suena en Windows en un escritorio de discos y tarjetas para compartir.', 'Turns whatever plays on Windows into a desktop of discs and cards to share.', 'Transforma o que toca no Windows em uma área de trabalho de discos e cartões para compartilhar.', 'Transforme ce qui joue sous Windows en un bureau de disques et de cartes à partager.'],
  'res.MG-Toolkit': ['Limpieza, optimización y reparación de Windows 10 y 11 en un solo archivo.', 'Cleaning, optimization and repair of Windows 10 and 11 in a single file.', 'Limpeza, otimização e reparo do Windows 10 e 11 em um único arquivo.', 'Nettoyage, optimisation et réparation de Windows 10 et 11 dans un seul fichier.'],
  'res.museo-3d': ['Visitar un museo de arte en 3D desde el navegador, sin instalar nada.', 'Visit a 3D art museum from the browser, without installing anything.', 'Visitar um museu de arte em 3D pelo navegador, sem instalar nada.', 'Visiter un musée d’art en 3D depuis le navigateur, sans rien installer.'],
  'res.qr-studio': ['Crear códigos QR con logo, patrones y colores sin salir del navegador.', 'Create QR codes with a logo, patterns and colors without leaving the browser.', 'Criar códigos QR com logo, padrões e cores sem sair do navegador.', 'Créer des codes QR avec logo, motifs et couleurs sans quitter le navigateur.'],
  'res.Adobe-Genuine-Service-AGS-Alert': ['Quitar los avisos de Acrobat desactivando Adobe Genuine Service. Es reversible.', 'Remove Acrobat alerts by disabling Adobe Genuine Service. It is reversible.', 'Remover os avisos do Acrobat desativando o Adobe Genuine Service. É reversível.', 'Supprimer les alertes d’Acrobat en désactivant Adobe Genuine Service. Réversible.'],

  // GitHub (barra superior)
  'gh.sin-datos': ['github: sin datos', 'github: no data', 'github: sem dados', 'github : pas de données'],
  'gh.commits-hoy': ['commits hoy: {n}', 'commits today: {n}', 'commits hoje: {n}', 'commits aujourd’hui : {n}'],

  // Navegador
  'nav.atras': ['Atrás', 'Back', 'Voltar', 'Retour'],
  'nav.adelante': ['Adelante', 'Forward', 'Avançar', 'Suivant'],
  'nav.inicio': ['Inicio', 'Home', 'Início', 'Accueil'],
  'nav.direccion': ['Dirección', 'Address', 'Endereço', 'Adresse'],
  'nav.cargando': ['cargando…', 'loading…', 'carregando…', 'chargement…'],
  'nav.marcadores': ['Marcadores', 'Bookmarks', 'Favoritos', 'Signets'],
  'nav.pestana': ['(pestaña nueva)', '(new tab)', '(nova aba)', '(nouvel onglet)'],
  'nav.explorador': ['Explorador de GitHub', 'GitHub explorer', 'Explorador do GitHub', 'Explorateur GitHub'],
  'nav.buscar': ['buscar por nombre…', 'search by name…', 'buscar por nome…', 'rechercher par nom…'],
  'nav.buscar.aria': ['Buscar repositorio por nombre', 'Search repository by name', 'Buscar repositório pelo nome', 'Rechercher un dépôt par nom'],
  'nav.lenguaje': ['Todos los lenguajes', 'All languages', 'Todas as linguagens', 'Tous les langages'],
  'nav.lenguaje.aria': ['Filtrar por lenguaje', 'Filter by language', 'Filtrar por linguagem', 'Filtrer par langage'],
  'nav.sin-filtro': ['Ningún repositorio coincide con el filtro.', 'No repository matches the filter.', 'Nenhum repositório corresponde ao filtro.', 'Aucun dépôt ne correspond au filtre.'],
  'nav.repos': ['Repositorios públicos de {u} ({n})', 'Public repositories of {u} ({n})', 'Repositórios públicos de {u} ({n})', 'Dépôts publics de {u} ({n})'],
  'nav.sin-descripcion': ['Sin descripción', 'No description', 'Sem descrição', 'Pas de description'],
  'nav.sin-lenguaje': ['sin lenguaje', 'no language', 'sem linguagem', 'sans langage'],
  'nav.bifurcacion': ['bifurcación', 'fork', 'fork', 'fork'],
  'nav.ultimo': ['último cambio {f}', 'last change {f}', 'última mudança {f}', 'dernière modification {f}'],
  'nav.sin-readme': ['Este repositorio no tiene README.', 'This repository has no README.', 'Este repositório não tem README.', 'Ce dépôt n’a pas de README.'],
  'nav.ver-codigo': ['Ver código en GitHub', 'View code on GitHub', 'Ver código no GitHub', 'Voir le code sur GitHub'],
  'nav.ver-demo': ['Ver demo', 'View demo', 'Ver demo', 'Voir la démo'],
  'nav.ver-repos': ['Ver repositorios', 'View repositories', 'Ver repositórios', 'Voir les dépôts'],
  'nav.abrir-github': ['Abrir en GitHub', 'Open on GitHub', 'Abrir no GitHub', 'Ouvrir sur GitHub'],
  'nav.seguidores': ['seguidores', 'followers', 'seguidores', 'abonnés'],
  'nav.siguiendo': ['siguiendo', 'following', 'seguindo', 'abonnements'],
  'nav.repos-publicos': ['repos públicos', 'public repos', 'repositórios públicos', 'dépôts publics'],
  'nav.en-github-desde': ['en GitHub desde', 'on GitHub since', 'no GitHub desde', 'sur GitHub depuis'],
  'nav.no-sitio': ['Este sitio no se puede mostrar aquí', 'This site cannot be shown here', 'Este site não pode ser exibido aqui', 'Ce site ne peut pas être affiché ici'],
  'nav.nueva-pestana': ['Abrir en una pestaña nueva', 'Open in a new tab', 'Abrir em uma nova aba', 'Ouvrir dans un nouvel onglet'],
  'nav.no-carga': ['No se pudo cargar', 'Could not load', 'Não foi possível carregar', 'Chargement impossible'],
  'nav.direccion-no-valida': ['Dirección no válida', 'Invalid address', 'Endereço inválido', 'Adresse non valide'],
  'nav.forks': ['bifurcaciones {n}', 'forks {n}', 'bifurcações {n}', 'forks {n}'],
  'nav.no-permite': ['no permite abrirse dentro de otra página.', 'does not allow being opened inside another page.', 'não permite ser aberto dentro de outra página.', 'ne permet pas d’être ouvert dans une autre page.'],
  'nav.tab-web': ['Página web', 'Web page', 'Página da web', 'Page web'],
  'nav.bienvenida': ['Este navegador abre mi GitHub de verdad: perfil, repositorios y README. Escribe una dirección arriba o usa estos accesos.', 'This browser opens my real GitHub: profile, repositories and README. Type an address above or use these shortcuts.', 'Este navegador abre meu GitHub de verdade: perfil, repositórios e README. Digite um endereço acima ou use estes atalhos.', 'Ce navigateur ouvre mon vrai GitHub : profil, dépôts et README. Saisissez une adresse ci-dessus ou utilisez ces raccourcis.'],

  // Ajustes
  'ajustes.apariencia': ['Apariencia', 'Appearance', 'Aparência', 'Apparence'],
  'ajustes.tema': ['Tema', 'Theme', 'Tema', 'Thème'],
  'ajustes.oscuro': ['Oscuro', 'Dark', 'Escuro', 'Sombre'],
  'ajustes.claro': ['Claro', 'Light', 'Claro', 'Clair'],
  'ajustes.acento': ['Color de acento', 'Accent color', 'Cor de destaque', 'Couleur d’accent'],
  'ajustes.acento.naranja': ['Naranja', 'Orange', 'Laranja', 'Orange'],
  'ajustes.acento.azul': ['Azul', 'Blue', 'Azul', 'Bleu'],
  'ajustes.acento.verde': ['Verde', 'Green', 'Verde', 'Vert'],
  'ajustes.acento.morado': ['Morado', 'Purple', 'Roxo', 'Violet'],
  'ajustes.fondo': ['Fondo de escritorio', 'Desktop background', 'Papel de parede', 'Fond d’écran'],
  'ajustes.fondo.acento': ['Del color de acento', 'Follows accent color', 'Segue a cor de destaque', 'Suit la couleur d’accent'],
  'ajustes.fondo.noche': ['Noche', 'Night', 'Noite', 'Nuit'],
  'ajustes.fondo.bosque': ['Bosque', 'Forest', 'Floresta', 'Forêt'],
  'ajustes.fondo.arena': ['Arena', 'Sand', 'Areia', 'Sable'],
  'ajustes.sistema': ['Sistema', 'System', 'Sistema', 'Système'],
  'ajustes.sesion': ['Sesión', 'Session', 'Sessão', 'Session'],
  'ajustes.sesion.texto': ['La pantalla de arranque se muestra una vez por sesión del navegador.', 'The startup screen is shown once per browser session.', 'A tela de inicialização aparece uma vez por sessão do navegador.', 'L’écran de démarrage s’affiche une fois par session du navigateur.'],
  'ajustes.ver-arranque': ['Ver el arranque otra vez', 'Show the startup again', 'Ver a inicialização novamente', 'Revoir le démarrage'],
  'ajustes.idioma': ['Idioma', 'Language', 'Idioma', 'Langue'],

  // Atajos de teclado (ventana atajos.txt)
  'atajos.nota': ['Funcionan en todo el escritorio. Ctrl+Alt evita conflictos con los atajos del navegador.', 'They work across the whole desktop. Ctrl+Alt avoids conflicts with browser shortcuts.', 'Funcionam em toda a área de trabalho. Ctrl+Alt evita conflitos com os atalhos do navegador.', 'Ils fonctionnent sur tout le bureau. Ctrl+Alt évite les conflits avec les raccourcis du navigateur.'],
  'atajos.tecla': ['tecla', 'key', 'tecla', 'touche'],
  'atajos.accion': ['acción', 'action', 'ação', 'action'],
  'atajos.reiniciar': ['Restablecer escritorio', 'Reset desktop', 'Restaurar área de trabalho', 'Réinitialiser le bureau'],
  'atajos.reiniciar.title': ['Cierra las ventanas, restablece tema y acento, y vuelve a abrir sobre-mi.md y el centro de software', 'Closes windows, resets theme and accent, and reopens sobre-mi.md and the software center', 'Fecha as janelas, restaura tema e cor de destaque e reabre sobre-mi.md e a central de software', 'Ferme les fenêtres, réinitialise thème et accent, et rouvre sobre-mi.md et le centre logiciel'],
  'atajo.terminal': ['Abrir terminal', 'Open terminal', 'Abrir terminal', 'Ouvrir le terminal'],
  'atajo.hire': ['Abrir terminal y ejecutar hire (disponibilidad)', 'Open terminal and run hire (availability)', 'Abrir terminal e executar hire (disponibilidade)', 'Ouvrir le terminal et lancer hire (disponibilité)'],
  'atajo.archivos': ['Abrir archivos', 'Open files', 'Abrir arquivos', 'Ouvrir les fichiers'],
  'atajo.navegador': ['Abrir navegador', 'Open browser', 'Abrir navegador', 'Ouvrir le navigateur'],
  'atajo.notas': ['Abrir notas', 'Open notes', 'Abrir notas', 'Ouvrir les notes'],
  'atajo.calculadora': ['Abrir calculadora', 'Open calculator', 'Abrir calculadora', 'Ouvrir la calculatrice'],
  'atajo.github': ['Abrir github.log (actividad y logros)', 'Open github.log (activity and achievements)', 'Abrir github.log (atividade e conquistas)', 'Ouvrir github.log (activité et succès)'],
  'atajo.monitor': ['Abrir monitor', 'Open monitor', 'Abrir monitor', 'Ouvrir le moniteur'],
  'atajo.ajustes': ['Abrir ajustes', 'Open settings', 'Abrir configurações', 'Ouvrir les paramètres'],
  'atajo.serpiente': ['Abrir serpiente', 'Open snake', 'Abrir serpente', 'Ouvrir le serpent'],
  'atajo.atajos': ['Ver esta lista de atajos', 'Show this shortcut list', 'Ver esta lista de atalhos', 'Afficher cette liste de raccourcis'],
  'atajo.cerrar': ['Cerrar la ventana activa', 'Close the active window', 'Fechar a janela ativa', 'Fermer la fenêtre active'],
  'atajo.mostrar': ['Mostrar u ocultar las ventanas', 'Show or hide windows', 'Mostrar ou ocultar janelas', 'Afficher ou masquer les fenêtres'],
  'atajo.cambiar': ['Cambiar de ventana', 'Switch window', 'Trocar de janela', 'Changer de fenêtre'],
  'atajo.maximizar': ['Maximizar o restaurar la ventana activa', 'Maximize or restore the active window', 'Maximizar ou restaurar a janela ativa', 'Agrandir ou restaurer la fenêtre active'],
  'atajo.minimizar': ['Minimizar la ventana activa', 'Minimize the active window', 'Minimizar a janela ativa', 'Réduire la fenêtre active'],
  'atajo.vista': ['Abrir o cerrar la vista de Actividades', 'Open or close the Activities view', 'Abrir ou fechar a visão de Atividades', 'Ouvrir ou fermer la vue Activités'],
  'atajo.esc': ['Cerrar la vista; si no, la ventana activa', 'Close the view; otherwise the active window', 'Fechar a visão; senão, a janela ativa', 'Fermer la vue ; sinon la fenêtre active'],
  'atajo.flechas': ['Moverse y abrir en la vista de Actividades', 'Move and open in the Activities view', 'Mover e abrir na visão de Atividades', 'Naviguer et ouvrir dans la vue Activités'],
  'atajo.combinacion-cambio': ['Ctrl+Alt+Izq / Der', 'Ctrl+Alt+Left / Right', 'Ctrl+Alt+Esq / Dir', 'Ctrl+Alt+Gauche / Droite'],
  'atajo.combinacion-max': ['Ctrl+Alt+Arriba', 'Ctrl+Alt+Up', 'Ctrl+Alt+Cima', 'Ctrl+Alt+Haut'],
  'atajo.combinacion-min': ['Ctrl+Alt+Abajo', 'Ctrl+Alt+Down', 'Ctrl+Alt+Baixo', 'Ctrl+Alt+Bas'],

  // Terminal (solo los mensajes de idioma)
  'term.idioma-actual': ['Idioma: {n}. Usa lang es, lang en, lang pt o lang fr.', 'Language: {n}. Use lang es, lang en, lang pt or lang fr.', 'Idioma: {n}. Use lang es, lang en, lang pt ou lang fr.', 'Langue : {n}. Utilisez lang es, lang en, lang pt ou lang fr.'],
  'term.idioma-cambiado': ['Idioma cambiado a {n}.', 'Language changed to {n}.', 'Idioma alterado para {n}.', 'Langue changée en {n}.'],
  'term.idioma-invalido': ['Idioma no disponible. Usa es, en, pt o fr.', 'Language not available. Use es, en, pt or fr.', 'Idioma indisponível. Use es, en, pt ou fr.', 'Langue non disponible. Utilisez es, en, pt ou fr.'],
  'term.form': ['Abriendo el formulario de contacto…', 'Opening the contact form…', 'Abrindo o formulário de contato…', 'Ouverture du formulaire de contact…'],
  'term.vcard': ['Descargando matthew-garay.vcf…', 'Downloading matthew-garay.vcf…', 'Baixando matthew-garay.vcf…', 'Téléchargement de matthew-garay.vcf…'],
  'term.bienvenida': ['Escribe ayuda para ver los comandos.', 'Type help to list the commands.', 'Digite ajuda para ver os comandos.', 'Tapez aide pour afficher les commandes.'],
  'term.no-reconoce': ['no se reconoce. Escribe ayuda.', 'not recognized. Type help.', 'não reconhecido. Digite ajuda.', 'non reconnu. Tapez aide.'],
  'term.uso-contact':['Uso: contact [--form]', 'Usage: contact [--form]', 'Uso: contact [--form]', 'Usage : contact [--form]'],
  // Estado del sistema (menú de la barra)
  'estado.menu': ['Estado del sistema', 'System status', 'Estado do sistema', 'État du système'],
  'estado.wifi-on': ['Wi-Fi: conectado', 'Wi-Fi: connected', 'Wi-Fi: conectado', 'Wi-Fi : connecté'],
  'estado.wifi-off': ['Wi-Fi: sin conexión', 'Wi-Fi: offline', 'Wi-Fi: sem conexão', 'Wi-Fi : hors ligne'],
  'estado.sonido-on': ['Sonido: activado (silenciar)', 'Sound: on (mute)', 'Som: ativado (silenciar)', 'Son : activé (couper)'],
  'estado.sonido-off': ['Sonido: apagado (activar)', 'Sound: off (unmute)', 'Som: desativado (ativar)', 'Son : coupé (activer)'],
  'estado.tema-claro': ['Cambiar a modo claro', 'Switch to light mode', 'Mudar para modo claro', 'Passer en mode clair'],
  'estado.tema-oscuro': ['Cambiar a modo oscuro', 'Switch to dark mode', 'Mudar para modo escuro', 'Passer en mode sombre'],
  'estado.ajustes': ['Ajustes', 'Settings', 'Configurações', 'Paramètres'],
  'estado.apagar': ['Apagar…', 'Shut down…', 'Desligar…', 'Éteindre…'],
  'estado.aria': ['Menú de estado: {c}, sonido {s}', 'System menu: {c}, sound {s}', 'Menu de estado: {c}, som {s}', 'Menu d’état : {c}, son {s}'],
  'estado.conectado': ['conectado', 'connected', 'conectado', 'connecté'],
  'estado.sin-conexion': ['sin conexión', 'offline', 'sem conexão', 'hors ligne'],
  'estado.activado': ['activado', 'on', 'ativado', 'activé'],
  'estado.apagado': ['apagado', 'off', 'desativado', 'coupé'],
  'estado.msg.conectado': ['Conectado a internet', 'Connected to the internet', 'Conectado à internet', 'Connecté à Internet'],
  'estado.msg.sin-conexion': ['Sin conexión: el portafolio sigue funcionando sin los datos de GitHub', 'Offline: the portfolio keeps working without GitHub data', 'Sem conexão: o portfólio continua funcionando sem os dados do GitHub', 'Hors ligne : le portfolio fonctionne toujours sans les données GitHub'],
  'estado.msg.silencio-on': ['Sonido apagado', 'Sound off', 'Som desativado', 'Son coupé'],
  'estado.msg.silencio-off': ['Sonido activado', 'Sound on', 'Som ativado', 'Son activé'],
  // Apagar
  'apagado.aria': ['Matthew OS apagado', 'Matthew OS is off', 'Matthew OS desligado', 'Matthew OS éteint'],
  'apagado.texto': ['Matthew OS se apagó.', 'Matthew OS has shut down.', 'O Matthew OS foi desligado.', 'Matthew OS s’est éteint.'],
  'apagado.encender': ['Encender', 'Power on', 'Ligar', 'Allumer'],
  // Calendario y trayectoria
  'cal.titulo': ['Calendario y trayectoria', 'Calendar and career path', 'Calendário e trajetória', 'Calendrier et parcours'],
  'cal.dias': ['L M X J V S D', 'M T W T F S S', 'S T Q Q S S D', 'L M M J V S D'],
  'cal.trayectoria': ['Trayectoria', 'Career path', 'Trajetória', 'Parcours'],
  'cal.proyecto': ['proyecto', 'project', 'projeto', 'projet'],
  'tray.trabajo': ['trabajo', 'work', 'trabalho', 'travail'],
  'tray.estudios': ['estudios', 'education', 'estudos', 'formation'],
  'tray.puesto': ['Auxiliar de soporte de TI', 'IT support assistant', 'Auxiliar de suporte de TI', 'Assistant support informatique'],
  'tray.carrera': ['Ingeniería en Sistemas Computacionales · TESCo', 'Computer Systems Engineering · TESCo', 'Engenharia em Sistemas Computacionais · TESCo', 'Ingénierie en systèmes informatiques · TESCo'],
  'tray.actual': ['actual', 'current', 'atual', 'en cours'],
  'tray.en-curso': ['en curso', 'in progress', 'em andamento', 'en cours'],
  // Menú del escritorio y accesos
  'menu.escritorio': ['Menú del escritorio', 'Desktop menu', 'Menu da área de trabalho', 'Menu du bureau'],
  'menu.fondo': ['Cambiar fondo', 'Change wallpaper', 'Mudar papel de parede', 'Changer le fond d’écran'],
  'menu.terminal': ['Abrir terminal', 'Open terminal', 'Abrir terminal', 'Ouvrir le terminal'],
  'menu.ver-cv': ['Ver cv.pdf', 'View cv.pdf', 'Ver cv.pdf', 'Voir cv.pdf'],
  'escritorio.centro': ['Centro de software', 'Software center', 'Central de software', 'Centre logiciel'],
  'stack.WeftScan': ['Python · redes · seguridad', 'Python · networking · security', 'Python · redes · segurança', 'Python · réseaux · sécurité'],
  // Nombres de proyecto que son frases en español (el resto son nombres propios)
  'nombre.simulador-terminal': ['Simulador de terminal', 'Terminal simulator', 'Simulador de terminal', 'Simulateur de terminal'],
  'nombre.Microsoft-Office-Installer': ['Instalador de Microsoft Office', 'Microsoft Office Installer', 'Instalador do Microsoft Office', 'Installateur Microsoft Office'],
  'nombre.Adobe-Genuine-Service-AGS-Alert': ['Quitar avisos de Adobe AGS', 'Remove Adobe AGS notices', 'Remover avisos do Adobe AGS', 'Supprimer les avisos d’Adobe AGS'],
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

// Idioma guardado, o el del navegador (es, en, pt o fr), o español.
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
  const sel = document.getElementById('idioma');
  if (sel) sel.value = LANG;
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

// Selector de la barra superior: código y nombre nativo de cada idioma.
function pintarSelectorIdioma() {
  const sel = document.getElementById('idioma');
  if (!sel) return;
  sel.replaceChildren(...Object.entries(IDIOMAS).map(([codigo, i]) =>
    Object.assign(document.createElement('option'), { value: codigo, textContent: `${i.codigo} · ${i.nombre}` })));
  sel.addEventListener('change', () => setIdioma(sel.value));
}

pintarSelectorIdioma();
aplicarIdioma(idiomaInicial());
