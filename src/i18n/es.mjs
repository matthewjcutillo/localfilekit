// Spanish (es) version of every page. Written by hand for natural, everyday Spanish.
const local = 'Tus archivos nunca salen de tu dispositivo. Todo funciona dentro de tu navegador: no se sube nada, no hay colas de espera y nada se guarda en un servidor.';

export const ui = {
  lang: 'es', locale: 'es_ES', prefix: '/es',
  langName: 'Español',
  home: 'Inicio',
  nav: { image: 'Imagen', av: 'Audio y video', pdf: 'PDF', size: 'Tamaños exactos' },
  cats: {
    image: 'Herramientas de imagen',
    size: 'Comprimir o redimensionar a un tamaño exacto',
    av: 'Herramientas de audio y video',
    pdf: 'Herramientas PDF',
  },
  badge: '🔒 Privado: tus archivos no salen de tu dispositivo',
  howTo: 'Cómo hacerlo',
  freeH: 'Gratis, privado y sin registro',
  freeP: (name) => `${name} funciona por completo en tu navegador. Tus archivos se procesan en tu propio dispositivo y nunca se envían a un servidor, así que siguen siendo privados: sin esperas de subida, sin cuenta y sin marca de agua.`,
  questions: 'Preguntas frecuentes',
  related: 'Herramientas relacionadas',
  noscript: 'Esta herramienta necesita JavaScript activado.',
  footer: 'Herramientas gratis que funcionan en tu navegador. Tus archivos nunca se suben.',
  footNav: { about: 'Acerca de', privacy: 'Privacidad', terms: 'Términos', contact: 'Contacto', guides: 'Guías' },
  homeTitle: (name) => `${name} – Conversor y compresor de archivos gratis, sin subir nada`,
  homeDesc: 'Herramientas gratis para comprimir JPEG, convertir imágenes, pasar MP4 a MP3, comprimir video y unir o dividir PDF. Privado: tus archivos nunca salen de tu dispositivo.',
  homeH1: 'Herramientas de archivos gratis que funcionan en tu navegador',
  homeLead: 'Comprime y convierte imágenes, saca el audio de un video y une o divide PDF. Sin subir archivos, sin registro y sin marca de agua.',
  promiseB: 'Tus archivos nunca salen de tu dispositivo.',
  promiseP: 'Cada herramienta funciona aquí mismo, en tu navegador. No se sube nada, así que tus fotos, videos y documentos siguen siendo privados, y los archivos grandes quedan listos en segundos.',
  searchPh: (n) => `Busca entre ${n} herramientas: prueba “mp4 a mp3” o “100 kb”`,
  searchNone: 'Todavía no hay una herramienta con ese nombre. Prueba otra palabra, como “comprimir” o “pdf”.',
  whyH: (name) => `¿Por qué usar ${name}?`,
  why: [
    ['Privado:', 'los archivos se procesan en tu dispositivo y nunca se suben.'],
    ['Rápido:', 'sin esperas de subida ni de descarga, incluso con muchas fotos.'],
    ['Gratis:', 'sin cuenta, sin marca de agua y sin límite de uso.'],
    ['Funciona en todas partes:', 'en el celular, la tablet o la computadora, con cualquier navegador moderno.'],
  ],
  homeFaq: (name) => [
    ['¿De verdad son gratis estas herramientas?', `Sí. Todas las herramientas de ${name} son gratis, sin registro, sin marca de agua y sin límite diario. El sitio se mantiene con anuncios.`],
    ['¿Se suben mis archivos?', 'No. Cada herramienta funciona dentro de tu navegador, en tu propio dispositivo. Tus archivos nunca se envían a un servidor.'],
    ['¿Funcionan en el celular?', 'Sí. Funcionan en navegadores modernos de iPhone, Android, Windows, Mac y Chromebook.'],
    ['¿Puedo descargar videos de YouTube aquí?', 'No. Estas herramientas trabajan con archivos que ya tienes en tu dispositivo.'],
  ],
  // Words shown by the tools themselves (buttons, labels, messages)
  strings: {
    'Download': 'Descargar',
    'Download all (ZIP)': 'Descargar todo (ZIP)',
    'Choose images or drop them here': 'Elige imágenes o suéltalas aquí',
    'JPG, PNG, WebP and more. Batch is fine. Nothing is uploaded.': 'JPG, PNG, WebP y más. Puedes elegir varias. No se sube nada.',
    'Or paste an image with Ctrl+V.': 'O pega una imagen con Ctrl+V.',
    'Quality ': 'Calidad ',
    'Same as original': 'Igual que el original',
    'Original': 'Original',
    'Any': 'Cualquiera',
    'Target size (KB)': 'Tamaño objetivo (KB)',
    'Output format': 'Formato de salida',
    'Max width (px)': 'Ancho máximo (px)',
    'Convert to': 'Convertir a',
    'Pixels': 'Píxeles',
    'Percent': 'Porcentaje',
    'Auto': 'Auto',
    'Width': 'Ancho',
    'Height': 'Alto',
    'Resize by': 'Redimensionar por',
    'Format': 'Formato',
    'Working…': 'Procesando…',
    'Failed': 'Error',
    'already small': 'ya es pequeño',
    'This browser cannot open this image type': 'Este navegador no puede abrir este tipo de imagen',
    'Could not encode image': 'No se pudo guardar la imagen',
    'Choose files or drop them here': 'Elige archivos o suéltalos aquí',
    'MP4, MOV, WebM, M4A, WAV and more. Nothing is uploaded.': 'MP4, MOV, WebM, M4A, WAV y más. No se sube nada.',
    'MP3 quality': 'Calidad del MP3',
    'Output': 'Salida',
    'Reading…': 'Leyendo…',
    'Done.': 'Listo.',
    'Loading converter (first time only)…': 'Cargando el conversor (solo la primera vez)…',
    'Converting…': 'Convirtiendo…',
    'No audio track found': 'No se encontró pista de audio',
    'Choose a video or drop it here': 'Elige un video o suéltalo aquí',
    'MP4, MOV, WebM, MKV, AVI and more. Works best under 500 MB. Nothing is uploaded.': 'MP4, MOV, WebM, MKV, AVI y más. Funciona mejor con menos de 500 MB. No se sube nada.',
    'Light (best quality)': 'Ligera (mejor calidad)',
    'Medium': 'Media',
    'Strong (smallest)': 'Fuerte (más pequeño)',
    'Keep size': 'Mantener tamaño',
    'Compression': 'Compresión',
    'Max resolution': 'Resolución máxima',
    'Start (sec)': 'Inicio (seg)',
    'Length (sec)': 'Duración (seg)',
    'Frame rate': 'Cuadros por segundo',
    'Size': 'Tamaño',
    'Loading converter (first time can take a moment)…': 'Cargando el conversor (la primera vez puede tardar un poco)…',
    'That file could not be converted. Try a smaller or different file.': 'No se pudo convertir ese archivo. Prueba con uno más pequeño o distinto.',
    'This PDF is password-protected': 'Este PDF está protegido con contraseña',
    'Could not read this PDF': 'No se pudo leer este PDF',
    'Enter the pages you want': 'Escribe las páginas que quieres',
    'Move up': 'Subir',
    'Move down': 'Bajar',
    'Remove': 'Quitar',
    'Merge PDFs': 'Unir PDF',
    'Add at least two PDFs.': 'Agrega al menos dos PDF.',
    'Extract pages into one PDF': 'Extraer páginas en un PDF',
    'Every page as its own PDF': 'Cada página en su propio PDF',
    'Pages': 'Páginas',
    'Split PDF': 'Dividir PDF',
    'Mode': 'Modo',
    'Same as image': 'Igual que la imagen',
    'US Letter': 'Carta (EE. UU.)',
    'No margin': 'Sin margen',
    'Small margin': 'Margen pequeño',
    'Big margin': 'Margen grande',
    'Create PDF': 'Crear PDF',
    'Page size': 'Tamaño de página',
    'Margin': 'Margen',
    'Could not create the PDF': 'No se pudo crear el PDF',
    'All pages': 'Todas las páginas',
    'Rotate': 'Girar',
    'Pages (optional)': 'Páginas (opcional)',
    'Normal (72 dpi)': 'Normal (72 ppp)',
    'High (144 dpi)': 'Alta (144 ppp)',
    'Very high (216 dpi)': 'Muy alta (216 ppp)',
    'Image format': 'Formato de imagen',
    'Quality': 'Calidad',
    'Choose a PDF or drop it here': 'Elige un PDF o suéltalo aquí',
    'Choose PDFs or drop them here': 'Elige archivos PDF o suéltalos aquí',
    'Your files stay on your device. Nothing is uploaded.': 'Tus archivos se quedan en tu dispositivo. No se sube nada.',
    'This tool needs a modern browser (Chrome, Edge, Firefox or Safari).': 'Esta herramienta necesita un navegador moderno (Chrome, Edge, Firefox o Safari).',
    'Choose MP3 files or drop them here': 'Elige archivos MP3 o suéltalos aquí',
    'MP3, M4A, WAV and more. Batch is fine. Nothing is uploaded.': 'MP3, M4A, WAV y más. Puedes añadir varios a la vez. No se sube nada.',
    'Bitrate': 'Bitrate',
    'Channels': 'Canales',
    'Stereo': 'Estéreo',
    'Mono (smaller file)': 'Mono (archivo más pequeño)',
  },
  patterns: [
    ['^Converting… (\\d+)%$', 'Convirtiendo… $1%'],
    ['^(\\d+) files? done\\.$', '$1 listo(s).'],
    ['^Pages must be between 1 and (\\d+)$', 'Las páginas deben estar entre 1 y $1'],
    ['^Merged (\\d+) files into merged\\.pdf \\((\\d+) pages\\)\\.$', 'Se unieron $1 archivos en merged.pdf ($2 páginas).'],
    ['^Saved (\\d+) pages?\\.$', 'Se guardaron $1 página(s).'],
    ['^Split into (\\d+) files \\(ZIP\\)\\.$', 'Dividido en $1 archivos (ZIP).'],
    ['^Created images\\.pdf with (\\d+) pages?\\.$', 'Se creó images.pdf con $1 página(s).'],
    ['^Download (\\d+) images \\(ZIP\\)$', 'Descargar $1 imágenes (ZIP)'],
    ['^(\\d+) pages$', '$1 páginas'],
  ],
};

const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---------- Generated families ----------
const imgIntro = {
  'png-to-jpg': 'Para fotos, un JPG pesa mucho menos que un PNG, así que es más fácil enviarlo por correo o subirlo. Las zonas transparentes se rellenan de blanco porque el JPG no admite transparencia.',
  'jpg-to-png': 'El PNG no pierde calidad, así que es buena opción si vas a seguir editando la imagen sin añadir más compresión. El PNG pesará más que el JPG.',
  'webp-to-jpg': 'Algunas apps, editores y formularios todavía no aceptan WebP. Al pasarlo a JPG, la imagen se abre en cualquier sitio.',
  'webp-to-png': 'Pasar de WebP a PNG conserva la transparencia y te da un archivo que cualquier editor puede abrir.',
  'jpg-to-webp': 'El WebP suele pesar entre un 25 y un 35 % menos que el JPG con la misma calidad visual, así que las páginas web cargan más rápido.',
  'png-to-webp': 'El WebP conserva la transparencia como el PNG, pero suele pesar varias veces menos: ideal para logotipos, iconos y capturas en una web.',
  'bmp-to-png': 'Los BMP no tienen compresión y pesan muchísimo. El PNG conserva cada píxel y ocupa una fracción del tamaño.',
  'bmp-to-jpg': 'Los BMP de escáneres antiguos o de Paint son enormes. El JPG los deja lo bastante pequeños para enviarlos o subirlos.',
  'gif-to-png': 'Guarda el primer cuadro de un GIF como imagen PNG fija, con color completo en lugar de los 256 colores del GIF.',
  'gif-to-jpg': 'Guarda el primer cuadro de un GIF como JPG fijo, práctico para miniaturas y vistas previas.',
  'svg-to-png': 'Los logotipos e iconos SVG no se abren en todas partes. Un PNG funciona en documentos, presentaciones y redes sociales, y conserva la transparencia.',
  'svg-to-jpg': 'Convierte un logotipo o dibujo SVG en un JPG que cualquier app puede abrir. Las zonas transparentes pasan a ser blancas.',
  'avif-to-jpg': 'AVIF es un formato nuevo y muy ligero que muchas apps y dispositivos antiguos todavía no abren. El JPG funciona en todas partes.',
  'avif-to-png': 'Las imágenes AVIF a menudo no se abren en editores o programas antiguos. El PNG se acepta en todas partes y conserva la transparencia.',
};
function img(t, [, from, to, F, T]) {
  return {
    slug: `${from}-a-${to}`,
    name: `${F} a ${T}`, blurb: `Convierte imágenes ${F} a ${T}`,
    title: `Convertir ${F} a ${T} – Gratis, rápido y sin subir archivos`,
    desc: `Convierte ${F} a ${T} gratis en tu navegador. Conversión por lotes, calidad completa, sin subir archivos y sin registro.`,
    h1: `Convertir ${F} a ${T}`,
    lead: `Pasa tus imágenes ${F} a ${T} en segundos, una a una o varias a la vez.`,
    intro: imgIntro[t.slug],
    steps: [`Elige tus archivos ${F} o suéltalos en el recuadro.`, `Comprueba que esté seleccionado "${T}"${to === 'png' ? '' : ' y ajusta la calidad'}.`, `Descarga cada archivo ${T} o todos juntos en un ZIP.`],
    faq: [
      [`¿Se pierde calidad al convertir ${F} a ${T}?`, to === 'png' ? `No. El PNG no tiene pérdida, así que conserva cada píxel del ${F}.` : `El ${T} es un formato comprimido. Con una calidad del 85 al 95 % la diferencia casi no se nota.`],
      [`¿Puedo convertir muchos ${F} a la vez?`, 'Sí. Elige o suelta todos los que quieras y descárgalos juntos en un ZIP.'],
      ['¿Se suben mis imágenes?', local],
    ],
  };
}

const audioIntro = {
  'mov-to-mp3': 'MOV es el formato en que graban los iPhone y los Mac. Saca el sonido de un video del iPhone, un ensayo o una entrevista como MP3.',
  'webm-to-mp3': 'Los WebM salen de grabadores de pantalla y navegadores. Guarda la pista de audio como MP3 para el celular o tu app de podcasts.',
  'mkv-to-mp3': 'MKV es un contenedor que usan muchas cámaras y apps de grabación. Extrae el sonido de tu propio archivo MKV como MP3.',
  'avi-to-mp3': 'AVI es un formato de video antiguo de Windows. Guarda el audio de videos caseros o grabaciones como MP3.',
  'ogg-to-mp3': 'OGG Vorbis es un formato abierto que muchos estéreos de auto y dispositivos Apple no reproducen. El MP3 suena en todas partes.',
  'flac-to-mp3': 'El FLAC no tiene pérdida y pesa mucho, unos 30 MB por canción. Un MP3 a 320 kbps suena casi igual con una cuarta parte del tamaño.',
  'aac-to-mp3': 'iTunes, YouTube y muchos celulares usan AAC. Algunos reproductores y apps antiguas solo aceptan MP3.',
  'mp4-to-wav': '¿Necesitas el audio de un video para editarlo? El WAV no tiene compresión, así que es el formato más seguro para Audacity, GarageBand o cualquier DAW.',
  'mp3-to-wav': 'Algunos editores, samplers y centralitas telefónicas solo aceptan WAV. Convertir de MP3 a WAV hace el archivo compatible, aunque no recupera el detalle que el MP3 eliminó.',
  'm4a-to-wav': 'M4A es el formato de las notas de voz del iPhone y de las descargas de iTunes. El WAV se abre en cualquier editor de audio.',
};
function audio(t, [, from, F, to]) {
  const T = to.toUpperCase();
  return {
    slug: `${from}-a-${to}`,
    name: `${F} a ${T}`, blurb: /mp4|mov|webm|mkv|avi/.test(from) ? `Saca el audio de archivos ${F}` : `Convierte audio ${F} a ${T}`,
    title: `Convertir ${F} a ${T} – Gratis, privado y sin subir archivos`,
    desc: `Convierte ${F} a ${T} gratis en tu navegador. ${to === 'mp3' ? 'Elige de 128 a 320 kbps.' : 'WAV sin compresión para editar.'} Sin subir archivos, sin registro y sin marca de agua.`,
    h1: `Convertir ${F} a ${T}`,
    lead: `Convierte archivos ${F} en audio ${T} en pocos segundos, en tu propio dispositivo.`,
    intro: audioIntro[t.slug],
    steps: [`Elige tus archivos ${F} o suéltalos en el recuadro.`, to === 'mp3' ? 'Elige la calidad del MP3. 192 kbps sirve para casi todo; 320 kbps para música.' : 'Deja seleccionado WAV.', 'Espera mientras se convierte el audio.', `Descarga tu archivo ${T}.`],
    faq: [
      [to === 'mp3' ? '¿Qué calidad de MP3 elijo?' : '¿Por qué elegir WAV?', to === 'mp3' ? '128 kbps basta para voz, 192 kbps para casi toda la música y 320 kbps para la mejor calidad.' : 'El WAV no tiene compresión, así que es el formato más seguro para editar en Audacity, GarageBand o cualquier DAW. Ocupa unos 10 MB por minuto.'],
      [`¿Puedo convertir varios ${F} a la vez?`, 'Sí. Agrega todos los que quieras y se convierten uno tras otro.'],
      ['¿Se suben mis archivos?', local],
    ],
  };
}

const videoIntro = {
  'webm-to-mp4': 'Las grabaciones de pantalla y descargas en WebM no se reproducen en muchos celulares, televisores ni en PowerPoint.',
  'mkv-to-mp4': 'Los MKV a menudo no se reproducen en iPhone, televisores inteligentes ni editores de video.',
  'avi-to-mp4': 'AVI es un formato antiguo y pesado que los celulares y las webs no aceptan bien.',
  'flv-to-mp4': 'FLV es un formato antiguo de Flash que los dispositivos modernos no reproducen.',
  'mp4-to-webm': '¿Estás creando una página web?',
  'mp4-to-mov': '¿Editas en un Mac?',
};
function video(t, [, from, F, to]) {
  const T = to.toUpperCase();
  const tail = to === 'mp4' ? 'El MP4 con H.264 se reproduce en casi cualquier celular, computadora, televisor y sitio web.' : to === 'webm' ? 'WebM es un formato abierto pensado para la web y funciona en todos los navegadores modernos.' : 'MOV es el formato de video de Apple y se abre sin problemas en QuickTime, iMovie y Final Cut.';
  return {
    slug: `${from}-a-${to}`,
    name: `${F} a ${T}`, blurb: `Convierte videos ${F} a ${T}`,
    title: `Convertir ${F} a ${T} – Gratis, sin subir archivos ni marca de agua`,
    desc: `Convierte ${F} a ${T} gratis en tu navegador. Sin subir archivos, sin marca de agua y sin registro. Funciona en Windows, Mac y Chromebook.`,
    h1: `Convertir ${F} a ${T}`,
    lead: `Convierte videos ${F} en archivos ${T} que se reproducen donde los necesitas.`,
    intro: `${videoIntro[t.slug]} ${tail}`,
    steps: [`Elige tu video ${F} o suéltalo en el recuadro.`, `Deja seleccionado "${to === 'mp4' ? 'MP4 (H.264)' : to === 'webm' ? 'WebM (VP8)' : 'MOV'}".`, 'Mantén la pestaña abierta mientras se convierte.', `Descarga tu ${T}.`],
    faq: [
      [`¿Se pierde calidad al pasar de ${F} a ${T}?`, 'El video se vuelve a codificar con una calidad alta, así que la diferencia casi no se nota.'],
      ['¿Cuánto tarda?', 'En una laptop normal, más o menos lo que dura el video. Los clips cortos son rápidos; los largos van mejor en computadora que en el celular.'],
      ['¿Se suben mis videos?', local],
    ],
  };
}

const sizeWhy = {
  'compress-image-to-20kb': 'Algunos trámites oficiales y exámenes solo aceptan fotos y firmas de menos de 20 KB.',
  'compress-image-to-50kb': 'Los portales de empleo, exámenes y solicitudes de documentos suelen pedir imágenes de menos de 50 KB.',
  'compress-image-to-100kb': 'Muchos formularios, perfiles y sistemas de correo limitan las imágenes a 100 KB.',
  'compress-image-to-200kb': 'Las solicitudes y los sitios web suelen limitar las fotos a 200 KB.',
  'compress-image-to-500kb': 'El límite de 500 KB es habitual en foros, portales escolares y sitios de anuncios.',
  'compress-image-to-1mb': 'Muchos sitios y servicios de correo limitan cada imagen a 1 MB.',
  'compress-jpeg-to-100kb': 'Los JPEG del celular suelen pesar de 2 a 5 MB, muy por encima de los 100 KB que piden muchos formularios.',
  'compress-jpeg-to-200kb': 'Los JPEG del celular suelen pesar de 2 a 5 MB, muy por encima de los 200 KB que piden muchos formularios.',
  'compress-image-to-10kb': 'Algunos portales oficiales, exámenes y solicitudes de visado solo aceptan firmas y fotos de pasaporte de menos de 10 KB.',
  'compress-image-to-30kb': 'Las inscripciones a exámenes y las solicitudes de empleo suelen fijar un límite de 30 KB para fotos y firmas.',
  'compress-image-to-2mb': 'Muchas webs, tiendas en línea y servicios de correo limitan las imágenes a 2 MB.',
  'compress-jpeg-to-50kb': 'Los JPEG del móvil suelen pesar de 2 a 5 MB, muy por encima de los 50 KB que permiten muchos formularios.',
  'compress-jpeg-to-500kb': 'Los JPEG del móvil suelen pesar de 2 a 5 MB, muy por encima de los 500 KB que permiten muchas webs y foros.',
  'compress-image-to-40kb': 'Los portales de exámenes, oposiciones y becas suelen pedir fotos y firmas de menos de 40 KB.',
  'compress-image-to-150kb': 'Muchos formularios de registro, portales escolares y perfiles limitan las imágenes a 150 KB.',
  'compress-image-to-300kb': 'Las solicitudes en línea, los marketplaces y los foros suelen poner un límite de 300 KB por foto.',
  'compress-jpeg-to-20kb': 'Las fotos JPEG del móvil suelen pesar de 2 a 5 MB, muy por encima de los 20 KB que permiten algunos formularios de exámenes y trámites.',
  'compress-jpeg-to-30kb': 'Las fotos JPEG del móvil suelen pesar de 2 a 5 MB, muy por encima de los 30 KB que permiten muchas inscripciones a exámenes.',
  'compress-jpeg-to-1mb': 'Las fotos JPEG del móvil suelen pesar de 2 a 5 MB, por encima del límite de 1 MB de muchas webs y formularios de correo.',
  'compress-image-to-5mb': 'Muchas webs y marketplaces limitan las subidas a 5 MB, y las fotos del móvil y los escaneos pueden pesar mucho más.',
  'compress-image-to-15kb': 'En algunos formularios de exámenes y trámites, la firma debe pesar menos de 15 KB.',
};
function size(t, [, kb, jpeg]) {
  const L = kb >= 1000 ? `${kb / 1000} MB` : `${kb} KB`;
  const what = jpeg ? 'JPEG' : 'imagen';
  return {
    slug: `comprimir-${jpeg ? 'jpeg' : 'imagen'}-a-${kb >= 1000 ? kb / 1000 + 'mb' : kb + 'kb'}`,
    name: `Comprimir ${what} a ${L}`, blurb: `Deja cualquier ${jpeg ? 'foto JPG' : 'imagen'} por debajo de ${L}`,
    title: `Comprimir ${jpeg ? 'JPEG' : 'imagen'} a ${L} – Gratis, tamaño exacto, sin subir`,
    desc: `Comprime ${jpeg ? 'una foto JPG' : 'una imagen'} a ${L} o menos en un solo paso. La herramienta busca la mejor calidad que cabe en ${L}. Gratis, privado, sin subir archivos.`,
    h1: `Comprimir ${jpeg ? 'un JPEG' : 'una imagen'} a ${L}`,
    lead: `Suelta una foto y obtén una copia de menos de ${L}, con la mejor calidad posible.`,
    intro: `${sizeWhy[t.slug]} En lugar de adivinar la calidad, la herramienta prueba distintos ajustes por ti y se queda con la versión más nítida que pesa menos de ${L}. Si la foto es muy grande, también la reduce un poco hasta que entra.`,
    steps: [`Elige tus fotos${jpeg ? ' JPG' : ''} o suéltalas en el recuadro.`, `Deja el objetivo en ${kb} KB o escribe otro tamaño.`, `Descarga cada foto de menos de ${L} o todas juntas en un ZIP.`],
    faq: [
      [`¿La foto quedará exactamente en ${L}?`, `Quedará en ${L} o un poco menos. La herramienta elige la calidad más alta que cabe en el límite.`],
      ['¿Por qué mi imagen quedó con menos píxeles?', `Algunas fotos no llegan a ${L} solo bajando la calidad. En ese caso la herramienta reduce el ancho y el alto poco a poco hasta que el archivo cabe.`],
      ['¿Puedo hacer muchas fotos a la vez?', 'Sí. Cada foto que agregues se ajusta al mismo tamaño y puedes descargarlas juntas en un ZIP.'],
      ['¿Se suben mis fotos?', local],
    ],
  };
}

const sites = {
  'resize-image-for-instagram': ['redimensionar-imagen-para-instagram', 'Instagram', 'Instagram muestra las publicaciones a 1080 px de ancho. Las cuadradas son de 1080 × 1080 y las verticales de 1080 × 1350.', 'Al fijar solo el ancho se mantiene la forma de tu foto, así que nada se estira.'],
  'resize-image-for-youtube-thumbnail': ['redimensionar-imagen-para-miniatura-de-youtube', 'una miniatura de YouTube', 'YouTube recomienda miniaturas de 1280 × 720 píxeles (16:9) y de menos de 2 MB.', 'Parte de una imagen panorámica 16:9 para que no se estire.'],
  'resize-image-for-facebook-cover': ['redimensionar-imagen-para-portada-de-facebook', 'una portada de Facebook', 'Las fotos de portada de Facebook se ven a 851 × 315 píxeles en computadora.', 'Elige una imagen ancha o borra el alto para mantener su forma.'],
  'resize-image-for-twitter-header': ['redimensionar-imagen-para-encabezado-de-x-twitter', 'un encabezado de X (Twitter)', 'Las imágenes de encabezado de X (Twitter) miden 1500 × 500 píxeles.', 'Usa una imagen ancha 3:1 o borra el alto para mantener su forma.'],
  'resize-image-for-instagram-story': ['redimensionar-imagen-para-historia-de-instagram', 'una historia de Instagram', 'Las historias de Instagram y las portadas de Reels miden 1080 × 1920 píxeles (9:16).', 'Parte de una foto vertical 9:16 o borra el alto para mantener su forma.'],
  'resize-image-for-youtube-banner': ['redimensionar-imagen-para-banner-de-youtube', 'un banner de YouTube', 'YouTube recomienda banners de canal de 2560 × 1440 píxeles. Deja el texto y el logo en la zona central de 1546 × 423 para que se vean en el móvil.', 'Usa una imagen panorámica 16:9 para que no se estire.'],
  'resize-image-for-linkedin-banner': ['redimensionar-imagen-para-banner-de-linkedin', 'un banner de LinkedIn', 'Las fotos de fondo del perfil de LinkedIn miden 1584 × 396 píxeles (4:1).', 'Usa una imagen ancha o borra el alto para mantener su forma.'],
  'resize-image-for-pinterest': ['redimensionar-imagen-para-pinterest', 'un pin de Pinterest', 'Pinterest recomienda pines de 1000 × 1500 píxeles (2:3). Los pines altos ocupan más espacio en el feed.', 'Parte de una imagen vertical 2:3 o borra el alto para mantener su forma.'],
  'resize-image-for-instagram-profile-picture': ['redimensionar-imagen-para-foto-de-perfil-de-instagram', 'una foto de perfil de Instagram', 'Instagram muestra las fotos de perfil a 320 × 320 píxeles y las recorta en círculo.', 'Parte de una foto cuadrada con la cara en el centro.'],
  'resize-image-for-youtube-profile-picture': ['redimensionar-imagen-para-foto-de-perfil-de-youtube', 'una foto de perfil de YouTube', 'YouTube recomienda una foto de perfil de 800 × 800 píxeles. Se muestra en círculo a 98 × 98.', 'Parte de una foto cuadrada para que nada se estire.'],
  'resize-image-for-facebook-post': ['redimensionar-imagen-para-publicacion-de-facebook', 'una publicación de Facebook', 'Las imágenes de publicaciones y enlaces de Facebook se ven más nítidas a 1200 × 630 píxeles (unos 1,91:1).', 'Usa una imagen ancha o borra el alto para mantener su forma.'],
  'resize-image-for-linkedin-post': ['redimensionar-imagen-para-publicacion-de-linkedin', 'una publicación de LinkedIn', 'LinkedIn recomienda 1200 × 627 píxeles para las imágenes que se comparten en publicaciones.', 'Usa una imagen ancha o borra el alto para mantener su forma.'],
  'resize-image-for-twitch-banner': ['redimensionar-imagen-para-banner-de-twitch', 'un banner de Twitch', 'Los banners de perfil de Twitch miden 1200 × 480 píxeles.', 'Usa una imagen ancha 5:2 o borra el alto para mantener su forma.'],
  'resize-image-for-etsy-banner': ['redimensionar-imagen-para-banner-de-etsy', 'un banner de tienda de Etsy', 'El banner grande de una tienda de Etsy mide 3360 × 840 píxeles (4:1).', 'Usa una imagen ancha o borra el alto para mantener su forma.'],
  'resize-image-for-zoom-background': ['redimensionar-imagen-para-fondo-de-zoom', 'un fondo virtual de Zoom', 'Los fondos virtuales de Zoom funcionan mejor en 16:9; 1920 × 1080 píxeles se ve nítido en la mayoría de las pantallas.', 'Usa una imagen panorámica 16:9 para que no se estire.'],
  'resize-image-for-facebook-profile-picture': ['redimensionar-imagen-para-foto-de-perfil-de-facebook', 'una foto de perfil de Facebook', 'Facebook pide fotos de perfil de al menos 320 × 320 píxeles y las muestra en círculo.', 'Parte de una foto cuadrada con la cara en el centro.'],
  'resize-image-for-shopify-product-image': ['redimensionar-imagen-para-producto-de-shopify', 'una imagen de producto de Shopify', 'Shopify recomienda imágenes de producto cuadradas de 2048 × 2048 píxeles para que el zoom se vea nítido.', 'Parte de una foto cuadrada para que nada se estire.'],
  'resize-image-for-bandcamp-album-art': ['redimensionar-imagen-para-portada-de-bandcamp', 'una portada de Bandcamp', 'Bandcamp pide portadas de álbum cuadradas de al menos 1400 × 1400 píxeles.', 'Parte de una imagen cuadrada para que nada se estire.'],
  'resize-image-for-album-cover': ['redimensionar-imagen-para-portada-de-album', 'una portada de álbum', 'La mayoría de las distribuidoras de música piden portadas cuadradas de 3000 × 3000 píxeles.', 'Parte de una imagen cuadrada para que nada se estire.'],
  'resize-image-for-podcast-cover': ['redimensionar-imagen-para-portada-de-podcast', 'una portada de podcast', 'Spotify y Apple Podcasts piden portadas cuadradas de entre 1400 × 1400 y 3000 × 3000 píxeles; 3000 × 3000 es la opción segura.', 'Parte de una imagen cuadrada y usa texto grande para que se lea en miniatura.'],
  'resize-image-for-tiktok-cover': ['redimensionar-imagen-para-portada-de-tiktok', 'una portada de video de TikTok', 'Los videos de TikTok y sus portadas miden 1080 × 1920 píxeles (9:16).', 'Parte de una foto vertical 9:16 o borra el alto para mantener su forma.'],
  'resize-image-for-email-signature': ['redimensionar-imagen-para-firma-de-correo', 'una firma de correo electrónico', 'Las imágenes de firma de correo se ven bien a unos 300 píxeles de ancho; las más grandes pueden verse enormes o bloquearse en algunos programas de correo.', 'Solo se fija el ancho, así que tu logo o foto mantiene su forma.'],
  'resize-image-for-youtube-watermark': ['redimensionar-imagen-para-marca-de-agua-de-youtube', 'una marca de agua de YouTube', 'YouTube recomienda una imagen de 150 × 150 píxeles para la marca de agua de los videos.', 'Usa un logo cuadrado y sencillo para que se lea en tamaño pequeño.'],
};
function site(t, [, , w, h]) {
  const [slug, name, why, tip] = sites[t.slug];
  const dims = `${w}${h ? ' × ' + h : ' px de ancho'}`;
  return {
    slug,
    name: `Redimensionar para ${name.replace(/^una? /, '')}`, blurb: dims,
    title: `Redimensionar imagen para ${name.replace(/^una? /, '')} – ${w}${h ? '×' + h : ' px'} gratis`,
    desc: `Ajusta tus fotos al tamaño justo para ${name} (${dims}). Gratis, rápido y en tu navegador, sin subir nada.`,
    h1: `Redimensionar una imagen para ${name}`,
    lead: `${h ? 'El ancho y el alto ya están puestos' : 'El ancho ya está puesto'} para ${name}. Solo agrega tu foto.`,
    intro: `${why} ${tip}`,
    steps: ['Elige tu imagen o suéltala en el recuadro.', `Mantén el tamaño preestablecido de ${dims} o cámbialo.`, 'Descarga la imagen redimensionada y súbela.'],
    faq: [
      [`¿Qué tamaño es el mejor para ${name}?`, why],
      ['¿Se estirará mi foto?', h ? `Solo si su forma es distinta de ${w} × ${h}. ${tip}` : 'No. Solo se fija el ancho, así que el alto sigue la forma original.'],
      ['¿Se suben mis imágenes?', local],
    ],
  };
}

// ---------- Hand-written pages ----------
const hand = {
  'compress-jpeg': {
    slug: 'comprimir-jpeg', name: 'Comprimir JPEG', blurb: 'Reduce fotos JPG sin pérdida visible',
    title: 'Comprimir JPEG online – Reduce el peso de un JPG gratis, sin subir',
    desc: 'Comprime fotos JPEG y JPG gratis. Reduce el peso hasta un 80 % sin pérdida visible. Por lotes, sin subir archivos y sin registro.',
    h1: 'Comprimir imágenes JPEG',
    lead: 'Haz más ligeras tus fotos JPG para el correo, la web o formularios, sin que pierdan nitidez.',
    intro: 'Las fotos del celular suelen pesar de 3 a 8 MB, y gran parte de ese peso es detalle que el ojo no ve. Con una calidad del 70 al 80 % el archivo suele quedar en la mitad o menos, y con un ancho máximo (por ejemplo 1920 px) baja todavía más.',
    steps: ['Elige tus fotos JPG o suéltalas en el recuadro.', 'Elige la calidad. 75 % es un buen equilibrio entre peso y nitidez.', 'Si quieres, fija un ancho máximo para reducir aún más las fotos grandes.', 'Descarga cada foto o todas juntas en un ZIP.'],
    faq: [
      ['¿Cuánto se reducirá mi JPEG?', 'Normalmente entre un 40 y un 80 %, según la foto y la calidad que elijas. Si la foto ya está bien comprimida, se conserva el original para que nunca pese más.'],
      ['¿Qué calidad elijo?', '75 % sirve para casi todas las fotos. Usa 85 a 90 % para imprimir o imágenes con mucho detalle y 60 % cuando el peso importa más, como en adjuntos de correo.'],
      ['¿Hay límite de tamaño o de cantidad?', 'No hay un límite fijo. Los lotes muy grandes dependen de la memoria de tu dispositivo.'],
      ['¿Se suben mis fotos a algún sitio?', local],
    ],
  },
  'compress-image': {
    slug: 'compresor-de-imagenes', name: 'Compresor de imágenes', blurb: 'Comprime JPG, PNG y WebP',
    title: 'Compresor de imágenes – Comprime JPG, PNG y WebP gratis online',
    desc: 'Compresor de imágenes gratis para JPG, PNG y WebP. Reduce el peso para webs, correo y formularios. Funciona en tu navegador, sin subir nada.',
    h1: 'Compresor de imágenes',
    lead: 'Reduce el peso de imágenes JPG, PNG y WebP en un solo lugar.',
    intro: 'JPG y WebP se comprimen bien bajando la calidad. El PNG no tiene pérdida, así que el mayor ahorro llega al guardarlo como WebP o JPG. Todos los navegadores modernos aceptan WebP y suele ser la opción más ligera para la web.',
    steps: ['Elige tus imágenes o suéltalas en el recuadro.', 'Elige la calidad y el formato de salida. Para PNG, elige WebP o JPG para ahorrar más.', 'Fija un ancho máximo si las imágenes son más grandes de lo que necesitas.', 'Descarga cada imagen o todas juntas en un ZIP.'],
    faq: [
      ['¿Por qué mi PNG apenas bajó de peso?', 'El PNG conserva cada píxel, así que volver a guardarlo como PNG ahorra poco. Elige WebP o JPG como formato de salida para que pese mucho menos.'],
      ['¿Comprimir quita la transparencia?', 'WebP y PNG conservan la transparencia. JPG no la admite, así que las zonas transparentes pasan a ser blancas.'],
      ['¿Qué formato pesa menos?', 'El WebP suele pesar entre un 25 y un 35 % menos que el JPG con la misma calidad visual.'],
      ['¿Es seguro este compresor de imágenes?', local],
    ],
  },
  'resize-image': {
    slug: 'redimensionar-imagen', name: 'Redimensionar imagen', blurb: 'Cambia ancho y alto en píxeles o %',
    title: 'Redimensionar imagen online – Cambia el tamaño en píxeles o % gratis',
    desc: 'Redimensiona imágenes gratis por píxeles o porcentaje. Mantén la proporción y procesa JPG, PNG y WebP por lotes. Sin subir archivos.',
    h1: 'Redimensionar imágenes',
    lead: 'Cambia las dimensiones de una imagen en píxeles o en porcentaje, para una foto o una carpeta entera.',
    intro: 'Escribe solo el ancho o solo el alto y el otro lado se calcula solo, así nada se estira. Escribe los dos para fijar un tamaño exacto.',
    steps: ['Elige tus imágenes o suéltalas en el recuadro.', 'Elige píxeles o porcentaje y escribe el tamaño que quieres.', 'Mantén el formato original o cámbialo a JPG, PNG o WebP.', 'Descarga las imágenes redimensionadas.'],
    faq: [
      ['¿Cómo mantengo la proporción?', 'Rellena solo el ancho o solo el alto. El otro lado se calcula automáticamente.'],
      ['¿Puedo agrandar una imagen?', 'Sí, pero agrandar no añade detalle, así que los aumentos grandes se verán borrosos.'],
      ['¿Qué tamaño uso para Instagram o una web?', 'En Instagram las publicaciones se ven mejor a 1080 px de ancho. Para la mayoría de las webs, de 1600 a 1920 px de ancho es suficiente.'],
      ['¿Se suben mis imágenes?', local],
    ],
  },
  'image-converter': {
    slug: 'convertidor-de-imagenes', name: 'Convertidor de imágenes', blurb: 'Convierte entre JPG, PNG y WebP',
    title: 'Convertidor de imágenes – Convierte JPG, PNG y WebP gratis online',
    desc: 'Convertidor de imágenes gratis. Convierte entre JPG, PNG y WebP en tu navegador, por lotes, sin subir archivos y sin registro.',
    h1: 'Convertidor de imágenes',
    lead: 'Convierte imágenes entre JPG, PNG y WebP, de una en una o en grupo.',
    intro: 'Usa JPG para fotos, PNG para gráficos y capturas que necesitan bordes nítidos o transparencia, y WebP cuando quieras el archivo más ligero para la web.',
    steps: ['Elige tus imágenes o suéltalas en el recuadro.', 'Elige el formato al que quieres convertir.', 'Ajusta la calidad para JPG o WebP.', 'Descarga cada archivo o todos juntos en un ZIP.'],
    faq: [
      ['¿Desde qué formatos puedo convertir?', 'JPG, PNG, WebP, GIF (primer cuadro), BMP, AVIF y SVG, siempre que tu navegador pueda abrirlos.'],
      ['¿Puedo convertir fotos HEIC del iPhone?', 'Solo en navegadores que abren HEIC, como Safari en Mac y iPhone. En otros navegadores, configura la cámara del iPhone en "Más compatible" para que guarde JPG.'],
      ['¿Se suben mis imágenes?', local],
    ],
  },
  'mp4-to-mp3': {
    slug: 'mp4-a-mp3', name: 'MP4 a MP3', blurb: 'Saca el audio de videos MP4',
    title: 'Convertir MP4 a MP3 – Extrae el audio gratis, sin subir archivos',
    desc: 'Convierte MP4 a MP3 gratis. Extrae el audio de tus propios videos MP4 hasta 320 kbps. Funciona en tu navegador, sin subir nada y sin registro.',
    h1: 'Convertir MP4 a MP3',
    lead: 'Guarda el sonido de tus videos MP4 como un MP3 que suena en cualquier sitio.',
    intro: 'Útil para convertir un ensayo grabado, una clase, una nota de voz o una entrevista en un archivo de audio para el celular o tu app de podcasts. Úsalo solo con videos que sean tuyos o que tengas derecho a usar.',
    steps: ['Elige tus archivos MP4 o suéltalos en el recuadro.', 'Elige la calidad del MP3. 192 kbps es ideal para casi todo; 320 kbps para música.', 'Espera unos segundos mientras se convierte el audio.', 'Descarga tu MP3.'],
    faq: [
      ['¿Qué calidad de MP3 elijo?', '128 kbps basta para voz, 192 kbps para casi toda la música y 320 kbps para la mejor calidad.'],
      ['¿Puedo obtener un WAV?', 'Sí. Elige WAV como salida para tener audio sin compresión, útil para editar.'],
      ['¿Puedo convertir videos de YouTube aquí?', 'No. Esta herramienta trabaja con videos que ya tienes en tu dispositivo. Descargar de YouTube va contra sus condiciones.'],
      ['¿Se suben mis videos?', local],
    ],
  },
  'video-to-mp3': {
    slug: 'extraer-audio-de-video', name: 'Extraer audio de un video', blurb: 'MOV, WebM, MKV, AVI a MP3',
    title: 'Extraer audio de un video – Convertidor de video a MP3 gratis',
    desc: 'Extrae el audio de cualquier video: MOV, MP4, WebM, MKV y AVI a MP3 o WAV. Gratis, privado y rápido. Sin subir archivos y sin registro.',
    h1: 'Extraer el audio de un video',
    lead: 'Convierte el sonido de un video MOV, WebM, MKV o AVI en MP3 o WAV.',
    intro: 'La mayoría de los videos se convierten al instante. Los formatos menos comunes usan un conversor integrado que se carga la primera vez que lo necesitas y luego queda guardado en tu navegador.',
    steps: ['Elige tus videos o suéltalos en el recuadro.', 'Elige MP3 o WAV y la calidad del MP3.', 'Espera mientras se extrae el audio.', 'Descarga el archivo de audio.'],
    faq: [
      ['¿Qué formatos de video funcionan?', 'MP4, MOV, M4V, WebM, MKV, AVI, FLV, WMV y 3GP en la mayoría de los casos.'],
      ['¿Por qué la primera conversión tardó más?', 'Algunos formatos necesitan el conversor completo, de unos 30 MB, que se descarga una vez y luego queda guardado en tu navegador.'],
      ['¿Se suben mis videos?', local],
    ],
  },
  'wav-to-mp3': {
    slug: 'wav-a-mp3', name: 'WAV a MP3', blurb: 'Reduce grabaciones WAV a MP3',
    title: 'Convertir WAV a MP3 – Gratis, rápido y sin subir archivos',
    desc: 'Convierte WAV a MP3 gratis en tu navegador. Deja tus grabaciones WAV hasta 10 veces más ligeras, de 128 a 320 kbps. Sin subir nada y sin registro.',
    h1: 'Convertir WAV a MP3',
    lead: 'Haz tus grabaciones WAV lo bastante ligeras para enviarlas, compartirlas o guardarlas.',
    intro: 'Un WAV estéreo de 5 minutos pesa unos 50 MB. Como MP3 a 192 kbps pesa unos 7 MB y para la mayoría de la gente suena igual.',
    steps: ['Elige tus archivos WAV o suéltalos en el recuadro.', 'Elige la calidad del MP3.', 'Descarga los archivos MP3.'],
    faq: [
      ['¿Se pierde calidad al pasar de WAV a MP3?', 'El MP3 está comprimido, pero a 256 o 320 kbps la diferencia casi no se oye.'],
      ['¿Puedo convertir otros archivos de audio?', 'Sí. FLAC, OGG, AAC y M4A también funcionan, según tu navegador.'],
      ['¿Se suben mis archivos?', local],
    ],
  },
  'm4a-to-mp3': {
    slug: 'm4a-a-mp3', name: 'M4A a MP3', blurb: 'Convierte notas de voz del iPhone y M4A',
    title: 'Convertir M4A a MP3 – Convierte notas de voz gratis',
    desc: 'Convierte M4A a MP3 gratis, incluidas las notas de voz del iPhone y el audio de iTunes sin DRM. Funciona en tu navegador, sin subir nada.',
    h1: 'Convertir M4A a MP3',
    lead: 'Convierte archivos M4A, como las notas de voz del iPhone, en MP3 que suenan en cualquier dispositivo.',
    intro: 'M4A es el formato de audio predeterminado de Apple. Algunos autos, reproductores antiguos y sitios web solo aceptan MP3, así que al convertirlo suena en todas partes.',
    steps: ['Elige tus archivos M4A o suéltalos en el recuadro.', 'Elige la calidad del MP3.', 'Descarga tus archivos MP3.'],
    faq: [
      ['¿Cómo saco las notas de voz del iPhone?', 'En la app Notas de Voz, toca una nota, toca Compartir y guárdala en Archivos. Luego abre esta página en tu teléfono y elige el archivo.'],
      ['¿Se pueden convertir canciones compradas en iTunes?', 'Solo las que no tienen protección anticopia (DRM).'],
      ['¿Se suben mis archivos?', local],
    ],
  },
  'video-converter': {
    slug: 'convertidor-de-video', name: 'Convertidor de video', blurb: 'Convierte a MP4, WebM o MOV',
    title: 'Convertidor de video – Convierte a MP4, WebM o MOV gratis',
    desc: 'Convertidor de video online gratis. Convierte MOV, MKV, AVI, WebM y más a MP4, WebM o MOV en tu navegador. Sin subir archivos ni marca de agua.',
    h1: 'Convertidor de video',
    lead: 'Convierte videos a MP4, WebM o MOV sin instalar nada.',
    intro: 'El MP4 con H.264 se reproduce en casi cualquier celular, computadora, televisor y red social, así que es la opción más segura. La conversión ocurre en tu dispositivo, por lo que la velocidad depende de tu equipo y de la duración del video.',
    steps: ['Elige un video o suéltalo en el recuadro.', 'Elige el formato al que quieres convertir.', 'Mantén la pestaña abierta mientras se convierte; la barra muestra el avance.', 'Descarga el video convertido.'],
    faq: [
      ['¿Tiene marca de agua?', 'No. Tu video se convierte tal cual, sin marca de agua y sin límite de tiempo.'],
      ['¿Por qué es más lento que un programa de escritorio?', 'El conversor funciona dentro de tu navegador para proteger tu privacidad. Los clips cortos van rápido; los largos o en 4K tardan más.'],
      ['¿Cuál es el tamaño máximo?', 'Funciona mejor con videos de menos de unos 500 MB. Los más grandes dependen de la memoria de tu dispositivo.'],
      ['¿Se suben mis videos?', local],
    ],
  },
  'mov-to-mp4': {
    slug: 'mov-a-mp4', name: 'MOV a MP4', blurb: 'Convierte videos del iPhone y Mac',
    title: 'Convertir MOV a MP4 – Gratis, sin subir archivos ni marca de agua',
    desc: 'Convierte MOV a MP4 gratis. Haz que los videos del iPhone y Mac se reproduzcan en Windows, Android y redes sociales. Sin subir nada y sin marca de agua.',
    h1: 'Convertir MOV a MP4',
    lead: 'Haz que los videos MOV del iPhone y Mac se reproduzcan en Windows, Android y cualquier red social.',
    intro: 'Los MOV del iPhone suelen usar códecs que Windows y algunas webs no abren. El MP4 con H.264 es el formato de video más compatible.',
    steps: ['Elige tu video MOV o suéltalo en el recuadro.', 'Deja seleccionado "MP4 (H.264)".', 'Mantén la pestaña abierta mientras se convierte.', 'Descarga tu MP4.'],
    faq: [
      ['¿Pasar de MOV a MP4 baja la calidad?', 'El video se vuelve a codificar con una calidad alta, así que la diferencia casi no se nota.'],
      ['¿Puedo hacerlo en el iPhone?', 'Sí, funciona en Safari en iPhone y iPad, aunque los videos largos van más rápido en una computadora.'],
      ['¿Se suben mis videos?', local],
    ],
  },
  'compress-video': {
    slug: 'comprimir-video', name: 'Comprimir video', blurb: 'Haz tus videos más ligeros para compartir',
    title: 'Comprimir video online – Reduce el peso de un MP4 gratis',
    desc: 'Comprime videos gratis en tu navegador. Reduce el peso de MP4, MOV y WebM para correo, WhatsApp y Discord. Sin subir nada y sin marca de agua.',
    h1: 'Comprimir video',
    lead: 'Reduce tus videos para que quepan en el correo, WhatsApp, Discord y los límites de subida.',
    intro: 'Bajar la resolución a 720p con compresión media suele dejar un video del celular de 3 a 10 veces más ligero, y se sigue viendo bien en la pantalla de un teléfono.',
    steps: ['Elige un video o suéltalo en el recuadro.', 'Elige qué tan fuerte quieres la compresión.', 'Elige la resolución máxima. 720p sirve para casi todo.', 'Descarga el MP4 más ligero.'],
    faq: [
      ['¿Cuánto se reducirá mi video?', 'Depende del original. Los videos del celular en 1080p o 4K suelen bajar entre un 70 y un 90 % a 720p con compresión media.'],
      ['¿Qué ajuste uso para Discord o el correo?', 'Elige Fuerte y 480p o 720p para quedar por debajo de 25 MB en la mayoría de los clips cortos.'],
      ['¿Se suben mis videos?', local],
    ],
  },
  'video-to-gif': {
    slug: 'video-a-gif', name: 'Video a GIF', blurb: 'Crea un GIF a partir de un clip',
    title: 'Crear GIF desde un video – Convierte MP4 a GIF gratis',
    desc: 'Crea GIF a partir de videos MP4, MOV y WebM gratis. Elige el inicio, la duración, el tamaño y los cuadros por segundo. Sin subir nada y sin marca de agua.',
    h1: 'Crear un GIF desde un video',
    lead: 'Convierte un momento corto de un video en un GIF animado.',
    intro: 'Los GIF pesan mucho enseguida, así que mantenlos cortos: de 3 a 6 segundos, a 480 px de ancho y 10 cuadros por segundo es un buen tamaño para chats y webs.',
    steps: ['Elige un video o suéltalo en el recuadro.', 'Indica dónde empieza el GIF y cuánto dura.', 'Elige los cuadros por segundo y el ancho.', 'Descarga tu GIF.'],
    faq: [
      ['¿Cuánto puede durar el GIF?', 'Hasta 60 segundos, pero los GIF cortos pesan mucho menos y cargan más rápido.'],
      ['¿Por qué mi GIF pesa más que el video?', 'El GIF es un formato antiguo con poca compresión. Baja el ancho, los cuadros por segundo o la duración para que pese menos.'],
      ['¿Se suben mis videos?', local],
    ],
  },
  'mp4-to-gif': {
    slug: 'mp4-a-gif', name: 'MP4 a GIF', blurb: 'Crea un GIF desde un clip MP4',
    title: 'Convertir MP4 a GIF – Crea GIF desde un video gratis, sin subir',
    desc: 'Convierte un clip MP4 en un GIF animado gratis. Elige el inicio, la duración, el tamaño y los cuadros por segundo. Privado, sin subir nada y sin marca de agua.',
    h1: 'Convertir MP4 a GIF',
    lead: 'Recorta unos segundos de un MP4 y guárdalos como un GIF que se repite.',
    intro: 'Los GIF se reproducen solos en chats, correos y documentos donde el video no funciona. Mantenlos cortos, de 2 a 6 segundos, y de unos 480 px de ancho para que sigan siendo fáciles de compartir.',
    steps: ['Elige tu MP4 o suéltalo en el recuadro.', 'Indica el inicio y la duración en segundos.', 'Elige el ancho y los cuadros por segundo. 480 px a 12 cps es un buen punto de partida.', 'Descarga tu GIF.'],
    faq: [
      ['¿Por qué mi GIF pesa tanto?', 'El GIF es un formato antiguo con mala compresión. Un clip más corto, más estrecho o con menos cuadros por segundo pesa mucho menos.'],
      ['¿Cuánto puede durar el GIF?', 'Hasta 60 segundos, pero con menos de 6 segundos el archivo tiene un tamaño razonable.'],
      ['¿Se suben mis videos?', local],
    ],
  },
  'merge-pdf': {
    slug: 'unir-pdf', name: 'Unir PDF', blurb: 'Junta varios PDF en uno',
    title: 'Unir PDF – Junta archivos PDF gratis online, sin subirlos',
    desc: 'Une archivos PDF en un solo documento gratis. Ordénalos a tu gusto. Funciona en tu navegador, privado, sin subir nada y sin registro.',
    h1: 'Unir archivos PDF',
    lead: 'Junta varios PDF en un solo documento, en el orden que elijas.',
    intro: 'Útil para armar solicitudes, facturas, contratos y páginas escaneadas. Como no se sube nada, es seguro para documentos privados.',
    steps: ['Elige tus archivos PDF o suéltalos en el recuadro.', 'Usa las flechas para ponerlos en orden.', 'Haz clic en "Unir PDF".', 'Tu PDF unido se descarga automáticamente.'],
    faq: [
      ['¿Hay un límite de PDF que pueda unir?', 'No hay un límite fijo. Los archivos muy grandes dependen de la memoria de tu dispositivo.'],
      ['¿Puedo unir PDF protegidos con contraseña?', 'No. Quita primero la contraseña en la app con la que lo abres.'],
      ['¿Se suben mis PDF?', local],
    ],
  },
  'split-pdf': {
    slug: 'dividir-pdf', name: 'Dividir PDF', blurb: 'Extrae páginas o separa cada página',
    title: 'Dividir PDF – Extrae páginas de un PDF gratis, sin subirlo',
    desc: 'Divide un PDF gratis. Extrae las páginas que necesitas o guarda cada página como un PDF propio. Privado, en tu navegador, sin subir nada.',
    h1: 'Dividir PDF',
    lead: 'Saca solo las páginas que necesitas o separa un PDF en páginas sueltas.',
    intro: 'Escribe páginas e intervalos como "1-3, 7, 10-" para crear un PDF nuevo solo con esas páginas. Dejar fuera páginas también es una forma fácil de borrarlas.',
    steps: ['Elige un PDF o suéltalo en el recuadro.', 'Elige "Extraer páginas" y escríbelas, o elige "Cada página".', 'Haz clic en "Dividir PDF".', 'Descarga tu PDF nuevo o el ZIP con las páginas.'],
    faq: [
      ['¿Cómo borro páginas de un PDF?', 'Extrae todas las páginas menos las que quieres borrar. Por ejemplo, para quitar la página 4 de un archivo de 10 páginas, escribe "1-3, 5-10".'],
      ['¿Qué significa "10-"?', 'Significa de la página 10 hasta la última.'],
      ['¿Se suben mis PDF?', local],
    ],
  },
  'jpg-to-pdf': {
    slug: 'jpg-a-pdf', name: 'JPG a PDF', blurb: 'Convierte fotos y escaneos en PDF',
    title: 'Convertir JPG a PDF – Imágenes a PDF gratis, sin subirlas',
    desc: 'Convierte JPG, PNG y otras imágenes a PDF gratis. Junta fotos en un solo PDF, en A4 o Carta. Privado, sin subir nada.',
    h1: 'Convertir JPG a PDF',
    lead: 'Junta fotos, escaneos y capturas en un solo PDF.',
    intro: 'Ideal para enviar recibos fotografiados, documentos de identidad o formularios firmados como un único documento ordenado. Elige A4 o Carta para que se imprima bien, o deja cada página del tamaño de su imagen.',
    steps: ['Elige tus imágenes o suéltalas en el recuadro.', 'Usa las flechas para ordenar las páginas.', 'Elige el tamaño de página y el margen.', 'Haz clic en "Crear PDF" para descargarlo.'],
    faq: [
      ['¿Qué tipos de imagen funcionan?', 'JPG, PNG, WebP, GIF y BMP. Cada imagen se convierte en una página.'],
      ['¿El PDF se imprimirá bien?', 'Elige A4 o Carta con un margen pequeño para que se imprima limpio.'],
      ['¿Se suben mis imágenes?', local],
    ],
  },
  'png-to-pdf': {
    slug: 'png-a-pdf', name: 'PNG a PDF', blurb: 'Convierte capturas en PDF',
    title: 'Convertir PNG a PDF – Capturas e imágenes a PDF gratis',
    desc: 'Convierte imágenes PNG y capturas de pantalla a PDF gratis. Junta varias en un solo PDF, en A4 o Carta. Privado, sin subir nada.',
    h1: 'Convertir PNG a PDF',
    lead: 'Junta capturas de pantalla e imágenes PNG en un solo PDF.',
    intro: 'Útil para enviar una serie de capturas, un historial de chat o diseños como un solo documento que se abre en cualquier sitio.',
    steps: ['Elige tus archivos PNG o suéltalos en el recuadro.', 'Usa las flechas para ordenar las páginas.', 'Elige el tamaño de página y el margen.', 'Haz clic en "Crear PDF" para descargarlo.'],
    faq: [
      ['¿Se conserva la calidad del PNG en el PDF?', 'Sí. Las imágenes PNG se colocan en el PDF sin volver a comprimirlas.'],
      ['¿Puedo mezclar PNG y JPG?', 'Sí. Funciona cualquier mezcla de PNG, JPG, WebP, GIF y BMP.'],
      ['¿Se suben mis imágenes?', local],
    ],
  },
  'pdf-to-jpg': {
    slug: 'pdf-a-jpg', name: 'PDF a JPG', blurb: 'Guarda páginas de un PDF como imágenes',
    title: 'Convertir PDF a JPG – Páginas de PDF a imágenes gratis',
    desc: 'Convierte PDF a JPG o PNG gratis. Guarda cada página como una imagen de alta calidad. Funciona en tu navegador, sin subir nada.',
    h1: 'Convertir PDF a JPG',
    lead: 'Guarda cada página de un PDF como imagen JPG o PNG.',
    intro: 'Práctico para publicar un volante o un menú en redes sociales, añadir una página a una presentación o enviarla a alguien que no puede abrir PDF.',
    steps: ['Elige un PDF o suéltalo en el recuadro.', 'Elige JPG o PNG y la calidad.', 'Descarga la imagen o todas las páginas en un ZIP.'],
    faq: [
      ['¿Qué calidad elijo?', 'Alta (144 ppp) sirve para pantallas y redes sociales. Muy alta (216 ppp) es mejor para imprimir o ampliar.'],
      ['¿Puedo convertir solo una página?', 'Convierte el PDF y quédate con la imagen que necesitas. O usa primero Dividir PDF para sacar esa página.'],
      ['¿Se suben mis PDF?', local],
    ],
  },
  'pdf-to-png': {
    slug: 'pdf-a-png', name: 'PDF a PNG', blurb: 'Guarda páginas de un PDF como PNG nítidos',
    title: 'Convertir PDF a PNG – Páginas de PDF a imágenes PNG gratis',
    desc: 'Convierte páginas de un PDF a imágenes PNG gratis. Texto nítido y sin pérdida. Funciona en tu navegador, sin subir nada.',
    h1: 'Convertir PDF a PNG',
    lead: 'Guarda cada página de un PDF como una imagen PNG nítida.',
    intro: 'El PNG mantiene el texto y las líneas nítidos, sin bordes borrosos, así que es mejor que el JPG para diapositivas, gráficos, diagramas y documentos.',
    steps: ['Elige un PDF o suéltalo en el recuadro.', 'Deja PNG seleccionado y elige la calidad.', 'Descarga la imagen o todas las páginas en un ZIP.'],
    faq: [
      ['¿PNG o JPG para páginas de PDF?', 'PNG para texto, gráficos y diagramas. JPG para páginas con muchas fotos, cuando importa más que el archivo pese poco.'],
      ['¿Puedo convertir solo una página?', 'Convierte el PDF y quédate con la página que necesitas, o usa primero Dividir PDF.'],
      ['¿Se suben mis PDF?', local],
    ],
  },
  'rotate-pdf': {
    slug: 'girar-pdf', name: 'Girar PDF', blurb: 'Endereza páginas de lado o al revés',
    title: 'Girar PDF – Rota páginas de un PDF y guárdalo gratis, sin subirlo',
    desc: 'Gira las páginas de un PDF gratis y guarda el resultado. Gira todas las páginas o solo algunas. Privado, en tu navegador, sin subir nada.',
    h1: 'Girar páginas de un PDF',
    lead: 'Endereza escaneos de lado o al revés y guarda el PDF bien orientado.',
    intro: 'Gira todas las páginas o escribe números como "2, 5-6" para girar solo esas.',
    steps: ['Elige el giro y, si hace falta, qué páginas.', 'Elige tu PDF o suéltalo en el recuadro.', 'Descarga el PDF girado.'],
    faq: [
      ['¿El giro se guarda para siempre?', 'Sí. El PDF descargado se abre con la nueva orientación en cualquier lector de PDF.'],
      ['¿Puedo girar solo una página?', 'Sí. Escribe su número en el recuadro Páginas antes de elegir el archivo.'],
      ['¿Se suben mis PDF?', local],
    ],
  },
  'compress-photo-for-email': {
    slug: 'comprimir-fotos-para-correo', name: 'Comprimir fotos para el correo', blurb: 'Deja tus fotos listas para adjuntar',
    title: 'Comprimir fotos para enviar por correo – Reduce imágenes gratis',
    desc: 'Haz que las fotos del celular sean lo bastante ligeras para enviarlas por correo. Las deja en unos 1600 px y una fracción del peso, para que quepan más en un mensaje. Sin subir nada.',
    h1: 'Comprimir fotos para el correo',
    lead: 'Reduce un grupo de fotos del celular para que se adjunten y se envíen sin topar con los límites.',
    intro: 'Gmail y Outlook frenan los adjuntos en unos 20 a 25 MB por correo, que son apenas unas cuantas fotos del celular. Con cada foto a 1600 px de ancho se sigue viendo nítida en cualquier pantalla y suele quedar en 300 a 600 KB, así que puedes enviar muchas más en un solo correo.',
    steps: ['Elige tus fotos o suéltalas en el recuadro.', 'Deja el ancho máximo en 1600 px y la calidad en 75 %.', 'Descárgalas todas en un ZIP, o una a una, y adjúntalas a tu correo.'],
    faq: [
      ['¿Cuántas fotos puedo enviar después de comprimir?', 'A unos 400 KB cada una, caben unas 40 a 50 fotos en un correo de 20 MB.'],
      ['¿Las fotos se seguirán viendo bien?', 'Sí. 1600 px de ancho llenan la pantalla de una laptop y un 75 % de calidad casi no se distingue del original.'],
      ['¿Puedo fijar un tamaño exacto?', 'Sí. Escribe un número en Tamaño objetivo (KB), por ejemplo 500, y cada foto quedará por debajo.'],
      ['¿Se suben mis fotos?', local],
    ],
  },
  'compress-mp3': {
    slug: 'comprimir-mp3', name: 'Comprimir MP3', blurb: 'Baja el bitrate para reducir archivos MP3',
    title: 'Comprimir MP3 – Reduce el tamaño de un MP3 gratis (de 320 a 128 kbps), sin subir nada',
    desc: 'Haz tus MP3 más ligeros bajando el bitrate, por ejemplo de 320 a 128, 96 o 64 kbps, con opción mono para voz. Gratis, en tu navegador y sin subir archivos.',
    h1: 'Comprimir archivos MP3',
    lead: 'Reduce tus MP3 para correos, webs y pódcasts volviéndolos a codificar con un bitrate más bajo.',
    intro: 'Una canción de 4 minutos a 320 kbps pesa unos 9,6 MB. A 128 kbps pesa unos 3,8 MB y sigue sonando bien en el celular y la laptop; a 64 kbps en mono, una grabación de voz baja a unos 1,9 MB. Cada archivo se vuelve a codificar en tu propio dispositivo.',
    steps: ['Elige un bitrate. 128 kbps va bien para música; 96 o 64 kbps, para voz.', 'Elige Mono para notas de voz, charlas y pódcasts y el tamaño se reduce otra vez a la mitad.', 'Elige tus archivos MP3 o suéltalos en el recuadro.', 'Descarga cada MP3 más ligero o todos juntos en un ZIP.'],
    faq: [
      ['¿Cuánto más pequeño quedará mi MP3?', 'El tamaño depende del bitrate. De 320 a 128 kbps ahorras alrededor de un 60 %, y con 64 kbps en mono, alrededor de un 80 %. Si un archivo ya está en el bitrate elegido o por debajo, se conserva el original.'],
      ['¿Qué bitrate elijo?', '128 kbps para música que vas a compartir o publicar, 96 kbps para música de fondo en una web y 64 kbps en mono para voz, notas de voz y pódcasts.'],
      ['¿Sonará peor?', 'Cada paso hacia abajo quita algo de detalle. A 128 kbps suena bien para casi todo el mundo; por debajo de 96 kbps, los platillos y la reverberación suenan algo acuosos, algo que en la voz importa mucho menos.'],
      ['¿Puedo comprimir otros formatos de audio?', 'Sí. M4A, WAV, OGG y FLAC también funcionan, según tu navegador, y salen como MP3.'],
      ['¿Se suben mis archivos?', local],
    ],
  },
};

const gens = { img, audio, video, size, site };

// Returns the Spanish page for an English tool entry
export function translateTool(t) {
  const out = t.gen ? gens[t.gen[0]](t, t.gen) : hand[t.slug];
  if (!out) throw new Error('Missing Spanish text for ' + t.slug);
  for (const k of ['slug', 'name', 'blurb', 'title', 'desc', 'h1', 'lead', 'intro', 'steps', 'faq']) {
    if (!out[k] || (typeof out[k] === 'string' && out[k].includes('undefined'))) throw new Error(`Spanish ${k} missing for ${t.slug}`);
  }
  out.slug = slugify(out.slug);
  return out;
}

// Translated guides, keyed by the English page key. Links use English paths; build.mjs points them at the Spanish pages.
export function guides(name) {
  return {
    guides: {
      slug: 'guides', name: 'Guías', title: `Guías – ${name}`,
      desc: `Guías prácticas para comprimir, convertir y unir archivos gratis con ${name}.`,
      h1: 'Guías', lead: 'Respuestas cortas y prácticas para tareas de archivos del día a día, cada una con una herramienta gratuita que funciona en tu navegador.',
      musicians: '¿Tocas en directo, haces streams o publicas música? Mira las <a href="/tools-for-musicians/">herramientas de archivos gratis para músicos</a>.',
      more: 'Hay más guías <a href="/guides/" hreflang="en">en inglés</a>.',
    },
    'guides/compress-press-kit-photo-for-email': {
      slug: 'guides/comprimir-foto-de-prensa-para-email', name: 'Comprimir una foto de prensa para email',
      title: `Cómo comprimir una foto de prensa para enviarla por email (músicos, bandas, ponentes) – ${name}`,
      desc: 'Reduce una foto promocional en alta resolución para que se adjunte a un correo de contratación sin rebotar y siga viéndose nítida en pantalla. Gratis, sin subir nada.',
      body: `
<h1>Cómo comprimir una foto de prensa para enviarla por email</h1>
<p class="lead">Abre <a href="/compress-photo-for-email/">Comprimir fotos para email</a>, añade la foto y descarga la copia. Sale con unos 1600 px de ancho y unos cientos de KB: nítida en cualquier pantalla y ligera para cualquier bandeja de entrada.</p>
<h2>Por qué las fotos promocionales grandes dan problemas</h2>
<p>El archivo de un fotógrafo suele pesar entre 8 y 20 MB. Muchos servidores de correo limitan los adjuntos a unos 10 a 25 MB en total, y un correo pesado carga despacio en el celular, que es donde la mayoría de organizadores de eventos y encargados de salas lo leen primero.</p>
<h2>Paso a paso</h2>
<ol><li>Elige una foto fuerte. En un primer correo, una es mejor que cinco.</li><li>Abre <a href="/compress-photo-for-email/">Comprimir fotos para email</a> y añádela.</li><li>Descarga la copia más ligera y adjúntala, o colócala en el cuerpo del correo.</li><li>Guarda el original a tamaño completo para imprimir y para quien te lo pida.</li></ol>
<h2>¿Necesitas un tamaño de archivo exacto?</h2>
<p>Algunos formularios de contratación y directorios ponen un límite. Usa <a href="/compress-image-to-500kb/">500 KB</a>, <a href="/compress-image-to-200kb/">200 KB</a> o <a href="/compress-image-to-100kb/">100 KB</a>.</p>
<h2>¿Una foto para la firma del correo?</h2>
<p>Usa <a href="/resize-image-for-email-signature/">Redimensionar para firma de correo</a>, que fija el ancho en 300 px.</p>`,
    },
    'guides/voice-memo-to-mp3': {
      slug: 'guides/nota-de-voz-a-mp3', name: 'Convertir una nota de voz en MP3',
      title: `Cómo convertir una nota de voz (M4A) en MP3 – ${name}`,
      desc: 'Convierte notas de voz del iPhone y grabaciones de Android de M4A a MP3 para que se reproduzcan y se suban en cualquier sitio. Gratis, en tu navegador, sin subir nada.',
      body: `
<h1>Cómo convertir una nota de voz en MP3</h1>
<p class="lead">Abre <a href="/m4a-to-mp3/">M4A a MP3</a>, añade la grabación y descarga el MP3. Funciona en tu navegador, así que una idea de canción o una nota privada nunca sale de tu dispositivo.</p>
<h2>Por qué convertirla</h2>
<p>Las notas de voz del iPhone se guardan como M4A. Algunas webs, reproductores antiguos, radios de coche y apps de edición solo aceptan MP3. Además, el MP3 ocupa menos para enviarlo o compartirlo.</p>
<h2>Paso a paso</h2>
<ol><li>Comparte la nota desde la app Notas de Voz a Archivos, o envíala por AirDrop a tu computadora.</li><li>Abre <a href="/m4a-to-mp3/">M4A a MP3</a> y añade el archivo.</li><li>Elige 192 kbps para voz o 320 kbps para música.</li><li>Descarga el MP3.</li></ol>
<h2>¿Grabaste un WAV?</h2>
<p>Usa <a href="/wav-to-mp3/">WAV a MP3</a>. Para sacar el sonido de un video, usa <a href="/video-to-mp3/">Extraer audio de un video</a>.</p>
<h2>¿El MP3 sigue pesando demasiado para enviarlo?</h2>
<p>Usa <a href="/compress-mp3/">Comprimir MP3</a> y elige 64 kbps en mono. La voz se sigue oyendo clara con una fracción del tamaño.</p>`,
    },
    'guides/live-stream-video-to-mp3': {
      slug: 'guides/audio-de-directo-a-mp3', name: 'Sacar el audio de un video de directo',
      title: `Cómo sacar el audio de un video de directo en MP3 – ${name}`,
      desc: 'Guarda el sonido de tu propio directo, video de un concierto o ensayo como MP3 para escucharlo, compartirlo o publicarlo. Gratis, privado y sin subir nada.',
      body: `
<h1>Cómo sacar el audio de un video de directo en MP3</h1>
<p class="lead">Descarga la grabación de tu propio directo, abre <a href="/video-to-mp3/">Extraer audio de un video</a> (o <a href="/mp4-to-mp3/">MP4 a MP3</a>), añade el archivo y descarga el MP3.</p>
<h2>Para qué sirve</h2>
<ul><li>Volver a escuchar un set en el coche o dando un paseo.</li><li>Mandar una mezcla preliminar de una canción a un compañero de banda.</li><li>Publicar un clip de audio corto o un fragmento de pódcast de un stream de charla.</li></ul>
<h2>Paso a paso</h2>
<ol><li>Descarga la grabación de tu propio directo desde el panel de tu plataforma de streaming.</li><li>Abre <a href="/video-to-mp3/">Extraer audio de un video</a> y añade el archivo. Los directos largos tardan un rato, así que deja la pestaña abierta.</li><li>Elige 320 kbps para música o 128 kbps para charla.</li><li>Descarga el MP3.</li></ol>
<h2>¿Solo necesitas una parte corta?</h2>
<p>Recorta primero el video en el celular y convierte solo ese clip. Es mucho más rápido que convertir un directo de tres horas.</p>
<h2>¿El MP3 pesa demasiado para compartirlo?</h2>
<p>Un set largo a 320 kbps ocupa mucho enseguida. <a href="/compress-mp3/">Comprimir MP3</a> lo baja a 128 kbps para música o a 64 kbps en mono para charla.</p>
<p>Convierte solo grabaciones que sean tuyas o que tengas permiso para usar.</p>`,
    },
    'guides/shrink-video-for-email-or-whatsapp': {
      slug: 'guides/reducir-video-para-email-o-whatsapp', name: 'Reducir un video para email o WhatsApp',
      title: `Cómo reducir un video para enviarlo por email o WhatsApp – ${name}`,
      desc: 'Haz que un video del celular sea lo bastante ligero para enviarlo por correo o por una app de chat. Gratis en tu navegador, sin subir nada y sin marca de agua.',
      body: `
<h1>Cómo reducir un video para enviarlo por email o WhatsApp</h1>
<p class="lead">Abre <a href="/compress-video/">Comprimir video</a>, añade el video y descarga el MP4 más ligero.</p>
<h2>Los límites con los que te topas</h2>
<p>Los adjuntos de Gmail llegan hasta 25 MB y los de Outlook, hasta 20 MB. Las apps de chat también reducen o rechazan los archivos grandes. Un video de un minuto grabado en 4K con el celular puede pesar varios cientos de MB.</p>
<h2>Paso a paso</h2>
<ol><li>Abre <a href="/compress-video/">Comprimir video</a> y añade el archivo.</li><li>Deja la pestaña abierta mientras trabaja. Tarda más o menos lo que dura el video.</li><li>Descarga el MP4 y comprueba su tamaño.</li><li>¿Sigue siendo demasiado grande? Vuelve a pasarlo o recorta antes el video en el celular.</li></ol>
<h2>¿Un video de iPhone que no se reproduce en el PC?</h2>
<p>Conviértelo primero con <a href="/mov-to-mp4/">MOV a MP4</a>.</p>`,
    },
    'guides/make-a-gif-from-a-video': {
      slug: 'guides/crear-gif-desde-video', name: 'Crear un GIF a partir de un video',
      title: `Cómo crear un GIF a partir de un clip de video – ${name}`,
      desc: 'Convierte un clip de video corto en un GIF animado para una web, un correo o un chat. Gratis en tu navegador, sin subir nada y sin marca de agua.',
      body: `
<h1>Cómo crear un GIF a partir de un clip de video</h1>
<p class="lead">Abre <a href="/video-to-gif/">Video a GIF</a>, añade un clip corto y descarga el GIF.</p>
<h2>Que sea corto</h2>
<p>Los GIF crecen muy rápido. Entre dos y seis segundos es lo ideal para una reacción, un producto girando o un punteo de guitarra.</p>
<h2>Paso a paso</h2>
<ol><li>Recorta en el celular el momento que quieres o elige un clip corto.</li><li>Abre <a href="/video-to-gif/">Video a GIF</a> (<a href="/mp4-to-gif/">MP4 a GIF</a> para archivos MP4) y añádelo.</li><li>Descarga el GIF.</li></ol>
<h2>¿El GIF pesa demasiado?</h2>
<p>Usa un clip más corto o un video más pequeño. Para redes sociales, un MP4 corto suele verse mejor que un GIF y ocupa menos; ahí ayuda <a href="/compress-video/">Comprimir video</a>.</p>`,
    },
    'guides/etsy-product-photo-size': {
      slug: 'guides/tamano-de-fotos-para-etsy', name: 'Tamaño de fotos de producto para Etsy',
      title: `Tamaños de fotos de producto y banner para Etsy – ${name}`,
      desc: 'Los tamaños de foto que se ven nítidos en los anuncios, miniaturas y banners de tienda de Etsy, con una herramienta gratuita para redimensionar y comprimir cada uno.',
      body: `
<h1>Tamaños de fotos de producto y banner para Etsy</h1>
<p class="lead">Usa fotos de al menos 2000 px en el lado más corto para los anuncios y un banner de 3360 × 840 para la tienda. Las herramientas de abajo funcionan en tu navegador.</p>
<table><thead><tr><th>Imagen</th><th>Tamaño</th><th>Herramienta</th></tr></thead><tbody><tr><td>Foto del anuncio</td><td>2000 px o más en el lado más corto (4:3 es lo que mejor se ve)</td><td><a href="/resize-image/">Redimensionar imagen</a></td></tr><tr><td>Foto de producto cuadrada</td><td>2048 × 2048</td><td><a href="/resize-image-for-shopify-product-image/">Redimensionar</a></td></tr><tr><td>Banner grande de la tienda</td><td>3360 × 840</td><td><a href="/resize-image-for-etsy-banner/">Redimensionar</a></td></tr><tr><td>Peso de la foto del anuncio</td><td>que sea ligera, por debajo de 1 MB aprox.</td><td><a href="/compress-image-to-1mb/">Comprimir a 1 MB</a></td></tr></tbody></table>
<h2>Consejos que venden</h2>
<ul><li>Deja el producto en el centro. Etsy recorta las miniaturas en cuadrado en las búsquedas.</li><li>Usa luz natural y un fondo liso en la primera foto, y después enseña el artículo en uso.</li><li>Para mockups de ropa, muestra una foto en plano y otra puesta.</li></ul>
<p>Más tamaños: <a href="/guides/social-media-image-sizes/" hreflang="en">tamaños de imagen para redes sociales</a> (en inglés).</p>`,
    },
    'guides/podcast-and-audiobook-cover-size': {
      slug: 'guides/tamano-de-portada-de-podcast-y-audiolibro', name: 'Tamaño de portada de pódcast y audiolibro',
      title: `Tamaño de portada para pódcast y audiolibro (3000 × 3000) – ${name}`,
      desc: 'Los tamaños de portada cuadrada que piden Spotify, Apple Podcasts y las tiendas de audiolibros, con una herramienta gratuita para redimensionar y comprimir en tu navegador.',
      body: `
<h1>Tamaño de portada para pódcast y audiolibro</h1>
<p class="lead">Haz tu portada cuadrada de 3000 × 3000 píxeles. Abre <a href="/resize-image-for-podcast-cover/">Redimensionar para portada de pódcast</a>, añade tu diseño y descárgalo.</p>
<table><thead><tr><th>Dónde</th><th>Tamaño</th></tr></thead><tbody><tr><td>Apple Podcasts</td><td>de 1400 × 1400 a 3000 × 3000, cuadrada, JPG o PNG</td></tr><tr><td>Pódcasts de Spotify</td><td>cuadrada, alta resolución (3000 × 3000 es lo seguro)</td></tr><tr><td>Tiendas de audiolibros</td><td>cuadrada; 3000 × 3000 sirve para la mayoría</td></tr><tr><td>Portada de álbum para distribuidoras de música</td><td>3000 × 3000 (<a href="/resize-image-for-album-cover/">Redimensionar</a>)</td></tr></tbody></table>
<h2>Diseña para una miniatura diminuta</h2>
<ul><li>Casi todo el mundo ve tu portada en tamaño miniatura, así que usa palabras grandes y una imagen clara.</li><li>Aleja el texto de los bordes.</li><li>Si una tienda rechaza el peso del archivo, usa <a href="/compress-image-to-2mb/">Comprimir imagen a 2 MB</a>.</li></ul>`,
    },
    'tools-for-musicians': {
      slug: 'herramientas-para-musicos', name: 'Herramientas gratis para músicos',
      title: `Herramientas de archivos gratis para músicos y artistas – ${name}`,
      desc: 'Herramientas gratuitas y privadas en el navegador para los archivos de un músico en activo: fotos promocionales, portadas, notas de voz, audio de directos, clips de video y setlists en PDF.',
      body: `
<h1>Herramientas de archivos gratis para músicos</h1>
<p class="lead">${name} lo creó un músico en activo. Estas son las herramientas para las tareas de archivos de cada día al tocar en directo, hacer streams y publicar música. No se sube nada.</p>
<h2>Fotos y arte</h2>
<ul><li><a href="/compress-photo-for-email/">Comprimir una foto promocional para un correo de contratación</a> (<a href="/guides/compress-press-kit-photo-for-email/">guía</a>)</li><li><a href="/resize-image-for-album-cover/">Portada de álbum, 3000 × 3000</a></li><li><a href="/resize-image-for-bandcamp-album-art/">Portada para Bandcamp</a></li><li><a href="/resize-image-for-podcast-cover/">Portada de pódcast o audiolibro</a> (<a href="/guides/podcast-and-audiobook-cover-size/">guía</a>)</li><li><a href="/resize-image-for-youtube-thumbnail/">Miniatura de YouTube</a> y <a href="/resize-image-for-youtube-banner/">banner del canal</a></li><li><a href="/resize-image-for-twitch-banner/">Banner de Twitch</a></li><li><a href="/resize-image-for-tiktok-cover/">Portada de video de TikTok</a></li><li><a href="/resize-image-for-etsy-banner/">Banner de la tienda de merch en Etsy</a> (<a href="/guides/etsy-product-photo-size/">guía</a>)</li><li><a href="/resize-image-for-email-signature/">Foto para la firma del correo</a></li></ul>
<h2>Audio</h2>
<ul><li><a href="/m4a-to-mp3/">Nota de voz (M4A) a MP3</a> (<a href="/guides/voice-memo-to-mp3/">guía</a>)</li><li><a href="/wav-to-mp3/">Mezcla WAV a MP3</a></li><li><a href="/video-to-mp3/">Video de directo o concierto a MP3</a> (<a href="/guides/live-stream-video-to-mp3/">guía</a>)</li><li><a href="/compress-mp3/">Reducir un MP3 para enviarlo o publicarlo</a></li></ul>
<h2>Video</h2>
<ul><li><a href="/compress-video/">Reducir un clip para enviarlo</a> (<a href="/guides/shrink-video-for-email-or-whatsapp/">guía</a>)</li><li><a href="/mov-to-mp4/">MOV de iPhone a MP4</a></li><li><a href="/video-to-gif/">Clip a GIF</a> (<a href="/guides/make-a-gif-from-a-video/">guía</a>)</li></ul>
<h2>Papeleo</h2>
<ul><li><a href="/jpg-to-pdf/">Fotos del setlist o del contrato en un solo PDF</a></li><li><a href="/merge-pdf/">Unir rider, plano de escenario y factura</a></li></ul>
<h2>Hecho por</h2>
<p><a href="https://www.mattcutillo.com/">Matthew Cutillo</a>, músico de Long Island. <a href="https://www.youtube.com/@matthewcutillo/streams">Directos en YouTube</a> · <a href="https://mattcutillo.bandcamp.com">Bandcamp</a> · <a href="https://blueprint.mattcutillo.com/">Double Platinum Blueprint para artistas</a> · <a href="https://www.etsy.com/shop/MattCeeWorld">MattCeeWorld en Etsy</a></p>`,
    },
  };
}
