'use strict';

/* =========================================================
   Lukas — control personal de gastos (PWA, datos locales)
   Copyright (c) 2026 Izzy. Todos los derechos reservados.
   Prohibido copiar, modificar o redistribuir sin permiso. Ver LICENSE.
   ========================================================= */

/* ---------- Versión ----------
   Al publicar una versión nueva:
   1) sube APP_VERSION y agrega la entrada arriba de CHANGELOG,
   2) pon el mismo número en version.json (con sus "notes"), en CACHE dentro de sw.js
      y en los "?v=" de styles.css y app.js dentro de index.html. */
const APP_VERSION = '1.25.1';
const CHANGELOG = [
  { v: '1.25.1', date: '2026-12-06', items: [
    'Leer captura ahora entiende comprobantes (pago de servicio, compra, transferencia): un solo movimiento con a quién pagaste, el monto y la fecha',
    'Ya no aparece el monto dos veces ni se usa la fecha de vencimiento como fecha del pago',
  ] },
  { v: '1.25.0', date: '2026-12-06', items: [
    'Leer capturas de pantalla: elige una captura de la app de tu banco, marca el recuadro y Lukas anota los movimientos',
    'Detecta comercio, monto, fecha (incluso "Hoy" y "Ayer") y si es gasto o ingreso',
    'Revisas y corriges antes de agregar; los que ya tienes vienen desmarcados',
    'La imagen se lee dentro de tu teléfono, sin enviarse a ningún servidor',
  ] },
  { v: '1.24.1', date: '2026-12-06', items: [
    'Nuevo logo de Lukas: billetera con tarjeta dorada sobre verde esmeralda',
    'Íconos rediseñados con relleno suave, fichas con brillo y detalles dorados',
    'Pantalla de carga más elegante',
    'Saludo inteligente: buenos días (5 a 12 h), buenas tardes (12 a 20 h) y buenas noches, y cambia solo con la hora',
  ] },
  { v: '1.24.0', date: '2026-12-06', items: [
    'Nuevo diseño premium: colores más profundos, toques dorados, íconos nuevos y animaciones más suaves',
    'Sueldo: dile a Lukas cuánto y qué día te pagan y lo anota solo cada mes (sin duplicarlo al importar la cartola)',
    'Ahorros (antes Metas): plan inteligente según tu sueldo, elige un % y mándalo directo a tus ahorros',
    'Varios ahorros, cada uno con opciones de cuotas mensuales que se acomodan a tu sueldo',
    'Lukas te recuerda ahorrar cuando llega tu sueldo o te entra dinero',
    'Tutorial de bienvenida y mini tutoriales la primera vez que abres cada sección',
    'Toca el monto gastado del mes para ir directo a tus movimientos',
  ] },
  { v: '1.23.0', date: '2026-12-03', items: [
    'Gastos fijos: ahora puedes agregar compras en cuotas con tarjeta (💳)',
    'Muestra la cuota del mes, cuánto te queda por pagar y cuándo termina; avanza sola cada mes',
    'Al pagar la última cuota queda como ✓ Terminada y deja de sumar a tus fijos',
  ] },
  { v: '1.22.2', date: '2026-12-02', items: [
    'iPhone: ya no hace zoom al tocar dos veces seguido un botón ni al tocar un campo',
  ] },
  { v: '1.22.1', date: '2026-12-02', items: [
    'Toca "Disponible del mes" para ver de dónde viene el dinero: lo que entró, lo que salió y lo ahorrado',
    'Desde ahí puedes tocar cualquier movimiento para editar su monto',
    'Botón "Ajustar el disponible" para que calce con lo que realmente tienes',
    'El disponible ahora descuenta lo que apartaste como ahorro para tus metas',
  ] },
  { v: '1.22.0', date: '2026-12-02', items: [
    'Mejor compatibilidad con iPhone (iOS): sin zoom al escribir, ícono propio y nombre bajo el ícono',
    'En iPhone, el respaldo y la exportación se guardan con el menú de compartir (Archivos, AirDrop, WhatsApp…)',
    'Guía de instalación de iPhone actualizada, con aviso para no perder datos',
  ] },
  { v: '1.21.5', date: '2026-12-02', items: [
    'Al marcar "Entre mis cuentas", la opción de hacer lo mismo con los demás viene marcada y dice cuántos movimientos cambiará',
  ] },
  { v: '1.21.4', date: '2026-12-02', items: [
    'Al marcar "Entre mis cuentas" puedes pedir que lo recuerde: se aplica a lo que ya tienes y a las próximas cartolas',
    'Las reglas "siempre entre mis cuentas" se ven y se borran en Ajustes → Mis cuentas',
  ] },
  { v: '1.21.3', date: '2026-12-02', items: [
    'Al editar un gasto puedes marcarlo como "Ahorro para una meta": suma a la meta y deja de contar como gasto',
  ] },
  { v: '1.21.2', date: '2026-12-02', items: [
    'Al editar un movimiento siempre puedes marcarlo como "Entre mis cuentas" y elegir (o crear) su cuenta',
  ] },
  { v: '1.21.1', date: '2026-12-02', items: [
    'Botón "Borrar" en cada cartola del historial, aunque ya no aparezcan sus movimientos',
    'Se pueden borrar las importaciones antiguas que no tenían registro',
    'Ventana de confirmación antes de borrar, para no hacerlo sin querer',
  ] },
  { v: '1.21.0', date: '2026-12-02', items: [
    '🏦 Cuentas: separa CuentaRUT, Mercado Pago, tarjeta, efectivo… y elige la cuenta al importar',
    '🔄 Lo que pasas entre tus cuentas se detecta solo y no cuenta como gasto ni ingreso',
    '🔁 Gastos fijos y suscripciones: Lukas los detecta, te dice cuándo viene el cobro y puede anotarlos solo',
    '🎯 Metas de ahorro con barra de avance y cuánto guardar por semana',
    '🤝 Deudas: quién te debe y a quién le debes, con botón para recordar por WhatsApp',
  ] },
  { v: '1.20.0', date: '2026-12-02', items: [
    'Nuevo botón "Sugerir a Lukas": envía los comercios que organizaste para que Lukas los reconozca para todos',
    'Solo se envía el nombre del comercio y su categoría; nunca montos, fechas ni nombres de personas',
    'Lukas ahora reconoce Rapaz como restaurante',
  ] },
  { v: '1.19.1', date: '2026-12-02', items: [
    'Las transferencias que solo muestran el nombre de una persona ahora van a Transferencias',
    'Se reclasifica sola lo que ya estaba en "Otros"',
  ] },
  { v: '1.19.0', date: '2026-12-02', items: [
    'Clasifica mucho mejor: reconoce cientos de comercios y servicios de Chile',
    'Entiende nombres como "Mercadopago *comercio" o "Google *juego", y usa el tipo de movimiento',
    'Nuevo asistente "Organizar gastos": clasifica por comercio lo que quedó en "Otros" y lo recuerda',
    'Toca una categoría en el gráfico de Análisis (o en Inicio) para ver sus gastos en detalle',
  ] },
  { v: '1.18.2', date: '2026-12-02', items: [
    'Lee correctamente las cartolas en PDF de Mercado Pago',
    'En PDF de varias páginas ya no se pierden los movimientos de las primeras páginas',
    'Elige mejor el encabezado de la tabla cuando la cartola trae recuadros de resumen arriba',
    'Si un movimiento no tiene descripción, usa el tipo (ej. "Transferencia recibida")',
    'Lee mejor cartolas complejas: datos del titular arriba, descripciones en dos líneas, Excel con títulos y fechas como "15 de noviembre de 2026"',
    'Arreglo: montos como $28.300 en Excel ya no se confunden con fechas',
  ] },
  { v: '1.18.1', date: '2026-12-01', items: [
    'Arreglo: al importar una cartola, un RUT ya no se confunde con un monto',
    'Se ignoran las columnas de RUT, cuenta y documento, y las filas de saldo y totales',
    'Aviso si un monto parece demasiado grande, con opción de no importarlo',
  ] },
  { v: '1.18.0', date: '2026-12-01', items: [
    'Nuevo interruptor "Actualizaciones automáticas" en Ajustes → Acerca de',
    'Si lo apagas, Lukas se queda en tu versión y solo se actualiza cuando tú lo decides',
  ] },
  { v: '1.17.0', date: '2026-12-01', items: [
    'Cuando hay una actualización, aparece arriba de todo en Ajustes',
    'Puedes ver qué trae la versión nueva antes de actualizar',
    'Al agregar un movimiento nuevo, la fecha siempre parte en el día de hoy',
  ] },
  { v: '1.16.1', date: '2026-12-01', items: [
    'Arreglo: el aviso "Hay una nueva versión" ya no se queda pegado después de actualizar',
    'Al actualizar, Lukas descarga de verdad los archivos nuevos',
  ] },
  { v: '1.16.0', date: '2026-12-01', items: [
    'Nueva pantalla de carga al abrir Lukas',
    'El inicio desde el ícono del teléfono ahora es verde, igual que la pantalla de carga',
  ] },
  { v: '1.15.0', date: '2026-12-01', items: [
    'Importa cartolas de cualquier banco: ahora también en PDF (incluso con contraseña)',
    'Reconoce más formatos de columnas, fechas y montos, y cartolas de tarjeta de crédito',
    'Puedes elegir varias cartolas a la vez y revisarlas una por una',
    'Te avisa si ya importaste esa cartola o si tiene movimientos repetidos',
    'Historial de cartolas importadas en Ajustes, con opción de deshacer',
    'Lukas se mudó a GitHub Pages: las actualizaciones ya no gastan créditos',
    'Aviso de derechos de autor: © 2026 Izzy',
  ] },
  { v: '1.14.0', date: '2026-12-01', items: [
    'En Análisis → Por semana, toca una semana para ver sus gastos detallados',
    'Muestra en qué categorías gastaste esa semana y la lista de cada gasto',
    'Toca un gasto del detalle para editarlo',
  ] },
  { v: '1.13.0', date: '2026-12-01', items: [
    'Gráfico de porcentajes por categoría en Análisis, con el % dentro de cada color',
    'Toca una categoría para ver su monto y porcentaje en el centro',
    'Lista con color, monto, porcentaje y barra de cada categoría',
  ] },
  { v: '1.12.0', date: '2026-12-01', items: [
    'Reglas automáticas contraídas por defecto: la página de Ajustes es mucho más corta',
    'Al abrirlas, se ven compactas y agrupadas por categoría',
  ] },
  { v: '1.11.0', date: '2026-12-01', items: [
    'Aviso de privacidad: tus datos se guardan solo en tu teléfono y nadie más puede verlos',
    'Aparece en la bienvenida y siempre en Ajustes',
  ] },
  { v: '1.10.1', date: '2026-12-01', items: [
    'Deslizar hacia abajo ya no recarga la app por accidente',
  ] },
  { v: '1.10.0', date: '2026-12-01', items: [
    'Botón "Importar cartola" en Inicio para cargar tus movimientos más rápido',
    'Desaparece solo después de tu primera importación (o puedes cerrarlo con ✕)',
  ] },
  { v: '1.9.2', date: '2026-12-01', items: [
    'Toca la billetera de arriba a la izquierda para volver a Inicio (en el mes actual)',
  ] },
  { v: '1.9.1', date: '2026-12-01', items: [
    'Si Lukas ya está instalada, Ajustes dice "Instalado en tu teléfono"',
    'Lo recuerda aunque abras Lukas desde el navegador',
  ] },
  { v: '1.9.0', date: '2026-12-01', items: [
    'Pon tu nombre o un alias: aparece arriba en lugar de "Lukas"',
    'Toca tu nombre arriba para cambiarlo rápido',
  ] },
  { v: '1.8.0', date: '2026-12-01', items: [
    'Nuevo cuadro "Esta semana" en Inicio: lo gastado de lunes a hoy, comparado con la semana pasada',
    'En meses anteriores muestra tu promedio semanal',
    'Nuevo gráfico "Por semana" en Análisis, con la semana más cara del mes',
  ] },
  { v: '1.7.0', date: '2026-12-01', items: [
    'Nuevo cuadro "Disponible del mes": cuánto te queda de tu sueldo, con barra',
    'Botón "Registrar sueldo" cuando aún no anotas ingresos en el mes',
    '"Gasto por día" ahora muestra qué día es hoy',
  ] },
  { v: '1.6.1', date: '2026-12-01', items: [
    'Arreglo: la ventana de nuevo movimiento ahora se desplaza bien en todos los navegadores',
    'La página de atrás ya no se mueve mientras hay una ventana abierta',
    'Los botones Guardar y Cancelar quedan siempre visibles al fondo',
  ] },
  { v: '1.6.0', date: '2026-12-01', items: [
    'Guía de instalación paso a paso para Chrome, Samsung Internet, Edge, Firefox, Brave, Opera y iPhone',
    'Detecta tu navegador y, cuando se puede, muestra el botón "Instalar ahora"',
    'Indica en Ajustes si Lukas ya está instalada',
    'Botón para copiar el enlace de la app',
    'Toca la fecha arriba a la derecha para moverte entre años, meses y días',
    'Calendario con lo gastado cada día: toca un día para ver solo sus movimientos',
    'Con un día elegido, las flechas avanzan día por día',
  ] },
  { v: '1.5.0', date: '2026-12-01', items: [
    'Nuevo apartado "Acerca de" con la versión de la app',
    'Botón para buscar actualizaciones y aviso cuando hay una versión nueva',
    'Historial de novedades',
  ] },
  { v: '1.4.0', date: '2026-12-01', items: [
    'Cantidad en nuevo movimiento: botones − / + y atajos ×2, ×3, ×5, ×10',
    'El total se calcula solo y la lista muestra el detalle (ej: 4 × $2.500)',
  ] },
  { v: '1.3.0', date: '2026-12-01', items: [
    'Elige el tema en Ajustes → Apariencia: automático, claro u oscuro',
  ] },
  { v: '1.2.0', date: '2026-12-01', items: [
    'La app ahora se llama Lukas',
  ] },
  { v: '1.1.0', date: '2026-12-01', items: [
    'Diseño nuevo: anillo de presupuesto, íconos, barra flotante y formularios que suben desde abajo',
    'Modo oscuro automático',
  ] },
  { v: '1.0.0', date: '2026-12-01', items: [
    'Primera versión: gastos, ingresos, categorías y presupuestos',
    'Recomendaciones de ahorro',
    'Importar cartola de BancoEstado (Excel o CSV)',
    'Respaldo y exportación de datos',
  ] },
];

const PRIVACY_TEXT = 'Todo lo que anotas se guarda únicamente en este teléfono. Nadie más puede verlo: ni la persona que te compartió Lukas, ni otras personas que usen la app. No hay cuentas ni servidores con tu información.';

const STORE_KEY = 'mibolsillo:v1';
const SMALL_PURCHASE = 5000;          // umbral de "compra chica" (CLP)
const XLSX_URL = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
const money = n => fmt.format(Math.round(n || 0));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
const digits = s => parseInt(String(s ?? '').replace(/\D/g, ''), 10) || 0;

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MONTHS_SHORT = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayISO = () => iso(new Date());
const monthOf = s => s.slice(0, 7);
const monthLabel = mk => { const [y, m] = mk.split('-'); return `${MONTHS[+m - 1]} ${y}`; };
const daysInMonth = mk => { const [y, m] = mk.split('-').map(Number); return new Date(y, m, 0).getDate(); };
function shiftMonth(mk, delta) {
  let [y, m] = mk.split('-').map(Number);
  m += delta;
  while (m < 1) { m += 12; y--; }
  while (m > 12) { m -= 12; y++; }
  return `${y}-${pad(m)}`;
}

/* ---------- Datos por defecto ---------- */
const DEFAULT_CATS = [
  ['super', 'Supermercado', '🛒', '#2f9e6e', 'gasto', false],
  ['comida', 'Comida y delivery', '🍔', '#e8833a', 'gasto', true],
  ['transporte', 'Transporte', '🚌', '#3b7dd8', 'gasto', false],
  ['cuentas', 'Cuentas y servicios', '💡', '#8a6fd1', 'gasto', false],
  ['hogar', 'Arriendo y hogar', '🏠', '#6b7f99', 'gasto', false],
  ['salud', 'Salud', '💊', '#d64f6b', 'gasto', false],
  ['diversion', 'Diversión', '🎉', '#e0b021', 'gasto', true],
  ['compras', 'Compras', '🛍️', '#cf5fa8', 'gasto', true],
  ['suscripciones', 'Suscripciones', '📺', '#4fb0c6', 'gasto', true],
  ['educacion', 'Educación', '📚', '#5a8f3c', 'gasto', false],
  ['transfer', 'Transferencias', '↔️', '#8c8c8c', 'gasto', false],
  ['otros', 'Otros gastos', '📦', '#a3876a', 'gasto', false],
  ['sueldo', 'Sueldo', '💼', '#2f9e6e', 'ingreso', false],
  ['otros_ing', 'Otros ingresos', '💰', '#3b7dd8', 'ingreso', false],
].map(([id, name, emoji, color, type, optional]) => ({ id, name, emoji, color, type, optional, budget: 0 }));

// Palabras conocidas → categoría. Se comparan al inicio de una palabra ("enel" no calza con "general").
// Al agregar palabras nuevas aquí, sube RULES_VERSION para que también les lleguen a quienes ya usan la app.
const RULES_VERSION = 3;   // 3: transferencias a personas (solo nombre) → Transferencias
const RULE_GROUPS = {
  comida: ['uber eats', 'rappi', 'pedidosya', 'pedidos ya', 'mcdonald', 'starbucks', 'burger king', 'burger', 'domino', 'juan maestro',
    'doggis', 'kfc', 'wendy', 'subway', 'taco bell', 'papa john', 'pizza', 'telepizza', 'little caesar', 'sushi', 'niu sushi', 'wok',
    'empanada', 'cafe', 'cafeteria', 'dunkin', 'juan valdez', 'castano', 'pasteleria', 'panaderia', 'heladeria', 'restaurant',
    'restoran', 'sangucheria', 'fuente de soda', 'chorrillana', 'pollo', 'emporio la rosa', 'tarragona', 'schopdog', 'savory',
    'mamut', 'dominos', 'fast food', 'food', 'comida', 'delivery', 'cerveceria', 'botilleria', 'confiteria', 'torta', 'pastel',
    'completo', 'hamburgues', 'sangucher', 'shawarma', 'kebab', 'rapaz'],
  super: ['lider', 'jumbo', 'unimarc', 'santa isabel', 'sta isabel', 'tottus', 'acuenta', 'ok market', 'oxxo', 'big john', 'montserrat', 'alvi',
    'mayorista 10', 'supermercado', 'super ', 'minimarket', 'mini market', 'almacen', 'cornershop', 'distribuidora', 'verduleria', 'carniceria'],
  transporte: ['uber', 'cabify', 'didi', 'indriver', 'metro', 'red movilidad', 'transantiago', 'bip', 'copec', 'shell', 'petrobras',
    'aramco', 'esso', 'enex', 'terpel', 'autopista', 'costanera', 'vespucio', 'estacionamiento', 'parking', 'turbus', 'tur bus',
    'pullman', 'latam', 'sky airline', 'jetsmart', 'buses', 'bencina', 'combustible', 'peaje', 'taxi', 'lime', 'scooter'],
  cuentas: ['enel', 'cge', 'chilquinta', 'saesa', 'aguas andinas', 'esval', 'essbio', 'nuevosur', 'metrogas', 'abastible', 'lipigas',
    'gasco', 'entel', 'movistar', 'claro', 'vtr', 'wom', 'mundo pacifico', 'gtd', 'directv', 'virgin mobile', 'servipag', 'sencillito',
    'recarga', 'internet', 'telefonia', 'agua potable', 'gas licuado'],
  hogar: ['arriendo', 'gastos comunes', 'condominio', 'sodimac', 'easy', 'homecenter', 'construmart', 'ikea', 'casa ideas', 'ferreteria', 'muebles'],
  salud: ['farmacia', 'cruz verde', 'salcobrand', 'ahumada', 'dr simi', 'knop', 'isapre', 'fonasa', 'clinica', 'integramedica', 'redsalud',
    'megasalud', 'vidaintegra', 'dental', 'optica', 'laboratorio', 'medico', 'hospital', 'banmedica', 'colmena', 'consalud', 'cruz blanca',
    'nueva masvida', 'veterinaria', 'psicolog', 'kinesiolog'],
  diversion: ['cinemark', 'cineplanet', 'cinepolis', 'cine ', 'ticketmaster', 'puntoticket', 'passline', 'ticketplus', 'ticketpro', 'eventbrite',
    'steam', 'playstation', 'nintendo', 'xbox', 'epic games', 'riot', 'clash', 'supercell', 'google play', 'roblox', 'garena', 'free fire',
    'betano', 'betsson', 'jugabet', 'coolbet', '1xbet', 'bet365', 'apuesta', 'polla', 'loteria', 'casino', 'enjoy', 'dreams', 'juego',
    'gamer', 'twitch', 'bowling', 'teatro', 'museo', 'concierto', 'discoteca', 'karaoke', 'gimnasio', 'smartfit', 'sportlife', 'energy'],
  compras: ['falabella', 'ripley', 'paris', 'mercadolibre', 'mercado libre', 'aliexpress', 'shein', 'temu', 'amazon', 'hites', 'la polar',
    'abcdin', 'h&m', 'zara', 'adidas', 'nike', 'decathlon', 'pc factory', 'spdigital', 'linio', 'dafiti', 'outlet', 'libreria', 'floreria',
    'perfumeria', 'preunic', 'maicao', 'zapateria', 'ropa', 'tecnologia', 'bazar', 'regalo', 'jugueteria', 'mall '],
  suscripciones: ['netflix', 'spotify', 'disney', 'hbo', 'max.com', 'prime video', 'amazon prime', 'youtube', 'apple.com', 'icloud',
    'crunchyroll', 'paramount', 'star+', 'mubi', 'deezer', 'tidal', 'chatgpt', 'openai', 'claude', 'anthropic', 'canva', 'adobe',
    'microsoft', 'office 365', 'game pass', 'playstation plus', 'google one', 'dropbox', 'duolingo', 'suscripcion', 'membresia'],
  educacion: ['universidad', 'instituto', 'colegio', 'duoc', 'inacap', 'udemy', 'coursera', 'platzi', 'matricula', 'arancel', 'curso', 'preuniversitario'],
  transfer: ['transferencia', 'traspaso', 'transf', 'envio de dinero'],
  sueldo: ['remuneracion', 'sueldo', 'liquidacion', 'honorarios', 'nomina'],
  otros_ing: ['rentabilidad', 'intereses', 'interes ganado', 'devolucion', 'reembolso', 'cashback', 'reintegro'],
};
const DEFAULT_RULES = Object.entries(RULE_GROUPS).flatMap(([cat, kws]) => kws.map(kw => ({ kw, cat })));

// ¿La descripción es el nombre de una persona? (transferencias: "Hector", "Milenka Rojas", "HERRERA CASTILLO ISAIAS")
const FIRST_NAMES = new Set(('juan jose luis carlos jorge francisco pedro diego sebastian matias nicolas felipe cristian christian ' +
  'rodrigo pablo javier alejandro andres daniel manuel miguel ricardo fernando sergio claudio patricio hector mario oscar raul ' +
  'victor gonzalo ignacio tomas benjamin vicente martin joaquin agustin maximiliano lucas gabriel samuel isaias esteban eduardo ' +
  'roberto marcelo mauricio alexis camilo bastian kevin brayan jonathan alvaro hugo ivan julio cesar renato emilio rafael ariel ' +
  'david angel simon franco gaspar alonso cristobal leonardo hernan rene enrique alberto arturo antonio guillermo jaime nelson ' +
  'rolando ruben santiago thomas emiliano mateo ignacia maria ana carolina camila valentina javiera catalina fernanda constanza ' +
  'francisca daniela paula andrea claudia patricia carmen rosa isabel sofia antonia martina isidora josefa trinidad emilia ' +
  'agustina florencia macarena karina katherine nicole paola veronica monica marcela alejandra gabriela natalia barbara sandra ' +
  'lorena cecilia gloria teresa elena silvia pamela viviana milenka yasna scarlett belen pia rocio romina tamara fabiola ximena ' +
  'jimena margarita juana luisa laura lucia sara julia beatriz angela susana cristina mariana victoria amanda noemi ester raquel ' +
  'denisse yesenia jacqueline maite valeria antonella renata amparo krishna jeremy dylan axel bruno').split(' '));
const NOT_PERSON_RE = /\b(spa|ltda|limitada|eirl|s\.?a|sociedad|comercial|servicios|inversiones|store|shop|market|express|tienda|local|club|bar|cafe|restaurant|chile|santiago|online|pago|compra|empresa|centro|plaza|mall|farmacia|super)\b|shop|store|market/;
function looksLikePerson(desc) {
  const s = norm(desc).replace(/[^a-zñ\s]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!s || /\d/.test(norm(desc))) return false;
  const words = s.split(' ');
  if (words.length > 5 || NOT_PERSON_RE.test(s)) return false;
  if (['la', 'el', 'los', 'las', 'don', 'dona', 'san', 'santa', 'mi', 'tu'].includes(words[0])) return false;
  return words.some(w => FIRST_NAMES.has(w));
}

// Quita prefijos de pasarelas de pago para quedarse con el nombre real del comercio:
// "Mercadopago *laterner" → "laterner" · "Google *clash royale" → "clash royale" · "Ks* betano" → "betano"
function cleanMerchant(desc) {
  let s = norm(desc);
  for (let i = 0; i < 2; i++) {
    s = s.replace(/^(mercado ?pago|merpago|mercpago|mpago|mp|google|apple\.com\/bill|paypal|ks|pr|dl|sq|sp|pago online|dlocal|tbk|transbank|payu|flow|khipu)\s*\*+\s*/, '');
  }
  return s.replace(/\*/g, ' ').replace(/\b\d{3,}\b/g, ' ').replace(/^[^a-z0-9ñ]+|[^a-z0-9ñ]+$/g, '').replace(/\s+/g, ' ').trim();
}
// ¿La palabra clave aparece al inicio de alguna palabra del texto?
function ruleMatches(text, kw) {
  const k = norm(kw);
  if (!k) return false;
  for (let i = text.indexOf(k); i >= 0; i = text.indexOf(k, i + 1)) {
    if (i === 0 || !/[a-z0-9ñ]/.test(text[i - 1])) return true;
  }
  return false;
}

/* ---------- Estado ---------- */
let state;
let storageOk = true;

function freshState() {
  return {
    version: 1, txns: [], cats: structuredClone(DEFAULT_CATS),
    rules: DEFAULT_RULES.map(r => ({ ...r, def: true })), rulesVersion: RULES_VERSION,
    monthlyBudget: 0, imports: [],
    accounts: [{ id: 'acc_main', name: 'Principal', emoji: '🏦' }],   // cuentas (BancoEstado, Mercado Pago, efectivo…)
    fixed: [],          // gastos fijos confirmados o agregados a mano
    fixedIgnored: [],   // gastos detectados que dijiste que no son fijos
    goals: [],          // metas de ahorro
    debts: [],          // deudas: me deben / debo
  };
}
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.txns) && Array.isArray(s.cats)) return upgradeRules({ ...freshState(), rulesVersion: 1, ...s });
    }
  } catch { storageOk = false; }
  return freshState();
}
// Trae las palabras conocidas nuevas a quienes ya usaban la app, y reclasifica lo que estaba en "Otros"
function upgradeRules(s) {
  if ((s.rulesVersion || 1) >= RULES_VERSION) return s;
  const have = new Set(s.rules.map(r => norm(r.kw)));
  const catIds = new Set(s.cats.map(c => c.id));
  for (const r of DEFAULT_RULES) if (!have.has(norm(r.kw)) && catIds.has(r.cat)) s.rules.push({ ...r, def: true });
  s.rulesVersion = RULES_VERSION;
  const prev = state; state = s;   // categorize() usa el estado global
  for (const t of s.txns) if (t.cat === 'otros' || t.cat === 'otros_ing') t.cat = categorize(t.desc, t.type, t.extra || '');
  state = prev;
  return s;
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); storageOk = true; }
  catch { storageOk = false; toast('⚠️ No se pudo guardar en este dispositivo'); }
}

const catById = id => state.cats.find(c => c.id === id) || { id, name: 'Sin categoría', emoji: '❔', color: '#999', type: 'gasto', optional: false, budget: 0 };
const catsOf = type => state.cats.filter(c => c.type === type);

// extra: el resto de la fila de la cartola (ej. "Transferencia enviada", "Rentabilidad"), que también ayuda a clasificar
function categorize(desc, type, extra = '') {
  const d = [cleanMerchant(desc), norm(desc), norm(extra)].filter(Boolean).join(' | ');
  if (d) {
    // Primero las reglas propias (las que creaste tú), después las palabras conocidas; las más largas primero
    const own = new Set(state.rules.filter(r => !r.def).map(r => r.kw));
    const rules = [...state.rules].sort((a, b) => (own.has(b.kw) - own.has(a.kw)) || (b.kw.length - a.kw.length));
    for (const r of rules) {
      const c = state.cats.find(x => x.id === r.cat);
      if (c && c.type === type && ruleMatches(d, r.kw)) return r.cat;
    }
  }
  // Gasto con nombre de persona y sin regla que calce: es una transferencia
  if (type === 'gasto' && looksLikePerson(desc) && state.cats.some(c => c.id === 'transfer')) return 'transfer';
  return type === 'ingreso' ? (catsOf('ingreso').find(c => c.id === 'otros_ing') || catsOf('ingreso')[0])?.id
                            : (catsOf('gasto').find(c => c.id === 'otros') || catsOf('gasto')[0])?.id;
}

/* ---------- Cálculos ----------
   Los movimientos "entre mis cuentas" (t.internal) no son gastos ni ingresos reales:
   se ven en Movimientos, pero no cuentan en totales, gráficos ni recomendaciones. */
// También el ahorro para una meta (t.goalId): no es un gasto, suma a la meta
const countable = t => !t.internal && !t.goalId;
const txnsOfMonthAll = mk => state.txns.filter(t => monthOf(t.date) === mk);
const txnsOfMonth = mk => state.txns.filter(t => monthOf(t.date) === mk && countable(t));
function totals(mk) {
  let spent = 0, income = 0;
  for (const t of txnsOfMonth(mk)) t.type === 'gasto' ? spent += t.amount : income += t.amount;
  return { spent, income };
}
function spentByCat(mk) {
  const m = {};
  for (const t of txnsOfMonth(mk)) if (t.type === 'gasto') m[t.cat] = (m[t.cat] || 0) + t.amount;
  return m;
}
const monthHasData = mk => state.txns.some(t => monthOf(t.date) === mk && t.type === 'gasto' && countable(t));
function averageByCat(mk, n = 3) {
  const months = [];
  for (let i = 1; i <= 12 && months.length < n; i++) {
    const m = shiftMonth(mk, -i);
    if (monthHasData(m)) months.push(m);
  }
  const avg = {};
  for (const m of months) {
    const s = spentByCat(m);
    for (const k in s) avg[k] = (avg[k] || 0) + s[k] / months.length;
  }
  return { avg, months: months.length };
}

/* ---------- Motor de recomendaciones ---------- */
function computeInsights(mk) {
  const out = [];
  const cur = spentByCat(mk);
  const total = Object.values(cur).reduce((a, b) => a + b, 0);
  const { avg, months } = averageByCat(mk);
  const isCurrent = mk === monthOf(todayISO());
  const dim = daysInMonth(mk);
  const day = isCurrent ? new Date().getDate() : dim;
  const frac = day / dim;
  const canProject = isCurrent && day >= 7;
  const project = v => canProject ? v / frac : v;

  if (!state.txns.length) {
    return [
      { tone: 'tip', ico: 'spark', title: 'Bienvenido', text: 'Agrega tu primer gasto con el botón + o importa tu cartola. Con un par de semanas de datos empezarás a ver recomendaciones.' },
      { tone: 'good', ico: 'lock', title: 'Tus datos son solo tuyos', text: PRIVACY_TEXT },
    ];
  }
  // Próximos cobros de gastos fijos (de 3 días atrás a 3 días adelante, sin pago visto)
  if (isCurrent) {
    for (const f of state.fixed) {
      if (fixedPaidThisMonth(f) || !fixedActive(f)) continue;
      const next = fixedNextDate(f); if (!next) continue;
      const n = daysUntil(next);
      if (n < -3 || n > 3) continue;
      out.push({ tone: n <= 1 ? 'warn' : 'tip', ico: isCuota(f) ? 'card' : 'repeat', title: `${f.name}${isCuota(f) ? ` (cuota ${cuotaNum(f)}/${f.total})` : ''}: ${n < 0 ? 'atrasado' : n === 0 ? 'se cobra hoy' : n === 1 ? 'se cobra mañana' : `se cobra en ${n} días`}`,
        text: `${money(f.amount)}${state.accounts.length > 1 ? ` desde ${accById(f.account || state.accounts[0].id).name}` : ''}. ${n < 0 ? 'Todavía no aparece el pago este mes.' : 'Asegúrate de tener saldo.'}` });
    }
    // Deudas a tu favor con más de 2 semanas
    const old = state.debts.filter(d => !d.paid && d.dir === 'in' && daysUntil(d.date) <= -14);
    if (old.length) {
      const sum = old.reduce((a, d) => a + d.amount, 0);
      out.push({ tone: 'tip', ico: 'users', title: `Te deben ${money(sum)} hace más de 2 semanas`,
        text: `${old.slice(0, 3).map(d => d.person).join(', ')}${old.length > 3 ? ' y otros' : ''}. Abre Deudas y toca "Recordar" para mandarles un mensaje.` });
    }
    // Ahorro inteligente: recordar ahorrar cuando entra dinero
    const plan = savingsPlan();
    const saved = savedThisMonth(mk);
    const goAhorros = { label: 'Ir a Ahorros', attr: 'data-open-goals' };
    if (plan) {
      const target = round1000(plan.inc * plan.pct);
      const salaryIn = txnsOfMonth(mk).filter(isSalaryTxn).reduce((a, t) => a + t.amount, 0);
      const gotPaid = salaryIn >= plan.inc * 0.5 || totals(mk).income >= plan.inc * 0.8;
      if (gotPaid && saved < target) {
        out.unshift({ tone: 'good', ico: 'piggy', title: saved ? 'Te falta poco para tu ahorro del mes' : 'Llegó tu sueldo: ahorra primero',
          text: `Aparta ${money(target - saved)} ahora (${Math.round(plan.pct * 100)}% de tu sueldo). Ahorrar apenas te pagan es lo que mejor funciona.`, act: goAhorros });
      }
    }
    // Te entró dinero en los últimos 3 días (que no es el sueldo): sugerir guardar una parte
    const since = shiftDay(todayISO(), -3);
    const recentIn = state.txns.filter(t => t.type === 'ingreso' && countable(t) && !isSalaryTxn(t) && t.date >= since && t.date <= todayISO());
    const recentSum = recentIn.reduce((a, t) => a + t.amount, 0);
    const savedRecent = state.txns.filter(t => t.goalId && t.date >= since).reduce((a, t) => a + t.amount, 0) +
      state.goals.reduce((a, g) => a + (g.moves || []).filter(m => m.date >= since && m.amount > 0).reduce((s, m) => s + m.amount, 0), 0);
    if (recentSum >= 30000 && savedRecent < recentSum * 0.2) {
      out.unshift({ tone: 'good', ico: 'trend', title: `Te entraron ${money(recentSum)}`,
        text: `Aumentó el dinero en tu cuenta. Si guardas el 20% (${money(round1000(recentSum * 0.2))}) avanzas en tus ahorros sin notarlo.`, act: goAhorros });
    }
    // Sin sueldo configurado pero con un ingreso regular detectado
    if (!state.salary) {
      const d = detectSalary();
      if (d) out.push({ tone: 'tip', ico: 'briefcase', title: `¿Tu sueldo es de ${money(d.amount)}?`,
        text: `Lo vimos en ${d.months} meses, cerca del día ${d.day}. Confírmalo para que se anote solo y Lukas calcule cuánto ahorrar.`, act: { label: 'Confirmar sueldo', attr: 'data-open-salary' } });
    }
  }

  if (total === 0) {
    out.push({ tone: 'tip', ico: 'inbox', title: 'Sin gastos este mes', text: 'Aún no hay gastos registrados en este mes.' });
  }

  // 1) Dónde recortar rinde más: categorías prescindibles
  const cands = [];
  for (const c of state.cats) {
    if (c.type !== 'gasto' || !c.optional || !cur[c.id]) continue;
    const now = cur[c.id];
    const proj = project(now);
    const base = avg[c.id] || 0;
    if (base > 0 && proj > base * 1.1) {
      cands.push({ c, saving: proj - base, kind: 'avg', now, proj, base, pct: Math.round((proj / base - 1) * 100) });
    } else {
      cands.push({ c, saving: proj * 0.25, kind: 'cut', now, proj, share: total ? Math.round(now / total * 100) : 0 });
    }
  }
  cands.sort((a, b) => b.saving - a.saving);
  if (cands.length && cands[0].saving >= 1000) {
    const t = cands[0];
    const verb = canProject ? 'A este ritmo cerrarás el mes con' : (isCurrent ? 'Llevas' : 'Gastaste');
    const text = t.kind === 'avg'
      ? `${verb} ${money(t.proj)} en ${t.c.name}, ${t.pct}% más que tu promedio (${money(t.base)}). Volver a tu promedio te ahorraría ${money(t.saving)}.`
      : `${t.c.name} es el ${t.share}% de tus gastos del mes (${money(t.now)}). Bajarlo un 25% te ahorraría unos ${money(t.saving)} al mes.`;
    const others = cands.slice(1, 3).filter(x => x.saving >= 1000)
      .map(x => `${x.c.emoji} ${x.c.name} (${money(x.saving)})`).join(' · ');
    out.push({ tone: 'tip', ico: t.c.emoji, title: `Donde más rinde recortar: ${t.c.name}`, text, extra: others ? `También podrías ahorrar en: ${others}` : '' });
  } else if (total > 0 && !state.cats.some(c => c.optional && c.type === 'gasto')) {
    out.push({ tone: 'tip', ico: 'bulb', title: 'Marca tus gastos prescindibles', text: 'En Ajustes → Categorías marca con ⭐ las que son gustos (como Diversión) para que las recomendaciones apunten ahí.' });
  }

  // 2) Presupuesto total
  if (state.monthlyBudget > 0 && total > 0) {
    if (total > state.monthlyBudget) {
      out.push({ tone: 'warn', ico: 'alert', title: 'Te pasaste del presupuesto', text: `Llevas ${money(total)}, ${money(total - state.monthlyBudget)} sobre tu presupuesto de ${money(state.monthlyBudget)}.` });
    } else if (canProject) {
      const p = project(total);
      if (p > state.monthlyBudget * 1.02) {
        out.push({ tone: 'warn', ico: 'trend', title: 'Vas rápido este mes', text: `A este ritmo gastarás ${money(p)}, unos ${money(p - state.monthlyBudget)} sobre tu presupuesto. Para cumplirlo puedes gastar ${money((state.monthlyBudget - total) / Math.max(1, dim - day))} por día el resto del mes.` });
      } else {
        out.push({ tone: 'good', ico: 'check', title: 'Vas bien', text: `Proyectas cerrar el mes en ${money(p)}, dentro de tu presupuesto de ${money(state.monthlyBudget)}.` });
      }
    }
  }

  // 3) Presupuestos por categoría
  for (const c of state.cats) {
    if (c.type !== 'gasto' || !(c.budget > 0) || !cur[c.id]) continue;
    const used = cur[c.id] / c.budget;
    if (used >= 1) {
      out.push({ tone: 'warn', ico: c.emoji, title: `Presupuesto de ${c.name} superado`, text: `Llevas ${money(cur[c.id])} de ${money(c.budget)} (${money(cur[c.id] - c.budget)} de más).` });
    } else if (isCurrent && used >= 0.5 && used > frac + 0.15) {
      out.push({ tone: 'warn', ico: c.emoji, title: `${c.name}: vas adelantado`, text: `Es el día ${day} y ya usaste el ${Math.round(used * 100)}% del presupuesto (${money(cur[c.id])} de ${money(c.budget)}).` });
    }
  }

  // 4) Compras chicas que suman
  const smalls = txnsOfMonth(mk).filter(t => t.type === 'gasto' && t.amount <= SMALL_PURCHASE && t.cat !== 'transfer' && t.cat !== 'transporte');
  if (smalls.length >= 6) {
    const s = smalls.reduce((a, t) => a + t.amount, 0);
    out.push({ tone: 'tip', ico: 'coins', title: 'Las compras chicas suman', text: `Hiciste ${smalls.length} compras de menos de ${money(SMALL_PURCHASE)} que suman ${money(s)}.` });
  }

  // 5) Mayor alza en categorías necesarias
  if (months > 0) {
    let best = null;
    for (const c of state.cats) {
      if (c.type !== 'gasto' || c.optional || c.id === 'transfer' || !cur[c.id] || !avg[c.id]) continue;
      const diff = project(cur[c.id]) - avg[c.id];
      if (diff >= 10000 && diff / avg[c.id] >= 0.5 && (!best || diff > best.diff)) best = { c, diff };
    }
    if (best) out.push({ tone: 'tip', ico: best.c.emoji, title: `${best.c.name} subió`, text: `${canProject ? 'Proyectas' : 'Llevas'} ${money(best.diff)} más que tu promedio en ${best.c.name}. Revisa si fue algo puntual.` });
  } else if (total > 0) {
    out.push({ tone: 'tip', ico: 'calendar', title: 'Aprendiendo tus hábitos', text: 'Cuando tengas al menos un mes completo registrado podré comparar con tu promedio y darte recomendaciones más precisas.' });
  }

  if (!out.length) out.push({ tone: 'good', ico: 'check', title: 'Todo en orden', text: 'No veo nada fuera de lo normal este mes.' });
  return out;
}

/* ---------- UI: estado de vista ---------- */
let currentMonth = monthOf(todayISO());
let currentView = 'inicio';
let filterType = 'todos';

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2800);
}

function showView(v) {
  currentView = v;
  if (v !== 'movs') dayFilter = null;   // el filtro por día solo aplica a Movimientos
  $$('.view').forEach(s => s.hidden = s.id !== 'view-' + v);
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === v));
  try { sessionStorage.setItem('mb:view', v); } catch {}
  window.scrollTo(0, 0);
  render();
  coach('view-' + v);
}

function render() {
  $('#monthLabel').textContent = headerLabel();
  $('#brandName').textContent = state.profileName || 'Lukas';
  if (currentView === 'inicio') renderInicio();
  if (currentView === 'movs') renderMovs();
  if (currentView === 'analisis') renderAnalisis();
  if (currentView === 'ajustes') renderAjustes();
}

/* ---------- Inicio ---------- */
/* ---------- Semanas (lunes a domingo) ---------- */
function weekStart(s) { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return iso(d); }
function spentBetween(from, to) {
  let sum = 0;
  for (const t of state.txns) if (t.type === 'gasto' && countable(t) && t.date >= from && t.date <= to) sum += t.amount;
  return sum;
}
const shortDate = s => `${+s.slice(8)} ${MONTHS_SHORT[+s.slice(5, 7) - 1]}`;

function renderWeekBars() {
  const first = currentMonth + '-01';
  const last = `${currentMonth}-${pad(daysInMonth(currentMonth))}`;
  const today = todayISO();
  const weeks = [];
  for (let ws = weekStart(first); ws <= last; ws = shiftDay(ws, 7)) {
    const from = ws < first ? first : ws;
    const we = shiftDay(ws, 6);
    const to = we > last ? last : we;
    weeks.push({ from, to, v: spentBetween(from, to), cur: today >= from && today <= to });
  }
  const max = Math.max(1, ...weeks.map(w => w.v));
  const withData = weeks.filter(w => w.v > 0).length;
  const mes = MONTHS_SHORT[+currentMonth.slice(5) - 1];
  if (openWeek && !weeks.some(w => w.from === openWeek)) openWeek = null;
  $('#weekBars').innerHTML = weeks.map((w, i) => {
    const open = openWeek === w.from;
    return `
    <div class="wk-item ${open ? 'open' : ''}">
      <button type="button" class="wk ${w.cur ? 'cur' : ''} ${withData > 1 && w.v === max ? 'top' : ''}" data-week="${w.from}" aria-expanded="${open}">
        <div class="wl">${w.from === w.to ? +w.from.slice(8) : `${+w.from.slice(8)}–${+w.to.slice(8)}`} ${mes}<small>Semana ${i + 1}${w.cur ? ' · actual' : ''}${withData > 1 && w.v === max ? ' · la más cara' : ''}</small></div>
        <div class="track"><div class="fill" style="width:${w.v / max * 100}%"></div></div>
        <div class="wv">${w.v ? money(w.v) : '—'}</div>
        <span class="wk-chev">▾</span>
      </button>
      ${open ? weekDetail(w.from, w.to) : ''}
    </div>`;
  }).join('');
}

// Detalle de una semana: categorías y lista de gastos
let openWeek = null;
function weekDetail(from, to) {
  const list = state.txns.filter(t => t.type === 'gasto' && countable(t) && t.date >= from && t.date <= to)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.created || 0) - (b.created || 0));
  if (!list.length) return `<div class="wk-detail"><div class="empty" style="padding:14px">Sin gastos esta semana</div></div>`;
  const total = list.reduce((a, t) => a + t.amount, 0);
  const byCat = {};
  for (const t of list) byCat[t.cat] = (byCat[t.cat] || 0) + t.amount;
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const dayName = s => new Date(s + 'T12:00:00').toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric' }).replace('.', '');
  return `<div class="wk-detail">
    <div class="wd-title">Por categoría</div>
    ${cats.map(([id, v]) => {
      const c = catById(id); const p = v / total * 100;
      return `<div class="wd-cat">
        <span class="wd-name">${esc(c.emoji)} ${esc(c.name)}</span>
        <span class="wd-amt">${money(v)}</span>
        <span class="wd-pct" style="color:${esc(c.color)}">${p < 1 ? '<1' : Math.round(p)}%</span>
        <span class="lg-bar"><span style="width:${p}%;background:${esc(c.color)}"></span></span>
      </div>`;
    }).join('')}
    <div class="wd-title">Gastos (${list.length})</div>
    ${list.map(t => {
      const c = catById(t.cat);
      return `<button type="button" class="wd-txn" data-txn="${esc(t.id)}">
        <span class="wd-day">${esc(dayName(t.date))}</span>
        <span class="wd-emo">${esc(c.emoji)}</span>
        <span class="wd-desc">${esc(t.desc || c.name)}${t.qty > 1 ? ` <small>${t.qty} × ${money(t.unit)}</small>` : ''}</span>
        <span class="wd-val">${money(t.amount)}</span>
      </button>`;
    }).join('')}
    <div class="wd-total"><span>Total de la semana</span><b>${money(total)}</b></div>
  </div>`;
}

const IMPORT_PROMO_KEY = 'lukas:hideImportPromo';

const bubble = (c, extra = '') => `<span class="bubble ${extra}" style="--c:${esc(c.color)}">${esc(c.emoji)}</span>`;
const emptyBox = (emoji, text) => `<div class="empty"><span class="big">${emoji}</span>${text}</div>`;

function renderInicio() {
  renderTools();
  const { spent, income } = totals(currentMonth);
  const isCurrent = currentMonth === monthOf(todayISO());
  const days = isCurrent ? new Date().getDate() : daysInMonth(currentMonth);
  $('#heroLabel').textContent = `Gastado en ${MONTHS[+currentMonth.slice(5) - 1]}`;
  countUp($('#heroSpent'), spent);

  // Tarjeta "Organiza tus gastos": solo si hay gastos en "Otros gastos"
  const pending = organizeCount();
  $('#organizePromo').hidden = !pending;
  if (pending) $('#organizeTitle').textContent = `Tienes ${pending} ${pending === 1 ? 'gasto' : 'gastos'} en "Otros"`;

  // Tarjeta "Importa tu cartola": se oculta al importar por primera vez (o si la cierras)
  let importHidden = false;
  try { importHidden = localStorage.getItem(IMPORT_PROMO_KEY) === '1'; } catch {}
  $('#importPromo').hidden = importHidden || state.txns.some(t => t.src === 'import');

  // Disponible del mes: lo que te entró (sueldo y otros ingresos) menos lo gastado y lo ahorrado para metas
  const left = availableOf(currentMonth);
  const hasData = income > 0 || availAdjust(currentMonth) !== 0;
  $('#incomeCard').classList.toggle('tappable', hasData);
  $('#incomeCard').innerHTML = hasData ? `
      <span>Disponible del mes <small class="see-more">Ver de dónde ›</small></span>
      <strong class="${left >= 0 ? 'pos' : 'neg'}">${money(left)}</strong>
      <div class="track"><div class="fill ${left < 0 ? 'over' : ''}" style="width:${left < 0 ? 100 : income ? Math.min(100, left / income * 100) : 100}%"></div></div>
      <em>${left < 0 ? `Gastaste ${money(-left)} más de lo que te entró`
        : income ? `Queda el ${Math.floor(Math.min(1, left / income) * 100)}% de los ${money(income)} que te entraron`
        : 'Según tu ajuste manual'}</em>`
    : `
      <span>Disponible del mes</span>
      <strong>—</strong>
      <em>Configura tu sueldo y Lukas lo anotará solo cada mes</em>
      <button type="button" class="add-income" data-add-income>Configurar sueldo</button>`;

  // Gasto semanal
  if (isCurrent) {
    const today = todayISO();
    const ws = weekStart(today);
    const week = spentBetween(ws, today);
    // Comparación justa: mismos días de la semana pasada (lunes hasta el mismo día)
    const prev = spentBetween(shiftDay(ws, -7), shiftDay(today, -7));
    const diff = week - prev;
    $('#weekLabel').textContent = 'Esta semana';
    $('#weekSpent').textContent = money(week);
    $('#weekSub').innerHTML = `Desde el lun ${shortDate(ws)}` + (prev > 0 && diff !== 0
      ? `<br><span class="${diff > 0 ? 'up' : 'down'}">${diff > 0 ? '▲' : '▼'} ${money(Math.abs(diff))}</span> vs. semana pasada`
      : '');
  } else {
    $('#weekLabel').textContent = 'Promedio semanal';
    $('#weekSpent').textContent = money(spent / (days / 7));
    $('#weekSub').textContent = `En ${MONTHS[+currentMonth.slice(5) - 1]}`;
  }

  // Gasto promedio por día, con el día de hoy
  $('#heroDaily').textContent = money(spent / Math.max(1, days));
  $('#heroToday').textContent = isCurrent
    ? 'Hoy: ' + new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'short' }).replace(',', '')
    : `Promedio de ${days} días`;

  const b = state.monthlyBudget;
  if (b > 0) {
    const pct = spent / b;
    const C = 2 * Math.PI * 40;
    $('#heroSub').innerHTML = spent <= b
      ? `Te quedan <strong>${money(b - spent)}</strong> de ${money(b)}`
      : `<strong>${money(spent - b)}</strong> sobre tu presupuesto`;
    $('#heroRing').innerHTML = `
      <svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="40" stroke-width="10"/>
        <circle class="fg ${pct > 1 ? 'over' : ''}" cx="50" cy="50" r="40" stroke-width="10"
          stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(1, pct))}"/></svg>
      <div class="lbl"><b>${Math.round(pct * 100)}%</b><small>usado</small></div>`;
    $('#heroRing').hidden = false;
  } else {
    $('#heroSub').innerHTML = 'Define un presupuesto en Ajustes';
    $('#heroRing').hidden = true;
  }

  $('#insights').innerHTML = computeInsights(currentMonth).map(i => `
    <div class="insight ${i.tone}">
      <div class="ico">${icoHtml(i.ico)}</div>
      <div class="grow"><strong>${esc(i.title)}</strong><p>${esc(i.text)}</p>${i.extra ? `<div class="extra">${esc(i.extra)}</div>` : ''}
        ${i.act ? `<button type="button" class="btn small primary ins-act" ${i.act.attr}>${esc(i.act.label)}</button>` : ''}</div>
    </div>`).join('');

  const by = spentByCat(currentMonth);
  const rows = Object.entries(by).sort((a, b) => b[1] - a[1]);
  const max = rows.length ? rows[0][1] : 0;
  $('#catBars').innerHTML = rows.length ? rows.map(([id, v]) => {
    const c = catById(id);
    const ref = c.budget > 0 ? c.budget : max;
    const over = c.budget > 0 && v > c.budget;
    const sub = c.budget > 0
      ? `<span class="${over ? 'over' : ''}">${Math.round(v / c.budget * 100)}% de ${money(c.budget)}</span>`
      : `<span>${Math.round(v / spent * 100)}% del total</span>`;
    return `<div class="catrow tappable" data-cat="${esc(id)}" style="--c:${esc(c.color)}">
      ${bubble(c)}
      <div class="grow">
        <div class="top"><span>${esc(c.name)}${c.optional ? ' <span class="star">★</span>' : ''}</span><span>${money(v)}</span></div>
        <div class="track"><div class="fill ${over ? 'over' : ''}" style="width:${Math.min(100, v / ref * 100)}%"></div></div>
        <div class="sub">${sub}</div>
      </div>
    </div>`;
  }).join('') : emptyBox('🧾', 'Sin gastos en este mes');
}

/* ---------- Movimientos ---------- */
function renderMovs() {
  const sel = $('#filterCat');
  const prev = sel.value;
  sel.innerHTML = '<option value="">Todas las categorías</option>' +
    state.cats.map(c => `<option value="${esc(c.id)}">${esc(c.emoji)} ${esc(c.name)}</option>`).join('');
  sel.value = state.cats.some(c => c.id === prev) ? prev : '';

  const q = norm($('#search').value);
  const dayChip = dayFilter ? `<div class="day-filter">
      <span>📅 Solo el <b>${new Date(dayFilter + 'T12:00:00').toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })}</b></span>
      <button type="button" class="btn small" data-clear-day>Ver mes</button></div>` : '';
  // Filtro por cuenta (solo si tienes más de una)
  const accSel = $('#filterAcc');
  const prevAcc = accSel.value;
  accSel.hidden = state.accounts.length < 2;
  accSel.innerHTML = '<option value="">Todas las cuentas</option>' +
    state.accounts.map(a => `<option value="${esc(a.id)}">${esc(a.emoji)} ${esc(a.name)}</option>`).join('');
  accSel.value = state.accounts.some(a => a.id === prevAcc) ? prevAcc : '';

  const list = txnsOfMonthAll(currentMonth)
    .filter(t => !dayFilter || t.date === dayFilter)
    .filter(t => filterType === 'todos' || t.type === filterType)
    .filter(t => !sel.value || t.cat === sel.value)
    .filter(t => !accSel.value || accountOf(t) === accSel.value)
    .filter(t => !q || norm(t.desc).includes(q) || norm(catById(t.cat).name).includes(q))
    .sort((a, b) => b.date.localeCompare(a.date) || (b.created || 0) - (a.created || 0));

  if (!list.length) { $('#txnList').innerHTML = dayChip + emptyBox('🔍', dayFilter ? 'No hay movimientos este día' : 'No hay movimientos'); return; }

  const sumG = list.filter(t => t.type === 'gasto' && countable(t)).reduce((a, t) => a + t.amount, 0);
  const sumI = list.filter(t => t.type === 'ingreso' && countable(t)).reduce((a, t) => a + t.amount, 0);
  let html = dayChip + `<div class="month-sum"><div>Gastos<b>${money(sumG)}</b></div><div>Ingresos<b>${money(sumI)}</b></div><div>Movimientos<b>${list.length}</b></div></div>`;
  const groups = new Map();
  for (const t of list) { if (!groups.has(t.date)) groups.set(t.date, []); groups.get(t.date).push(t); }
  for (const [date, ts] of groups) {
    const d = new Date(date + 'T12:00:00');
    const dayTotal = ts.filter(countable).reduce((a, t) => a + (t.type === 'gasto' ? -t.amount : t.amount), 0);
    html += `<div class="day-head"><span>${d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'short' })}</span><span>${dayTotal > 0 ? '+' : ''}${money(dayTotal)}</span></div><div class="day-group">`;
    for (const t of ts) {
      const c = catById(t.cat);
      const acc = state.accounts.length > 1 ? accById(accountOf(t)) : null;
      const goal = t.goalId ? state.goals.find(g => g.id === t.goalId) : null;
      html += `<button class="txn ${t.internal ? 'internal' : ''} ${goal ? 'saving' : ''}" data-id="${esc(t.id)}">
        ${goal ? `<span class="bubble" style="--c:#14805c">${esc(goal.emoji || '🎯')}</span>` : t.internal ? '<span class="bubble" style="--c:#8c8c8c">🔄</span>' : bubble(c)}
        <span class="info"><div class="desc">${esc(t.desc || c.name)}</div><div class="cat">${goal ? `🎯 Ahorro · ${esc(goal.name)}` : t.internal ? 'Entre mis cuentas · no cuenta' : esc(c.name)}${acc ? ` · ${esc(acc.emoji)} ${esc(acc.name)}` : ''}${t.qty > 1 ? ` · ${t.qty} × ${money(t.unit)}` : ''}${t.src === 'fijo' ? ' · fijo' : ''}</div></span>
        <span class="amt ${t.type === 'ingreso' ? 'in' : ''}">${t.type === 'ingreso' ? '+' : '−'}${money(t.amount)}</span>
      </button>`;
    }
    html += '</div>';
  }
  $('#txnList').innerHTML = html;
}

/* ---------- Análisis ---------- */
let donutSel = null;   // categoría destacada en el gráfico de Análisis

// Lista de gastos de una categoría en el mes (se muestra al tocarla en el gráfico)
function catDetail(catId) {
  const c = catById(catId);
  const list = txnsOfMonth(currentMonth).filter(t => t.type === 'gasto' && t.cat === catId)
    .sort((a, b) => b.date.localeCompare(a.date) || b.amount - a.amount);
  const total = list.reduce((a, t) => a + t.amount, 0);
  const dayName = s => new Date(s + 'T12:00:00').toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '');
  // Comercios donde más gastaste dentro de la categoría
  const byM = new Map();
  for (const t of list) { const k = t.desc || c.name; byM.set(k, (byM.get(k) || 0) + t.amount); }
  const top = [...byM.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  return `<div class="cat-detail" style="--c:${esc(c.color)}">
    <div class="cd-head">
      <div class="grow"><b>${esc(c.emoji)} ${esc(c.name)}</b><span>${list.length} ${list.length === 1 ? 'gasto' : 'gastos'} · ${money(total)}</span></div>
      <button type="button" class="x-btn" data-cat="${esc(catId)}" aria-label="Cerrar detalle">✕</button>
    </div>
    ${top.length > 1 ? `<div class="cd-top">Donde más gastaste: ${top.map(([k, v]) => `<b>${esc(k.slice(0, 22))}</b> ${money(v)}`).join(' · ')}</div>` : ''}
    ${catId === otrosId() && list.length ? `<button type="button" class="btn small primary block" data-open-organize style="margin:6px 0 8px">🗂️ Organizar estos gastos</button>` : ''}
    ${list.map(t => `<button type="button" class="wd-txn" data-txn="${esc(t.id)}">
        <span class="wd-day">${esc(dayName(t.date))}</span>
        <span class="wd-desc">${esc(t.desc || c.name)}${t.qty > 1 ? ` <small>${t.qty} × ${money(t.unit)}</small>` : ''}</span>
        <span class="wd-val">${money(t.amount)}</span>
      </button>`).join('')}
    <p class="muted small" style="margin:8px 0 0;text-align:center">Toca un gasto para editarlo o cambiarle la categoría.</p>
  </div>`;
}
function renderAnalisis() {
  renderAccountBreakdown();
  const by = spentByCat(currentMonth);
  const rows = Object.entries(by).sort((a, b) => b[1] - a[1]);
  const total = rows.reduce((a, r) => a + r[1], 0);
  if (!total) {
    $('#donut').innerHTML = emptyBox('🍩', 'Sin gastos en este mes');
  } else {
    if (donutSel && !by[donutSel]) donutSel = null;
    const pctTxt = p => p < 1 ? '<1%' : Math.round(p) + '%';
    const R = 15.915;
    let off = 0, segs = '', labels = '';
    for (const [id, v] of rows) {
      const pct = v / total * 100;
      const c = catById(id);
      const dim = donutSel && donutSel !== id ? 'dim' : '';
      segs += `<circle class="seg ${dim}" data-cat="${esc(id)}" r="${R}" cx="21" cy="21" fill="none" stroke="${esc(c.color)}"
        stroke-width="${donutSel === id ? 7.5 : 6}" stroke-dasharray="${pct} ${100 - pct}" stroke-dashoffset="${25 - off}"></circle>`;
      // Porcentaje dentro de cada sección (solo si cabe)
      if (pct >= 6) {
        const a = (-90 + (off + pct / 2) * 3.6) * Math.PI / 180;
        labels += `<text class="seg-lbl ${dim}" x="${(21 + R * Math.cos(a)).toFixed(2)}" y="${(21 + R * Math.sin(a) + 0.9).toFixed(2)}" text-anchor="middle">${pctTxt(pct)}</text>`;
      }
      off += pct;
    }
    // Centro: total, o la categoría elegida
    const sel = donutSel ? catById(donutSel) : null;
    const center = sel
      ? `<text x="21" y="17.6" text-anchor="middle" font-size="2.6" class="c-sub">${esc(sel.emoji)} ${esc(sel.name.length > 16 ? sel.name.slice(0, 15) + '…' : sel.name)}</text>
         <text x="21" y="22.4" text-anchor="middle" font-size="4.1" font-weight="800" class="c-main">${esc(money(by[donutSel]))}</text>
         <text x="21" y="26.4" text-anchor="middle" font-size="3" font-weight="700" fill="${esc(sel.color)}">${pctTxt(by[donutSel] / total * 100)} del total</text>`
      : `<text x="21" y="19.4" text-anchor="middle" font-size="2.8" class="c-sub">Total del mes</text>
         <text x="21" y="24.2" text-anchor="middle" font-size="4.3" font-weight="800" class="c-main">${esc(money(total))}</text>
         <text x="21" y="27.6" text-anchor="middle" font-size="2.3" class="c-sub">Toca una categoría</text>`;
    $('#donut').innerHTML = `
      <svg viewBox="0 0 42 42" role="img" aria-label="Porcentaje de gastos por categoría">${segs}${labels}${center}</svg>
      <div class="legend">${rows.map(([id, v]) => {
        const c = catById(id);
        const pct = v / total * 100;
        return `<button type="button" class="lg-row ${donutSel === id ? 'sel' : ''} ${donutSel && donutSel !== id ? 'dim' : ''}" data-cat="${esc(id)}">
          <i style="background:${esc(c.color)}"></i>
          <span class="lg-name">${esc(c.emoji)} ${esc(c.name)}</span>
          <span class="lg-amt">${money(v)}</span>
          <span class="lg-pct" style="color:${esc(c.color)}">${pctTxt(pct)}</span>
          <span class="lg-bar"><span style="width:${pct}%;background:${esc(c.color)}"></span></span>
        </button>`;
      }).join('')}</div>
      ${donutSel ? catDetail(donutSel) : ''}`;
  }

  renderWeekBars();

  const months = [5, 4, 3, 2, 1, 0].map(i => shiftMonth(currentMonth, -i));
  const vals = months.map(m => totals(m).spent);
  const max = Math.max(1, ...vals);
  const short = v => v >= 1e6 ? (v / 1e6).toFixed(1).replace('.', ',') + 'M' : v >= 1000 ? Math.round(v / 1000) + 'k' : String(v);
  $('#bars6').innerHTML = months.map((m, i) => `
    <div class="col ${m === currentMonth ? 'cur' : ''}">
      <div class="val">${vals[i] ? '$' + short(vals[i]) : ''}</div>
      <div class="bar" style="height:${vals[i] / max * 85}%"></div>
      <div>${MONTHS_SHORT[+m.slice(5) - 1]}</div>
    </div>`).join('');

  const { avg, months: n } = averageByCat(currentMonth);
  const ids = [...new Set([...Object.keys(by), ...Object.keys(avg)])]
    .sort((a, b) => (by[b] || 0) - (by[a] || 0) || (avg[b] || 0) - (avg[a] || 0));
  if (!n) {
    $('#compareTable').innerHTML = '<div class="empty">Aún no hay meses anteriores para comparar</div>';
  } else {
    $('#compareTable').innerHTML = `<table><tr><th>Categoría</th><th>Este mes</th><th>Promedio</th><th>Dif.</th></tr>${ids.map(id => {
      const c = catById(id), a = avg[id] || 0, v = by[id] || 0, d = v - a;
      return `<tr><td>${esc(c.emoji)} ${esc(c.name)}</td><td>${money(v)}</td><td>${money(a)}</td>
        <td class="${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '+' : d < 0 ? '−' : ''}${money(Math.abs(d))}</td></tr>`;
    }).join('')}</table>`;
  }
}

/* ---------- Ajustes ---------- */
function renderAjustes() {
  renderAccountsCard();
  renderAutoUpdate();
  if (document.activeElement !== $('#profileName')) $('#profileName').value = state.profileName || '';
  renderAbout();
  updateInstallUI();
  $('#salarySummary').textContent = salarySummaryText();
  $('#monthlyBudget').value = state.monthlyBudget ? money(state.monthlyBudget) : '';
  const sections = ['gasto', 'ingreso'].map(type => `
    <div class="group-label">${type === 'gasto' ? 'Gastos' : 'Ingresos'}</div>
    ${catsOf(type).map(c => `
      <div class="list-item" data-cat="${esc(c.id)}">
        ${bubble(c)}
        <div class="grow"><div>${esc(c.name)}${c.optional ? ' <span class="star">★</span>' : ''}</div>
          <div class="sub">${c.budget > 0 ? 'Presupuesto ' + money(c.budget) : (type === 'gasto' ? 'Sin presupuesto' : '')}</div></div>
        <span class="muted">›</span>
      </div>`).join('')}`).join('');
  $('#catList').innerHTML = sections;

  $('#ruleCat').innerHTML = state.cats.map(c => `<option value="${esc(c.id)}">${esc(c.emoji)} ${esc(c.name)}</option>`).join('');
  // Historial de cartolas importadas (más recientes primero)
  const imps = [...(state.imports || [])].reverse();
  // Movimientos importados que no pertenecen a ninguna cartola del historial (importaciones antiguas)
  const impIds = new Set(imps.map(i => i.id));
  const orphans = state.txns.filter(t => t.src === 'import' && !impIds.has(t.importId)).length;
  $('#importHistoryWrap').hidden = !imps.length && !orphans;
  $('#importHistoryCount').textContent = imps.length + (orphans ? 1 : 0);
  $('#importHistory').innerHTML = imps.map(i => {
    const left = state.txns.filter(t => t.importId === i.id).length;
    const range = i.from ? (i.from === i.to ? fmtDate(i.from) : `${fmtDate(i.from)} – ${fmtDate(i.to)}`) : 'sin fechas';
    const acc = state.accounts.length > 1 && i.account ? ` · ${accById(i.account).name}` : '';
    return `<div class="imp-row">
      <div class="grow"><div class="imp-name">${esc(i.name)}</div>
        <div class="sub">${esc(i.format || '')}${esc(acc)} · importada el ${fmtDate(iso(new Date(i.at)))} · ${left} mov. · ${range}</div></div>
      <button type="button" class="btn small danger" data-del-import="${esc(i.id)}">🗑 Borrar</button>
    </div>`;
  }).join('') + (orphans ? `<div class="imp-row">
      <div class="grow"><div class="imp-name">Importaciones antiguas sin registro</div>
        <div class="sub">${orphans} mov. importados antes de que existiera este historial</div></div>
      <button type="button" class="btn small danger" data-del-import="__orphans">🗑 Borrar</button>
    </div>` : '');

  // Reglas: contraídas por defecto y agrupadas por categoría como etiquetas compactas
  // Solo tus reglas; las palabras conocidas de Lukas funcionan solas y no se listan
  const mine = state.rules.filter(r => !r.def);
  const known = state.rules.length - mine.length;
  const n = mine.length;
  $('#rulesSummaryText').textContent = n ? `Ver tus ${n} ${n === 1 ? 'regla' : 'reglas'}` : 'Aún no creas reglas';
  $('#rulesKnown').textContent = `Además, Lukas reconoce ${known} comercios y servicios conocidos por su cuenta.`;
  const groups = state.cats
    .map(c => ({ c, kws: mine.filter(r => r.cat === c.id).map(r => r.kw).sort((a, b) => a.localeCompare(b)) }))
    .filter(g => g.kws.length);
  $('#ruleList').innerHTML = groups.length ? groups.map(g => `
    <div class="rule-group">
      <div class="rg-head">${esc(g.c.emoji)} ${esc(g.c.name)} <span>${g.kws.length}</span></div>
      <div class="rg-chips">${g.kws.map(k => `<span class="rchip">${esc(k)}<button type="button" data-rule="${esc(k)}" aria-label="Eliminar regla ${esc(k)}">✕</button></span>`).join('')}</div>
    </div>`).join('') : '<div class="empty">Sin reglas</div>';
}

/* ---------- Diálogo de movimiento ---------- */
let editing = null;       // id del movimiento en edición
let txnType = 'gasto';
let txnCat = null;
let origCat = null;

function guessKeyword(desc) {
  const words = norm(desc).replace(/[^a-z0-9ñ .]/g, ' ').split(' ')
    .filter(w => w.length >= 3 && !/^\d+$/.test(w) && !['compra', 'pago', 'cargo', 'abono', 'para', 'con', 'del', 'los', 'las', 'tarjeta', 'debito', 'credito', 'nacional', 'internacional', 'web', 'pos', 'spa', 'ltda'].includes(w));
  return words[0] || '';
}

function fillCatGrid() {
  const list = catsOf(txnType);
  if (!list.some(c => c.id === txnCat)) txnCat = list[0]?.id;
  $('#txnCats').innerHTML = list.map(c => `<button type="button" data-cat="${esc(c.id)}" class="${c.id === txnCat ? 'active' : ''}">${bubble(c)}${esc(c.name)}</button>`).join('');
  $$('#txnType button').forEach(b => b.classList.toggle('active', b.dataset.type === txnType));
  updateLearn();
  updateGoalField();
}
function updateLearn() {
  const desc = $('#txnDesc').value.trim();
  const show = !!desc && (!editing || txnCat !== origCat);
  $('#learnWrap').hidden = !show;
  if (show && !$('#txnLearnKw').dataset.touched) $('#txnLearnKw').value = guessKeyword(desc);
}

function openTxn(id) {
  const t = id ? state.txns.find(x => x.id === id) : null;
  editing = t ? t.id : null;
  txnType = t ? t.type : 'gasto';
  txnCat = t ? t.cat : null;
  origCat = txnCat;
  $('#txnTitle').textContent = t ? 'Editar movimiento' : 'Nuevo movimiento';
  $('#txnAmount').value = t ? money(t.unit || t.amount) : '';
  $('#txnQty').value = t?.qty > 1 ? t.qty : 1;
  updateQty();
  $('#txnDesc').value = t ? t.desc : '';
  $('#txnDate').value = t ? t.date : todayISO();   // movimiento nuevo: siempre con la fecha de hoy
  $('#txnLearn').checked = false;
  delete $('#txnLearnKw').dataset.touched;
  $('#txnDelete').hidden = !t;
  // Cuenta y "Entre mis cuentas": siempre visibles (desde la lista de cuentas también se puede crear una nueva)
  $('#txnAccWrap').hidden = false;
  $('#txnAccount').innerHTML = accountOptions(t ? accountOf(t) : (state.lastManualAccount && state.accounts.some(a => a.id === state.lastManualAccount) ? state.lastManualAccount : state.accounts[0].id), true);
  $('#txnInternalWrap').hidden = false;
  $('#txnInternal').checked = !!t?.internal;
  $('#intLearn').checked = true;   // marcado por defecto: lo normal es querer lo mismo para los iguales
  delete $('#intLearnKw').dataset.touched;
  updateIntLearn();
  $('#txnGoal').innerHTML = goalOptions(t?.goalId && state.goals.some(g => g.id === t.goalId) ? t.goalId : '');
  fillCatGrid();
  $('#txnDialog').showModal();
  if (!t) setTimeout(() => $('#txnAmount').focus(), 50);
}

function addRule(kw, cat, applyExisting) {
  kw = norm(kw);
  if (!kw) return 0;
  state.rules = state.rules.filter(r => norm(r.kw) !== kw);
  state.rules.push({ kw, cat });
  let n = 0;
  if (applyExisting) {
    const type = catById(cat).type;
    for (const t of state.txns) {
      const text = [cleanMerchant(t.desc), norm(t.desc), norm(t.extra || '')].join(' | ');
      if (t.type === type && t.cat !== cat && ruleMatches(text, kw)) { t.cat = cat; n++; }
    }
  }
  return n;
}

/* ---------- Asistente "Organizar gastos" ----------
   Agrupa los gastos que quedaron en "Otros gastos" por comercio. Al elegir una categoría
   se crea una regla con el nombre del comercio: se aplica a todos y a las próximas cartolas. */
const otrosId = () => (catsOf('gasto').find(c => c.id === 'otros') || {}).id;
function unsortedGroups() {
  const groups = new Map();
  for (const t of state.txns) {
    if (t.type !== 'gasto' || t.cat !== otrosId() || !countable(t)) continue;
    const key = cleanMerchant(t.desc) || norm(t.extra || '') || '(sin descripción)';
    const g = groups.get(key) || { key, label: t.desc || key, n: 0, total: 0 };
    g.n++; g.total += t.amount;
    groups.set(key, g);
  }
  return [...groups.values()].sort((a, b) => b.total - a.total);
}
function renderOrganize() {
  const groups = unsortedGroups().filter(g => !orgSkipped.has(g.key));
  const cats = catsOf('gasto').filter(c => c.id !== otrosId());
  $('#orgCount').textContent = groups.length
    ? `${groups.reduce((a, g) => a + g.n, 0)} gastos de ${groups.length} comercios sin categoría`
    : '';
  $('#orgList').innerHTML = groups.length ? groups.slice(0, 40).map(g => `
    <div class="org-item" data-key="${esc(g.key)}">
      <div class="org-head">
        <div class="grow"><b>${esc(g.label)}</b><span>${g.n} ${g.n === 1 ? 'gasto' : 'gastos'} · ${money(g.total)}${isGenericKey(g.key) ? ' · sin nombre de comercio (no se recordará)' : ''}</span></div>
        <button type="button" class="x-btn" data-skip="${esc(g.key)}" aria-label="Dejar en Otros">✕</button>
      </div>
      <div class="org-cats">${cats.map(c => `<button type="button" data-cat="${esc(c.id)}">${esc(c.emoji)} ${esc(c.name)}</button>`).join('')}</div>
      ${isGenericKey(g.key) && g.n > 1 ? `<button type="button" class="btn small block" data-one-by-one style="margin-top:8px">Ver uno por uno</button>` : ''}
    </div>`).join('')
    : `<div class="empty"><span class="big">🎉</span>¡Todo organizado! No quedan gastos en "Otros".</div>`;
}
let orgSkipped = new Set();   // comercios que decidiste dejar en "Otros" (solo por esta vez)
function openOrganize() {
  orgSkipped = new Set();
  renderOrganize();
  $('#organizeDialog').showModal();
}
/* ---------- "Sugerir a Lukas" ----------
   Arma una lista "comercio → categoría" con las reglas que creaste, para enviarla a quien mantiene Lukas
   y que se agreguen a los comercios conocidos. Nunca incluye montos, fechas ni nombres de personas. */
function suggestable() {
  return state.rules
    .filter(r => !r.def && !isGenericKey(r.kw) && !looksLikePerson(r.kw) && !/\d{4,}/.test(r.kw) && !isRut(r.kw))
    .map(r => ({ kw: r.kw, cat: catById(r.cat), sent: !!r.sent }))
    .filter(r => r.cat && r.cat.name !== 'Sin categoría')
    .sort((a, b) => a.sent - b.sent || a.kw.localeCompare(b.kw));
}
function renderSuggest() {
  const list = suggestable();
  if (!list.length) {
    $('#sugList').innerHTML = `<div class="empty"><span class="big">🗂️</span>Todavía no organizas comercios.<br>Usa <b>Organizar gastos</b> y después vuelve aquí.</div>`;
    $('#sugCount').textContent = ''; $('#sugToggle').hidden = true; $('#sugSend').disabled = true;
    return;
  }
  $('#sugToggle').hidden = false;
  $('#sugList').innerHTML = list.map(r => `
    <label class="sug-item">
      <input type="checkbox" value="${esc(r.kw)}" ${r.sent ? '' : 'checked'}>
      <span class="grow"><b>${esc(r.kw)}</b><span>${esc(r.cat.emoji)} ${esc(r.cat.name)}</span></span>
      ${r.sent ? '<span class="sent">✓ enviada</span>' : ''}
    </label>`).join('');
  updateSuggestCount();
}
function updateSuggestCount() {
  const n = $$('#sugList input:checked').length;
  $('#sugCount').textContent = `${n} ${n === 1 ? 'comercio seleccionado' : 'comercios seleccionados'}`;
  $('#sugSend').disabled = !n;
}
function openSuggest() { renderSuggest(); $('#suggestDialog').showModal(); }
async function sendSuggest() {
  const chosen = new Set($$('#sugList input:checked').map(i => i.value));
  const rows = suggestable().filter(r => chosen.has(r.kw));
  if (!rows.length) return;
  const text = `💡 Sugerencias para Lukas (v${APP_VERSION})\n` +
    rows.map(r => `• ${r.kw} → ${r.cat.name}`).join('\n') +
    `\n\n(Solo comercios y categorías, sin montos ni datos personales.)`;
  let shared = false;
  try {
    if (navigator.share) { await navigator.share({ title: 'Sugerencias para Lukas', text }); shared = true; }
  } catch (err) { if (err?.name === 'AbortError') return; }   // se canceló el menú de compartir
  if (!shared) {
    try { await navigator.clipboard.writeText(text); toast('📋 Copiado: pégalo en WhatsApp o correo'); shared = true; }
    catch { prompt('Copia este texto y envíalo:', text); shared = true; }
  }
  if (shared) {
    for (const r of state.rules) if (chosen.has(r.kw) && !r.def) r.sent = true;
    save();
    $('#suggestDialog').close();
    if (navigator.share) toast('¡Gracias! Así Lukas aprende para todos 🙌');
  }
}

const isGenericKey = key => /^(pago|pagos|compra|compras|cargo|abono|transferencia|transferencia enviada|pago online|pago qr|pos|debito|credito|giro|otros?|\(sin descripcion\))$/.test(norm(key)) || key.length < 3;
function organizeCount() { return unsortedGroups().reduce((a, g) => a + g.n, 0); }
function organizeAssign(key, cat) {
  const c = catById(cat);
  let n;
  // Si el grupo tiene nombre de comercio, se recuerda como regla; si no (o es una palabra genérica
  // como "Pago"), solo se cambian esos gastos, para no clasificar mal lo que venga después
  const generic = isGenericKey(key);
  const byName = !generic && state.txns.some(t => t.type === 'gasto' && t.cat === otrosId() && cleanMerchant(t.desc) === key);
  if (byName) n = addRule(key, cat, true);
  else {
    n = 0;
    for (const t of state.txns) if (t.type === 'gasto' && t.cat === otrosId() && (cleanMerchant(t.desc) || norm(t.extra || '') || '(sin descripción)') === key) { t.cat = cat; n++; }
  }
  save();
  const el = document.querySelector(`.org-item[data-key="${CSS.escape(key)}"]`);
  if (el) el.classList.add('done');
  setTimeout(() => { renderOrganize(); render(); }, 250);
  toast(`${c.emoji} ${n} ${n === 1 ? 'gasto' : 'gastos'} → ${c.name}${byName ? ' · lo recordaré' : ''}`);
}

/* ---------- Cantidad (multiplicador) ---------- */
const MAX_QTY = 99;
const getQty = () => Math.min(MAX_QTY, Math.max(1, digits($('#txnQty').value) || 1));
function updateQty() {
  const qty = getQty();
  const unit = digits($('#txnAmount').value);
  $('#amountLabel').textContent = qty > 1 ? 'Precio por unidad' : 'Monto';
  $$('#qtyQuick button').forEach(b => b.classList.toggle('active', +b.dataset.q === qty));
  const box = $('#qtyTotal');
  box.hidden = qty <= 1;
  if (qty > 1) box.innerHTML = `<span>${qty} × ${unit ? money(unit) : '$0'}</span><span>Total <b>${money(unit * qty)}</b></span>`;
}
function setQty(q) {
  $('#txnQty').value = Math.min(MAX_QTY, Math.max(1, q));
  updateQty();
}

function saveTxn(e) {
  e.preventDefault();
  const unit = digits($('#txnAmount').value);
  const qty = getQty();
  const amount = unit * qty;
  const date = $('#txnDate').value;
  if (!unit) { toast('Ingresa un monto'); return; }
  if (!date) { toast('Elige una fecha'); return; }
  const desc = $('#txnDesc').value.trim();
  let t;
  if (editing) {
    t = state.txns.find(x => x.id === editing);
    Object.assign(t, { amount, date, desc, type: txnType, cat: txnCat });
  } else {
    t = { id: uid(), date, amount, type: txnType, cat: txnCat, desc, src: 'manual', created: Date.now() };
    state.txns.push(t);
  }
  if (qty > 1) { t.qty = qty; t.unit = unit; } else { delete t.qty; delete t.unit; }
  // Ahorro para una meta (solo gastos)
  const goalId = txnType === 'gasto' && state.goals.some(g => g.id === $('#txnGoal').value) ? $('#txnGoal').value : '';
  if (goalId) { t.goalId = goalId; $('#txnInternal').checked = false; } else delete t.goalId;
  {
    if (state.accounts.some(a => a.id === $('#txnAccount').value)) t.account = $('#txnAccount').value;
    if (!editing) state.lastManualAccount = t.account;
    const wasInternal = !!t.internal, nowInternal = $('#txnInternal').checked;
    if (wasInternal !== nowInternal) {
      // Si lo desmarcas, también se desmarca su pareja y no se vuelve a detectar
      const pair = t.pairId ? state.txns.filter(x => x.pairId === t.pairId) : [t];
      for (const x of pair) { x.internal = nowInternal; if (!nowInternal) { x.internalOff = true; delete x.pairId; } else delete x.internalOff; }
    }
  }
  let msg = editing ? 'Movimiento actualizado' : 'Movimiento guardado';
  if (!$('#intLearnWrap').hidden && $('#intLearn').checked) {
    const n = addInternalRule($('#intLearnKw').value);
    msg += n ? ` · 🔄 ${n} más marcados entre tus cuentas` : ' · 🔄 lo recordaré';
  }
  if (!$('#learnWrap').hidden && $('#txnLearn').checked) {
    const n = addRule($('#txnLearnKw').value, txnCat, true);
    msg += n ? ` · ${n} más recategorizados` : ' · regla guardada';
  }
  save();
  $('#txnDialog').close();
  if (monthOf(date) !== currentMonth) currentMonth = monthOf(date);
  render();
  if ($('#availDialog').open) renderAvailable();   // si se editó desde el detalle del disponible
  toast(msg);
}

/* ---------- Diálogo de categoría ---------- */
let editingCat = null;
let catType = 'gasto';
function openCat(id) {
  const c = id ? state.cats.find(x => x.id === id) : null;
  editingCat = c ? c.id : null;
  catType = c ? c.type : 'gasto';
  $('#catTitle').textContent = c ? 'Editar categoría' : 'Nueva categoría';
  $('#catEmoji').value = c ? c.emoji : '🏷️';
  $('#catName').value = c ? c.name : '';
  $('#catBudget').value = c && c.budget ? money(c.budget) : '';
  $('#catOptional').checked = c ? !!c.optional : false;
  $('#catColor').value = c ? c.color : '#5b8def';
  $('#catDelete').hidden = !c;
  $$('#catType button').forEach(b => b.classList.toggle('active', b.dataset.type === catType));
  $('#catDialog').showModal();
}
function saveCat(e) {
  e.preventDefault();
  const name = $('#catName').value.trim();
  if (!name) return;
  const data = {
    name, type: catType, emoji: $('#catEmoji').value.trim() || '🏷️', color: $('#catColor').value,
    budget: digits($('#catBudget').value), optional: $('#catOptional').checked,
  };
  if (editingCat) {
    const c = state.cats.find(x => x.id === editingCat);
    if (c.type !== data.type && state.txns.some(t => t.cat === c.id)) { toast('No se puede cambiar el tipo: tiene movimientos'); data.type = c.type; }
    Object.assign(c, data);
  } else {
    state.cats.push({ id: 'c_' + uid(), ...data });
  }
  save();
  $('#catDialog').close();
  render();
}
function deleteCat() {
  const c = state.cats.find(x => x.id === editingCat);
  if (!c) return;
  const others = catsOf(c.type).filter(x => x.id !== c.id);
  if (!others.length) { toast('Debe quedar al menos una categoría de este tipo'); return; }
  const n = state.txns.filter(t => t.cat === c.id).length;
  const fallback = others.find(x => x.id === (c.type === 'gasto' ? 'otros' : 'otros_ing')) || others[0];
  if (!confirm(`¿Eliminar "${c.name}"?${n ? ` Sus ${n} movimientos pasarán a "${fallback.name}".` : ''}`)) return;
  state.txns.forEach(t => { if (t.cat === c.id) t.cat = fallback.id; });
  state.rules = state.rules.filter(r => r.cat !== c.id);
  state.cats = state.cats.filter(x => x.id !== c.id);
  save();
  $('#catDialog').close();
  render();
}

/* ---------- Importar cartola ---------- */
let importRows = null;
let importHeader = 0;

function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('No se pudo cargar el lector de Excel (¿sin internet?)'));
    document.head.appendChild(s);
  });
}

function parseCSV(text) {
  const sample = text.split(/\r?\n/).slice(0, 15).join('\n');
  const delim = [';', '\t', ','].map(d => [d, sample.split(d).length]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = []; let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += ch;
    } else if (ch === '"') q = true;
    else if (ch === delim) { row.push(field); field = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

/* ---------- Lectura de PDF (pdf.js) ---------- */
const PDFJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
const PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
let importFormat = '';

async function openPdf(buf) {
  if (!window.pdfjsLib) {
    await loadScript(PDFJS_URL).catch(() => { throw new Error('No se pudo cargar el lector de PDF (¿sin internet?)'); });
    pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
  }
  let password;
  for (let tries = 0; tries < 4; tries++) {
    try {
      return await pdfjsLib.getDocument({ data: new Uint8Array(buf.slice(0)), password }).promise;
    } catch (err) {
      if (err?.name !== 'PasswordException') throw err;
      // La contraseña solo se usa para abrir el archivo aquí mismo; no se guarda.
      password = prompt(tries === 0
        ? 'Este PDF tiene contraseña. Escríbela para abrirlo (muchos bancos usan parte de tu RUT):'
        : 'Contraseña incorrecta. Intenta de nuevo:');
      if (password === null) throw new Error('se canceló la contraseña');
    }
  }
  throw new Error('contraseña incorrecta');
}

// Convierte las páginas del PDF en filas y columnas, usando la posición del texto
async function readPdfRows(buf) {
  const pdf = await openPdf(buf);
  importFormat = `PDF · ${pdf.numPages} ${pdf.numPages === 1 ? 'página' : 'páginas'}`;
  const lines = [];
  let textCount = 0;
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const items = tc.items.filter(i => i.str && i.str.trim())
      .map(i => ({ s: i.str.trim(), x: i.transform[4], y: i.transform[5], w: i.width || i.str.length * 4 }));
    textCount += items.length;
    items.sort((a, b) => b.y - a.y || a.x - b.x);
    let line = [], ly = null;
    for (const it of items) {
      if (ly === null || Math.abs(it.y - ly) <= 3) { line.push(it); if (ly === null) ly = it.y; }
      else { lines.push(line); line = [it]; ly = it.y; }
    }
    if (line.length) lines.push(line);
  }
  if (!textCount) throw new Error('el PDF no tiene texto (parece escaneado). Descarga la cartola en Excel o CSV desde tu banco');
  // Une trozos de texto muy cercanos en una misma celda
  const cells = lines.map(l => {
    l.sort((a, b) => a.x - b.x);
    const out = [];
    for (const it of l) {
      const last = out[out.length - 1];
      const gap = last ? it.x - (last.x + last.w) : Infinity;
      if (last && gap < 3.5) { last.s += (gap > 0.8 ? ' ' : '') + it.s; last.w = it.x + it.w - last.x; }
      else out.push({ ...it });
    }
    return out;
  });
  // Busca la fila de encabezado y reparte cada texto a la columna más cercana
  // El encabezado de la tabla (ver headerScore)
  let hi = -1, hiScore = 0;
  cells.forEach((l, i) => {
    const score = headerScore(l.map(c => c.s), cells.slice(i + 1, i + 16).map(x => x.map(c => c.s)));
    if (score > hiScore) { hiScore = score; hi = i; }
  });
  if (hi < 0) return cells.map(l => l.map(c => c.s));
  const header = cells[hi];
  const isNum = s => /^[-+$(]?\s*\$?\s*[\d.,]+\s*\)?-?$/.test(s);
  const rows = [header.map(c => c.s)];
  // Todas las líneas de todas las páginas (también las que van antes del encabezado elegido);
  // las que no tienen fecha (encabezados repetidos, saldos, nombres partidos) se descartan después
  for (const l of cells.filter((_, i) => i !== hi)) {
    const row = new Array(header.length).fill('');
    for (const c of l) {
      let bi = 0, bd = Infinity;
      header.forEach((h, i) => {
        // Distancia al encabezado alineando por la izquierda, por el centro o por la derecha (la que calce mejor)
        const d = Math.min(Math.abs(c.x - h.x), Math.abs((c.x + c.w) - (h.x + h.w)), Math.abs((c.x + c.w / 2) - (h.x + h.w / 2)))
          + (isNum(c.s) ? 0 : 0);
        if (d < bd) { bd = d; bi = i; }
      });
      row[bi] = row[bi] ? row[bi] + ' ' + c.s : c.s;
    }
    rows.push(row);
  }
  return rows;
}

async function readFileRows(file, buf) {
  buf = buf || await file.arrayBuffer();
  const head = new TextDecoder('latin1').decode(buf.slice(0, 5));
  if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf' || head === '%PDF-') return readPdfRows(buf);
  if (/\.(xlsx|xlsm|xls|ods)$/i.test(file.name) || head.startsWith('PK')) {
    importFormat = 'Excel';
    if (!window.XLSX) await loadScript(XLSX_URL);
    const wb = XLSX.read(buf, { type: 'array', cellDates: true });
    // Elegir la hoja con más filas
    let best = [];
    for (const name of wb.SheetNames) {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, raw: true, defval: '' });
      if (rows.length > best.length) best = rows;
    }
    return best;
  }
  importFormat = 'CSV / texto';
  let text = new TextDecoder('utf-8').decode(buf);
  if (text.includes('�')) text = new TextDecoder('windows-1252').decode(buf);
  return parseCSV(text.replace(/^﻿/, ''));
}

const HEADER_DATE_RE = /fecha|^date|^fec\b|^f\. ?(oper|mov|trans)/;
const MONTHS_EN = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const monthIndex = name => { const k = norm(name).slice(0, 3); const i = MONTHS_SHORT.indexOf(k); return i >= 0 ? i : MONTHS_EN.indexOf(k); };
// Para fechas sin año (comunes en cartolas de tarjeta): este año, o el anterior si quedaría en el futuro
function withYear(mo, d) {
  const now = new Date();
  let y = now.getFullYear();
  if (new Date(y, mo - 1, d) > new Date(now.getTime() + 2 * 86400000)) y--;
  return `${y}-${pad(mo)}-${pad(d)}`;
}

function parseDate(v) {
  if (v instanceof Date && !isNaN(v)) return iso(new Date(v.getTime() + 6 * 3600e3));
  // Un número suelto nunca es una fecha: las fechas de Excel ya llegan como fecha (cellDates),
  // y montos como 28.300 o 45.670 se confundían con fechas de Excel.
  if (typeof v === 'number') return null;
  const s = String(v ?? '').trim();
  // "15 de noviembre de 2026", "3 de dic. del 2026"
  const mw = s.match(/^(\d{1,2})\s+de\s+([a-záéíóú]{3,})\.?\s+(?:de\s+|del\s+)?(\d{4})/i);
  if (mw) { const mi = monthIndex(mw[2]); if (mi >= 0) return `${mw[3]}-${pad(mi + 1)}-${pad(+mw[1])}`; }
  let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if (m) {
    let [, d, mo, y] = m.map(Number);
    if (y < 100) y += 2000;
    if (mo > 12 && d <= 12) [d, mo] = [mo, d];
    if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) return `${y}-${pad(mo)}-${pad(d)}`;
  }
  m = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (m) return `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
  m = s.match(/^(\d{1,2})[\s\-\/.]([a-zA-Zé]{3,})\.?[\s\-\/.](\d{2,4})/);
  if (m) {
    const mi = monthIndex(m[2]);
    if (mi >= 0) { let y = +m[3]; if (y < 100) y += 2000; return `${y}-${pad(mi + 1)}-${pad(+m[1])}`; }
  }
  // Sin año: "15/11", "15-11", "15 nov"
  m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})(?![\/\-.\d])/);
  if (m && +m[2] >= 1 && +m[2] <= 12 && +m[1] >= 1 && +m[1] <= 31) return withYear(+m[2], +m[1]);
  m = s.match(/^(\d{1,2})[\s\-\/.]([a-zA-Zé]{3,})\.?(?!\s*\d)/);
  if (m) { const mi = monthIndex(m[2]); if (mi >= 0 && +m[1] >= 1 && +m[1] <= 31) return withYear(mi + 1, +m[1]); }
  return null;
}

// RUT chileno: 12.345.678-9, 12345678-K, 9.876.543-2 (con o sin puntos, con guion y dígito verificador)
function isRut(s) {
  return /(^|[^\d.,])\d{1,2}\.?\d{3}\.?\d{3}\s*-\s*[\dkK]($|[^\d])/.test(String(s ?? ''));
}

function parseAmount(v) {
  if (typeof v === 'number') return v;
  let s = String(v ?? '').trim();
  if (!s) return NaN;
  if (/\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/.test(s)) return NaN;           // es una fecha, no un monto
  if (isRut(s)) return NaN;                                                // es un RUT, no un monto
  // Sufijos de signo que usan algunos bancos: "12.345 CR" (abono) / "12.345 DB" (cargo)
  let sufNeg = false;
  const suf = s.match(/\s*\b(cr|db|dr)\.?$/i);
  if (suf) { sufNeg = /db|dr/i.test(suf[1]); s = s.slice(0, -suf[0].length); }
  // Si tiene letras (aparte de la moneda), no es un monto: "RUT 12.345", "Cuota 3/12", "N° 4521"
  if (/[a-zñ]/i.test(s.replace(/\b(clp|usd|us|pesos?|dolares?)\b/gi, ''))) return NaN;
  const neg = sufNeg || /^\(.*\)$/.test(s) || /^-|-$|^\$\s*-|^-\s*\$/.test(s);
  s = s.replace(/[^\d.,]/g, '');
  if (!/\d/.test(s)) return NaN;
  // El separador decimal es el último punto o coma seguido de 1 o 2 dígitos al final:
  // 12.345 → 12345 · 12.345,50 → 12345.5 · 12,345.50 → 12345.5 · 12,5 → 12.5
  const dm = s.match(/[.,](\d{1,2})$/);
  s = dm ? s.slice(0, -dm[0].length).replace(/[.,]/g, '') + '.' + dm[1] : s.replace(/[.,]/g, '');
  const n = parseFloat(s);
  return isNaN(n) ? NaN : (neg ? -n : n);
}

// ¿Qué tan probable es que esta fila sea el encabezado de la tabla de movimientos? (0 = no lo es)
// - debe decir "fecha" y tener al menos 3 celdas
// - no puede tener datos: ni fechas, ni RUT, ni números largos ("RUT: 12.345.678-9  Fecha emisión: 01/12/2026")
// - suma puntos por cada fila con fecha debajo y por palabras típicas de tabla
//   (así no gana un recuadro como "Desde / Hasta / Fecha de generación")
const HEADER_WORDS_RE = /descrip|detalle|glosa|concepto|comercio|cargo|abono|monto|importe|saldo|valor|movimiento|transacci|amount|description/;
function headerScore(row, below) {
  const cells = row.map(c => String(c ?? '').trim()).filter(Boolean);
  if (cells.length < 3) return 0;
  if (!cells.some(c => HEADER_DATE_RE.test(norm(c)))) return 0;
  if (cells.some(c => parseDate(c) || isRut(c) || /\d{4,}/.test(c.replace(/[.\s]/g, '')))) return 0;
  const dates = below.filter(r => r.some(c => parseDate(c))).length;
  if (!dates) return 0;
  return dates + 3 * cells.filter(c => HEADER_WORDS_RE.test(norm(c))).length;
}

function detectHeader(rows) {
  let best = -1, bestScore = 0;
  for (let i = 0; i < Math.min(rows.length, 80); i++) {
    const score = headerScore(rows[i], rows.slice(i + 1, i + 16));
    if (score > bestScore) { bestScore = score; best = i; }
  }
  if (best >= 0) return best;
  // Sin encabezado: primera fila con una fecha válida
  for (let i = 0; i < Math.min(rows.length, 60); i++) if (rows[i].some(c => parseDate(c))) return i - 1;
  return 0;
}

// Adivina qué columna es cada cosa, mirando el nombre del encabezado y también su contenido
function guessColumns(header, sample) {
  const h = header.map(norm);
  const n = h.length;
  const nonEmpty = i => sample.map(r => r[i]).filter(v => String(v ?? '').trim() !== '');
  const ratio = (i, fn) => { const v = nonEmpty(i); return v.length ? v.filter(fn).length / v.length : 0; };
  // ¿Columna de números? (los RUT sueltos no cuentan ni a favor ni en contra)
  const numeric = i => {
    const v = nonEmpty(i).filter(x => !isRut(x));
    return v.length > 0 && v.filter(x => !isNaN(parseAmount(x)) && !parseDate(x)).length / v.length >= 0.6;
  };
  // Columnas que nunca son el monto del movimiento (ni la fecha ni la descripción)
  const excluded = i => /saldo|cuota|n[°º]|^nro|numero|documento|folio|codigo|sucursal|tasa|interes|^id$|\brut\b|\brun\b|r\.u\.t|cuenta|^cta\b/.test(h[i])
    // o columnas llenas de RUTs (salvo que el encabezado diga que son montos)
    || (ratio(i, v => isRut(v)) >= 0.6 && !/cargo|abono|monto|debito|credito|importe|valor|amount/.test(h[i]));
  const used = new Set();
  const pick = (res, ok = () => true) => {
    for (const re of res) {
      const i = h.findIndex((c, j) => re.test(c) && !used.has(j) && !excluded(j) && ok(j));
      if (i >= 0) { used.add(i); return i; }
    }
    return -1;
  };

  let date = pick([/fecha (de )?(operacion|transaccion|compra|movimiento)/, HEADER_DATE_RE, /date/]);
  if (date < 0) {   // la columna donde más valores son fechas
    let best = -1, bestR = 0;
    for (let i = 0; i < n; i++) { const r = ratio(i, v => parseDate(v)); if (r > bestR) { bestR = r; best = i; } }
    if (bestR >= 0.5) { date = best; used.add(best); }
  }
  let desc = pick([/descrip/, /detalle|glosa|concepto/, /comercio|establecimiento|nombre/, /movimiento|operacion|transaccion/, /description|detail|concept|merchant|payee/], j => !numeric(j));
  let cargo = -1, abono = -1, monto = -1, tipo = -1;
  // "Cargo/Abono", "C/A", "D/C": si tiene números es un monto con signo; si tiene letras, es el tipo
  const ca = pick([/cargo\s*\/\s*abono|debito\s*\/\s*credito|^c\s*\/\s*a$|^d\s*\/\s*c$/]);
  if (ca >= 0) { if (numeric(ca)) monto = ca; else tipo = ca; }
  if (monto < 0) {
    cargo = pick([/cargo|debito|giro|egreso|retiro|compra|debit|withdraw/], numeric);
    abono = pick([/abono|credito|deposito|ingreso|pago|credit/], numeric);
  }
  if (cargo < 0 && abono < 0 && monto < 0) monto = pick([/monto|importe|valor|total|amount/], numeric);
  if (cargo < 0 && abono < 0 && monto < 0) {   // sin nombres útiles: primera columna numérica
    for (let i = 0; i < n; i++) if (!used.has(i) && !excluded(i) && numeric(i)) { monto = i; used.add(i); break; }
  }
  if (tipo < 0) tipo = pick([/^tipo|naturaleza|signo|^type$/], j => !numeric(j));
  if (desc < 0) {   // la columna de texto más larga
    let best = -1, bestL = 0;
    for (let i = 0; i < n; i++) {
      if (used.has(i) || numeric(i)) continue;
      const v = nonEmpty(i); const avg = v.reduce((a, x) => a + String(x).length, 0) / (v.length || 1);
      if (avg > bestL) { bestL = avg; best = i; }
    }
    desc = best;
  }
  // Tarjetas de crédito: casi todo viene en positivo y los positivos son compras
  let invert = false;
  if (monto >= 0 && tipo < 0) {
    let pos = 0, neg = 0;
    for (const r of sample) { const v = parseAmount(r[monto]); if (v > 0) pos++; else if (v < 0) neg++; }
    invert = pos > neg;
  }
  return { date, desc, cargo, abono, monto, tipo, invert };
}

function colOptions(header, selected) {
  return `<option value="-1">— ninguna —</option>` + header.map((h, i) =>
    `<option value="${i}" ${i === selected ? 'selected' : ''}>${esc(String(h || `Columna ${i + 1}`)).slice(0, 40)}</option>`).join('');
}

/* ---------- Varias cartolas a la vez + aviso de cartolas repetidas ---------- */
let importQueue = [];      // archivos que faltan por revisar
let importTotal = 0;       // cuántos se eligieron en esta tanda
let importDone = null;     // resumen de la tanda
let currentImport = null;  // datos del archivo que se está revisando

async function fileHash(buf) {
  try {
    const d = await crypto.subtle.digest('SHA-256', buf);
    return [...new Uint8Array(d)].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch { return null; }
}

function startImports(files) {
  if (!files.length) return;
  importQueue = [...files];
  importTotal = files.length;
  importDone = { files: 0, added: 0, dup: 0, skipped: 0, lastDate: null };
  nextImport();
}

async function nextImport() {
  if (!importTotal) return;
  const file = importQueue.shift();
  if (!file) { finishImports(); return; }
  const shown = await startImport(file);
  if (!shown) nextImport();   // no se pudo leer o se omitió: sigue con la siguiente
}

function finishImports() {
  const d = importDone;
  importTotal = 0;
  if (!d || (!d.files && !d.skipped)) return;
  if (d.lastDate) currentMonth = monthOf(d.lastDate);
  const parts = [`${d.added} movimientos nuevos`];
  if (d.dup) parts.push(`${d.dup} ${d.dup === 1 ? 'repetido omitido' : 'repetidos omitidos'}`);
  if (d.skipped) parts.push(`${d.skipped} ${d.skipped === 1 ? 'cartola omitida' : 'cartolas omitidas'}`);
  // Movimientos entre tus cuentas (ej. de CuentaRUT a Mercado Pago): se marcan para no contarlos doble
  const internal = d.added ? applyInternalRules() + detectInternal() : 0;
  if (internal) { save(); parts.push(`${internal} entre tus cuentas (no cuentan)`); }
  if (d.added) reconcileSalary();   // el sueldo real de la cartola reemplaza al anotado solo
  toast((d.files > 1 ? `${d.files} cartolas: ` : '') + parts.join(' · '));
  if (d.added) showView('movs'); else render();
}

async function startImport(file) {   // devuelve true si mostró la ventana de importar
  try {
    const buf = await file.arrayBuffer();
    const hash = await fileHash(buf);
    const prev = (state.imports || []).find(i => hash ? i.hash === hash : (i.name === file.name && i.size === file.size));
    if (prev && !confirm(`⚠️ Ya importaste esta cartola ("${file.name}") el ${fmtDate(iso(new Date(prev.at)))}, con ${prev.count} movimientos.\n\n¿Quieres revisarla de nuevo? Los movimientos que ya tienes se omitirán igual.`)) {
      importDone.skipped++;
      return false;
    }
    const rows = (await readFileRows(file, buf)).filter(r => Array.isArray(r) && r.some(c => String(c).trim() !== ''));
    if (!rows.length) { toast(`"${file.name}" está vacío`); return false; }
    importRows = rows;
    importHeader = detectHeader(rows);
    skipBig = true;
    currentImport = { name: file.name, size: file.size, hash, format: importFormat, prev: !!prev };
    const header = importHeader >= 0 ? rows[importHeader] : rows[0].map((_, i) => `Columna ${i + 1}`);
    const g = guessColumns(header, rows.slice(importHeader + 1, importHeader + 41));
    $('#mapDate').innerHTML = colOptions(header, g.date);
    $('#mapDesc').innerHTML = colOptions(header, g.desc);
    $('#mapCargo').innerHTML = colOptions(header, g.cargo);
    $('#mapAbono').innerHTML = colOptions(header, g.abono);
    $('#mapMonto').innerHTML = colOptions(header, g.monto);
    $('#mapTipo').innerHTML = colOptions(header, g.tipo);
    $('#importInvert').checked = g.invert;
    // Cuenta: si la cartola nombra una de tus cuentas (ej. "Mercado Pago"), esa; si no, la última usada
    const topText = norm(rows.slice(0, 20).flat().join(' '));
    const guessAcc = state.accounts.find(a => a.name.length > 2 && topText.includes(norm(a.name)))?.id
      || (state.accounts.some(a => a.id === state.lastImportAccount) ? state.lastImportAccount : state.accounts[0].id);
    $('#importAccount').innerHTML = accountOptions(guessAcc, true);
    const pos = importTotal - importQueue.length;
    $('#importTitle').textContent = importTotal > 1 ? `Cartola ${pos} de ${importTotal}` : 'Importar cartola';
    $('#importCancel').textContent = importTotal > 1 && importQueue.length ? 'Omitir' : 'Cancelar';
    $('#importInfo').innerHTML = `<b>${esc(file.name)}</b> · ${esc(importFormat)}<br>Revisa que las columnas estén bien. Usa "Cargos/Abonos" si vienen separadas, o "Monto" si vienen en una sola.`;
    updateImportPreview();
    $('#importDialog').showModal();
    importStepActive = true;
    return true;
  } catch (err) {
    console.error(err);
    toast(`No pude leer "${file.name}": ${err.message}`);
    return false;
  }
}

// Interpreta columnas de tipo: "Cargo/Abono", "C/A", "D/C", "Débito/Crédito", "+/-"
function typeFromTipo(val, headerName) {
  const t = norm(val);
  if (!t) return null;
  if (/^(cargo|debito|deb|egreso|giro|compra|retiro|-)/.test(t)) return 'gasto';
  if (/^(abono|credito|cred|ingreso|deposito|pago|\+)/.test(t)) return 'ingreso';
  const isCA = /c\s*\/\s*a|cargo/.test(norm(headerName));   // en "C/A" la C es Cargo; en "D/C" la C es Crédito
  if (t === 'c') return isCA ? 'gasto' : 'ingreso';
  if (t === 'a') return 'ingreso';
  if (t === 'd') return 'gasto';
  return null;
}

const BIG_AMOUNT = 10000000;   // sobre esto, un monto se considera sospechoso
let skipBig = true;            // por defecto no se importan montos sospechosos
let bigSkipped = [];           // montos grandes encontrados en la última revisión

function buildImport() {
  bigSkipped = [];
  const col = id => +$(id).value;
  const m = { date: col('#mapDate'), desc: col('#mapDesc'), cargo: col('#mapCargo'), abono: col('#mapAbono'), monto: col('#mapMonto'), tipo: col('#mapTipo') };
  const invert = $('#importInvert').checked;
  const tipoHeader = m.tipo >= 0 && importHeader >= 0 ? importRows[importHeader][m.tipo] : '';
  const withIncome = $('#importIncome').checked;
  const out = [];
  const seen = {};
  if (m.date < 0 || (m.cargo < 0 && m.abono < 0 && m.monto < 0)) return { items: out, m };
  // Revisa todas las filas, no solo las de después del encabezado: en los PDF el encabezado
  // se repite en cada página y las filas sin fecha válida (títulos, saldos) se saltan solas
  for (const r of importRows.filter((_, i) => i !== importHeader)) {
    const date = parseDate(r[m.date]);
    if (!date) continue;
    let desc = m.desc >= 0 ? String(r[m.desc] ?? '').replace(/\s+/g, ' ').trim() : '';
    // Sin descripción: usa otra columna de texto de la fila (ej. "Transferencia recibida" en Mercado Pago)
    if (!desc) {
      const skip = new Set([m.date, m.cargo, m.abono, m.monto, m.tipo]);
      desc = r.map(c => String(c ?? '').trim()).find((c, i) => !skip.has(i) && c.length > 2 && /[a-záéíóúñ]/i.test(c)
        && !/^(clp|usd)$/i.test(c) && isNaN(parseAmount(c)) && !parseDate(c)) || '';
    }
    // Resto del texto de la fila (ej. "Pago", "Transferencia enviada"): ayuda a clasificar
    const extra = r.map(c => String(c ?? '').trim())
      .filter((c, i) => i !== m.desc && c && /[a-záéíóúñ]/i.test(c) && isNaN(parseAmount(c)) && !parseDate(c) && !/^(clp|usd|cargo|abono|c|a|d)$/i.test(c))
      .join(' ').slice(0, 80);
    // Filas que no son movimientos: saldos, totales y datos del titular (RUT, cuenta)
    const rowText = norm(r.join(' '));
    if (/saldo (anterior|inicial|final|al |disponible|contable)|^(saldo|total|sub ?total|resumen)\b/.test(norm(desc))
      || /saldo (anterior|inicial|final)|total (de )?(cargos|abonos|movimientos|compras|pagos)/.test(rowText)
      || (/\brut\b|r\.u\.t|titular|n[°º]? ?(de )?cuenta/.test(rowText) && !desc)) continue;
    const push = (type, amount) => {
      amount = Math.round(Math.abs(amount));
      if (!amount || (type === 'ingreso' && !withIncome)) return;
      if (amount >= BIG_AMOUNT) { bigSkipped.push({ date, desc, amount }); if (skipBig) return; }
      const base = `${date}|${type}|${amount}|${norm(desc)}`;
      seen[base] = (seen[base] || 0) + 1;
      out.push({ date, type, amount, desc, extra, cat: categorize(desc, type, extra), key: `${base}|${seen[base]}` });
    };
    if (m.cargo >= 0) { const v = parseAmount(r[m.cargo]); if (v) push('gasto', v); }
    if (m.abono >= 0) { const v = parseAmount(r[m.abono]); if (v) push('ingreso', v); }
    if (m.cargo < 0 && m.abono < 0 && m.monto >= 0) {
      const v = parseAmount(r[m.monto]);
      if (v) {
        // Primero la columna de tipo; si no hay, el signo (invertido para tarjetas de crédito)
        const type = (m.tipo >= 0 && typeFromTipo(r[m.tipo], tipoHeader)) || ((v < 0) !== invert ? 'gasto' : 'ingreso');
        push(type, v);
      }
    }
  }
  return { items: out, m };
}

function updateImportPreview() {
  const { items, m } = buildImport();
  $('#invertWrap').hidden = !(m.monto >= 0 && m.cargo < 0 && m.abono < 0 && m.tipo < 0);
  const keys = new Set(state.txns.map(t => t.key).filter(Boolean));
  const fresh = items.filter(i => !keys.has(i.key));
  $('#importGo').textContent = fresh.length ? `Importar ${fresh.length}` : 'Nada nuevo';
  $('#importGo').disabled = !fresh.length;
  const dup = items.length - fresh.length;
  const warn = !items.length ? ''
    : dup === items.length ? `<div class="dup-warn">⚠️ <b>Todos los movimientos de esta cartola ya están en Lukas.</b> Parece que ya la importaste antes.</div>`
    : dup ? `<div class="dup-warn">⚠️ <b>${dup} de ${items.length} movimientos ya estaban en Lukas</b> (de esta cartola o de otra). Se omitirán; solo se importarán los ${fresh.length} nuevos.</div>`
    : '';
  // Montos sospechosamente grandes (por ejemplo, un número de cuenta o documento leído como monto)
  const big = bigSkipped.length ? bigSkipped : [];
  const bigWarn = big.length ? `<div class="dup-warn">⚠️ <b>${big.length} ${big.length === 1 ? 'monto parece' : 'montos parecen'} demasiado ${big.length === 1 ? 'grande' : 'grandes'}</b>
      (${big.slice(0, 2).map(i => `${esc(i.desc.slice(0, 18) || i.date)}: ${money(i.amount)}`).join(' · ')}).
      Puede ser un RUT o número de cuenta leído por error.
      <label class="check" style="margin:8px 0 0"><input type="checkbox" id="skipBig" ${skipBig ? 'checked' : ''}><span>No importar montos sobre ${money(BIG_AMOUNT)}</span></label></div>` : '';
  $('#importPreview').innerHTML = items.length || big.length ? `${warn}${bigWarn}
    <div class="muted small">${items.length} movimientos detectados</div>
    <table><tr><th>Fecha</th><th>Descripción</th><th>Categoría</th><th>Monto</th></tr>
    ${items.slice(0, 8).map(i => `<tr><td>${i.date}</td><td>${esc(i.desc.slice(0, 28))}</td><td>${esc(catById(i.cat).emoji)} ${esc(catById(i.cat).name)}</td>
      <td class="${i.type === 'ingreso' ? 'down' : ''}">${i.type === 'ingreso' ? '+' : '−'}${money(i.amount)}</td></tr>`).join('')}
    </table>${items.length > 8 ? `<div class="muted small">… y ${items.length - 8} más</div>` : ''}`
    : '<div class="empty">No se detectaron movimientos con estas columnas. Ajusta la asignación arriba.</div>';
}

function doImport(e) {
  e.preventDefault();
  const { items } = buildImport();
  const keys = new Set(state.txns.map(t => t.key).filter(Boolean));
  const fresh = items.filter(i => !keys.has(i.key));
  const importId = 'imp_' + uid();
  const now = Date.now();
  const account = state.accounts.some(a => a.id === $('#importAccount').value) ? $('#importAccount').value : state.accounts[0].id;
  state.lastImportAccount = account;
  fresh.forEach((i, n) => state.txns.push({ id: uid() + n, ...i, account, src: 'import', importId, created: now }));
  // Historial: recuerda esta cartola para avisar si se vuelve a subir
  if (fresh.length || !currentImport.prev) {
    const dates = items.map(i => i.date).sort();
    state.imports = state.imports || [];
    state.imports.push({
      id: importId, name: currentImport.name, size: currentImport.size, hash: currentImport.hash, format: currentImport.format,
      at: new Date().toISOString(), count: fresh.length, from: dates[0] || null, to: dates[dates.length - 1] || null, account,
    });
  }
  importDone.files++;
  importDone.added += fresh.length;
  importDone.dup += items.length - fresh.length;
  if (fresh.length) {
    const latest = fresh.reduce((a, b) => a.date > b.date ? a : b).date;
    if (!importDone.lastDate || latest > importDone.lastDate) importDone.lastDate = latest;
  }
  save();
  importRows = null;            // importada (no cuenta como omitida)
  $('#importDialog').close();
  endImportStep();              // sigue con la próxima cartola
}

let importStepActive = false;   // hay una cartola abierta en la ventana de importar
function endImportStep() {
  if (!importStepActive) return;
  importStepActive = false;
  if (importRows && importDone) importDone.skipped++;   // se cerró sin importar
  importRows = null;
  if ($('#importDialog').open) $('#importDialog').close();
  setTimeout(nextImport, 150);
}

/* ---------- Ventana de confirmación (para acciones que no se pueden deshacer) ----------
   El botón que confirma está en otra ventana y en otro lugar de la pantalla: hay que tocar dos veces. */
let confirmAction = null;
function askConfirm({ title, text, ok = 'Sí, borrar', onOk }) {
  $('#cfTitle').textContent = title;
  $('#cfText').innerHTML = text;
  $('#cfOk').textContent = ok;
  confirmAction = onOk;
  $('#confirmDialog').showModal();
}

// Borrar una importación (y sus movimientos), aunque ya no aparezcan sus movimientos
function deleteImport(id) {
  const imps = state.imports || [];
  if (id === '__orphans') {
    const known = new Set(imps.map(i => i.id));
    const isOrphan = t => t.src === 'import' && !known.has(t.importId);
    const n = state.txns.filter(isOrphan).length;
    askConfirm({
      title: '¿Borrar importaciones antiguas?',
      text: `Se borrarán <b>${n} movimientos importados</b> antes de que existiera el historial de cartolas.<br><br>Los gastos que anotaste a mano <b>no</b> se tocan. Esto no se puede deshacer.`,
      onOk: () => { state.txns = state.txns.filter(t => !isOrphan(t)); save(); render(); toast(`🗑 ${n} movimientos borrados`); },
    });
    return;
  }
  const rec = imps.find(i => i.id === id);
  if (!rec) return;
  const n = state.txns.filter(t => t.importId === id).length;
  askConfirm({
    title: '¿Borrar esta importación?',
    text: `<b>${esc(rec.name)}</b><br>${n ? `Se borrarán sus <b>${n} movimientos</b> y su registro del historial.` : 'Sus movimientos ya no están; se borrará solo su registro del historial.'}<br><br>Esto no se puede deshacer.`,
    onOk: () => {
      state.txns = state.txns.filter(t => t.importId !== id);
      state.imports = imps.filter(i => i.id !== id);
      save(); render();
      toast(n ? `🗑 Importación borrada · ${n} movimientos` : '🗑 Registro borrado');
    },
  });
}

/* ---------- Respaldo ---------- */
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
async function download(name, content, type) {
  // En iPhone/iPad (sobre todo con la app instalada) las descargas fallan a menudo:
  // se usa el menú de compartir → "Guardar en Archivos", AirDrop, WhatsApp, correo…
  if (isIOS() && navigator.canShare) {
    try {
      const file = new File([content], name, { type });
      if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
    } catch (e) { if (e?.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Versión, novedades y actualizaciones ---------- */
const SEEN_KEY = 'lukas:seenVersion';
function cmpVer(a, b) {
  const pa = String(a).split('.').map(Number), pb = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) { const d = (pa[i] || 0) - (pb[i] || 0); if (d) return Math.sign(d); }
  return 0;
}
const fmtDate = s => { const [y, m, d] = s.split('-'); return `${+d} ${MONTHS_SHORT[+m - 1]} ${y}`; };
const releaseHtml = (r, current) => `
  <div class="release ${current ? 'current' : ''}">
    <div class="rhead"><span class="rver">Versión ${esc(r.v)}</span><span class="rdate">${fmtDate(r.date)}</span>${current ? '<span class="tag">Actual</span>' : ''}</div>
    <ul>${r.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
  </div>`;

function renderAbout() {
  $('#appVersion').textContent = APP_VERSION;
  $('#changelog').innerHTML = CHANGELOG.map(r => releaseHtml(r, r.v === APP_VERSION)).join('');
}

function setUpdateStatus(kind, html) {
  const el = $('#updateStatus');
  el.className = 'update-status ' + kind;
  el.innerHTML = html;
  el.hidden = false;
}

let latestVersion = null;
async function checkForUpdate(manual) {
  if (manual) setUpdateStatus('ok', 'Buscando…');
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    const { version, notes } = await r.json();
    if (version && cmpVer(version, APP_VERSION) > 0) {
      latestVersion = version;
      $('#bannerVersion').textContent = version;
      $('#updateBanner').hidden = false;
      setUpdateStatus('new', `<span>Nueva versión ${esc(version)} disponible</span><button class="btn small primary" data-apply-update>Actualizar</button>`);
      // Tarjeta arriba de todo en Ajustes, con lo que trae la versión nueva
      $('#ucVersion').textContent = version;
      $('#ucCurrent').textContent = APP_VERSION;
      const list = Array.isArray(notes) ? notes.filter(n => typeof n === 'string').slice(0, 8) : [];
      $('#ucNotes').innerHTML = list.map(n => `<li>${esc(n)}</li>`).join('');
      $('#ucNotes').hidden = !list.length;
      $('#updateCard').hidden = false;
    } else if (manual) {
      setUpdateStatus('ok', `✓ Tienes la última versión (${APP_VERSION})`);
    }
  } catch {
    if (manual) setUpdateStatus('err', 'No se pudo revisar. ¿Tienes internet?');
  }
}

/* ---------- Actualizaciones automáticas (sí / no) ----------
   La opción se guarda también en el almacenamiento del modo sin conexión ("lukasconfig"),
   porque es el service worker quien decide si cargar archivos nuevos o quedarse con los instalados. */
const AUTO_UPDATE_KEY = 'lukas:autoUpdate';
const SW_CONFIG = 'lukasconfig';
function isAutoUpdate() { try { return localStorage.getItem(AUTO_UPDATE_KEY) !== '0'; } catch { return true; } }
async function writeSwConfig(patch) {
  try {
    const c = await caches.open(SW_CONFIG);
    const old = await c.match('config').then(r => r ? r.json() : {}).catch(() => ({}));
    await c.put('config', new Response(JSON.stringify({ ...old, ...patch }), { headers: { 'Content-Type': 'application/json' } }));
  } catch {}
}
function renderAutoUpdate() {
  const on = isAutoUpdate();
  $('#autoUpdate').checked = on;
  $('#autoUpdateHint').textContent = on
    ? 'Lukas se actualiza sola cuando hay una versión nueva.'
    : `Lukas se queda en la versión ${APP_VERSION}. Para actualizar, toca "Buscar actualizaciones".`;
}
async function setAutoUpdate(on) {
  try { localStorage.setItem(AUTO_UPDATE_KEY, on ? '1' : '0'); } catch {}
  await writeSwConfig({ autoUpdate: on });
  renderAutoUpdate();
  if (on) { toast('Actualizaciones automáticas activadas'); checkForUpdate(false); }
  else {
    toast(`Lukas se quedará en la versión ${APP_VERSION}`);
    $('#updateBanner').hidden = true;   // sin avisos automáticos
    $('#updateCard').hidden = true;
  }
}

async function applyUpdate() {
  toast('Actualizando…');
  // Permite que se instale la versión nueva aunque las automáticas estén apagadas (solo esta vez)
  await writeSwConfig({ allowUpdate: true });
  try {
    // 1) Vuelve a descargar cada archivo saltándose el caché del navegador
    //    (GitHub Pages deja que el teléfono guarde copias hasta 10 minutos)
    const files = ['./', 'index.html', 'app.js', 'styles.css', 'sw.js', 'manifest.webmanifest', 'version.json'];
    await Promise.all(files.map(f => fetch(f, { cache: 'reload' }).catch(() => {})));
    // 2) Instala el modo sin conexión nuevo y espera a que quede activo (máximo 4 segundos)
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) {
      await reg.update().catch(() => {});
      const sw = reg.installing || reg.waiting;
      if (sw) await new Promise(res => {
        const t = setTimeout(res, 4000);
        sw.addEventListener('statechange', () => { if (sw.state === 'activated' || sw.state === 'redundant') { clearTimeout(t); res(); } });
      });
    }
  } catch {}
  await writeSwConfig({ allowUpdate: false });   // el permiso era solo para esta vez
  // 3) Recarga pidiendo la versión nueva (tus datos no se tocan)
  const u = new URL(location.href);
  u.searchParams.set('v', latestVersion || Date.now());
  location.replace(u.href);
}

function showNewsIfUpdated() {
  let seen = null;
  try { seen = localStorage.getItem(SEEN_KEY); localStorage.setItem(SEEN_KEY, APP_VERSION); } catch { return; }
  // Primera vez que se abre la app (o antes de existir este aviso): no mostrar nada si no hay datos
  if (!seen && !state.txns.length) return;
  if (seen && cmpVer(APP_VERSION, seen) <= 0) return;
  const news = CHANGELOG.filter(r => !seen || cmpVer(r.v, seen) > 0);
  if (!news.length) return;
  $('#newsBody').innerHTML = news.map(r => releaseHtml(r, false)).join('');
  $('#newsDialog').showModal();
}

/* ---------- Selector de año, mes y día ---------- */
let dayFilter = null;          // 'AAAA-MM-DD' cuando se eligió un día (solo en Movimientos)
let pickerMode = 'months';     // 'months' | 'days'
let pickerYear = null;
let pickerMonth = null;
const shortMoney = v => v >= 1e6 ? '$' + (v / 1e6).toFixed(1).replace('.', ',') + 'M' : v >= 1000 ? '$' + Math.round(v / 1000) + 'k' : v ? money(v) : '';
function shiftDay(s, n) { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); }
function headerLabel() {
  if (dayFilter) { const [y, m, d] = dayFilter.split('-'); return `${+d} ${MONTHS_SHORT[+m - 1]} ${y}`; }
  const [y, m] = currentMonth.split('-');
  return `${MONTHS_SHORT[+m - 1]} ${y}`;
}

function renderMonthPicker() {
  const grid = $('#monthGrid');
  const today = todayISO();
  $('#ypYear').classList.toggle('back', pickerMode === 'days');
  if (pickerMode === 'months') {
    $('#ypYear').textContent = pickerYear;
    $('#ypClose').textContent = 'Cerrar';
    grid.className = 'month-grid';
    grid.innerHTML = MONTHS_SHORT.map((m, i) => {
      const mk = `${pickerYear}-${pad(i + 1)}`;
      return `<button type="button" data-month="${mk}" class="${mk === currentMonth ? 'active' : ''} ${mk === monthOf(today) ? 'today' : ''}">
        ${m}<small>${shortMoney(totals(mk).spent)}</small></button>`;
    }).join('');
  } else {
    const [y, m] = pickerMonth.split('-').map(Number);
    $('#ypYear').textContent = `${MONTHS[m - 1]} ${y}`;
    $('#ypClose').textContent = 'Ver todo el mes';
    grid.className = 'month-grid days';
    const perDay = {};
    for (const t of txnsOfMonth(pickerMonth)) if (t.type === 'gasto') perDay[t.date] = (perDay[t.date] || 0) + t.amount;
    const offset = (new Date(y, m - 1, 1).getDay() + 6) % 7;   // semana empieza el lunes
    let html = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span class="wd">${d}</span>`).join('');
    html += '<span></span>'.repeat(offset);
    for (let d = 1; d <= daysInMonth(pickerMonth); d++) {
      const ds = `${pickerMonth}-${pad(d)}`;
      html += `<button type="button" data-day="${ds}" class="${ds === dayFilter ? 'active' : ''} ${ds === today ? 'today' : ''} ${perDay[ds] ? 'has' : ''}">
        ${d}<small>${shortMoney(perDay[ds] || 0)}</small></button>`;
    }
    grid.innerHTML = html;
  }
}
function openMonthPicker() {
  pickerMonth = currentMonth;
  pickerYear = +currentMonth.slice(0, 4);
  pickerMode = dayFilter ? 'days' : 'months';
  renderMonthPicker();
  $('#monthDialog').showModal();
}

/* ---------- Guía de instalación por navegador ---------- */
const k = t => `<span class="key">${t}</span>`;
const BROWSERS = [
  { id: 'chrome', name: 'Chrome', letter: 'C', color: '#1a73e8', steps: [
    'Abre la dirección de Lukas en <b>Chrome</b>.',
    `Toca el menú ${k('⋮')} arriba a la derecha.`,
    `Toca ${k('Instalar app')}. Si no aparece, busca ${k('Agregar a pantalla principal')}.`,
    `Confirma con ${k('Instalar')}. El ícono de Lukas aparecerá en tu pantalla de inicio.`,
  ], tip: 'A veces Chrome muestra solo un aviso abajo que dice "Instalar app": puedes tocarlo directamente.' },
  { id: 'samsung', name: 'Samsung Internet', letter: 'S', color: '#6c4cd6', steps: [
    'Abre la dirección de Lukas en <b>Samsung Internet</b>.',
    `Si ves un ícono de descarga ${k('⬇')} en la barra de direcciones, tócalo y elige ${k('Instalar')}.`,
    `Si no aparece: toca el menú ${k('☰')} abajo a la derecha.`,
    `Toca ${k('Agregar página a')} → ${k('Pantalla de inicio')} y confirma con ${k('Agregar')}.`,
  ] },
  { id: 'edge', name: 'Edge', letter: 'E', color: '#0c8f8f', steps: [
    'Abre la dirección de Lukas en <b>Microsoft Edge</b>.',
    `Toca el menú ${k('⋯')} abajo al centro.`,
    `Toca ${k('Agregar al teléfono')} (o ${k('Instalar app')}).`,
    `Confirma con ${k('Instalar')}.`,
  ] },
  { id: 'firefox', name: 'Firefox', letter: 'F', color: '#e66000', steps: [
    'Abre la dirección de Lukas en <b>Firefox</b>.',
    `Toca el menú ${k('⋮')} (arriba o abajo a la derecha, según tu versión).`,
    `Toca ${k('Instalar')} o ${k('Agregar a pantalla de inicio')}.`,
    `Confirma con ${k('Agregar')}.`,
  ] },
  { id: 'brave', name: 'Brave', letter: 'B', color: '#e2492f', steps: [
    'Abre la dirección de Lukas en <b>Brave</b>.',
    `Toca el menú ${k('⋮')}.`,
    `Toca ${k('Instalar app')} o ${k('Agregar a pantalla de inicio')}.`,
    `Confirma con ${k('Instalar')}.`,
  ] },
  { id: 'opera', name: 'Opera', letter: 'O', color: '#d3202f', steps: [
    'Abre la dirección de Lukas en <b>Opera</b>.',
    `Toca el menú ${k('⋮')} arriba a la derecha.`,
    `Toca ${k('Agregar a…')} → ${k('Pantalla de inicio')}.`,
    `Confirma con ${k('Agregar')}.`,
  ] },
  { id: 'iphone', name: 'iPhone', letter: '', color: '#6b7280', steps: [
    'Abre la dirección de Lukas en <b>Safari</b> (también sirve Chrome o Edge en iPhone).',
    `Toca el botón Compartir ${k('□↑')} (en Safari, abajo al centro; en Chrome, arriba a la derecha).`,
    `Desliza hacia abajo y toca ${k('Agregar a pantalla de inicio')}. Deja activado ${k('Abrir como app web')} si aparece.`,
    `Toca ${k('Agregar')} arriba a la derecha.`,
  ], tip: '<b>Importante en iPhone:</b> instálala y úsala siempre desde el ícono. Si la usas solo en Safari, iPhone puede borrar sus datos cuando pasan unos días sin abrirla. La app instalada guarda sus datos aparte de Safari, así que lo que anotes en una no aparece en la otra.' },
];

function detectBrowser() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua)) return 'iphone';
  if (/SamsungBrowser/.test(ua)) return 'samsung';
  if (/EdgA|Edg\//.test(ua)) return 'edge';
  if (/Firefox|FxiOS/.test(ua)) return 'firefox';
  if (/OPR\/|OPT\/|Opera/.test(ua)) return 'opera';
  if (navigator.brave) return 'brave';
  return 'chrome';
}
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

let deferredInstall = null;   // evento que permite mostrar el instalador nativo (Chrome, Edge, Samsung)
let installTab = null;
const PROMO_KEY = 'lukas:hideInstallPromo';

function renderInstallSteps() {
  const mine = detectBrowser();
  $('#browserChips').innerHTML = BROWSERS.map(b => `
    <button type="button" data-browser="${b.id}" class="${b.id === installTab ? 'active' : ''}">
      <i style="background:${b.color}">${b.letter || '📱'}</i>${b.name}${b.id === mine ? ' <span class="yours">· el tuyo</span>' : ''}
    </button>`).join('');
  const b = BROWSERS.find(x => x.id === installTab);
  $('#installSteps').innerHTML = `
    <ol class="steps">${b.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    ${b.tip ? `<p class="step-tip">💡 ${b.tip}</p>` : ''}`;
}

function openInstall() {
  installTab = installTab || detectBrowser();
  const installed = isStandalone();
  $('#installedNote').hidden = !installed;
  $('#installNow').hidden = installed || !deferredInstall;
  renderInstallSteps();
  $('#installDialog').showModal();
  $('#browserChips .active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}

// Recuerda si ya se instaló (para mostrarlo aunque se abra desde el navegador)
const INSTALLED_KEY = 'lukas:installed';
function markInstalled() { try { localStorage.setItem(INSTALLED_KEY, '1'); } catch {} }
function isInstalled() {
  if (isStandalone()) { markInstalled(); return true; }
  try { return localStorage.getItem(INSTALLED_KEY) === '1'; } catch { return false; }
}

function updateInstallUI() {
  const installed = isInstalled();
  const st = $('#installState');
  if (st) { st.textContent = installed ? '✓ Instalada' : 'No instalada'; st.className = 'install-state' + (installed ? ' ok' : ''); }
  $('#installTitle').textContent = installed ? 'Instalado en tu teléfono' : 'Instalar en tu teléfono';
  $('#installDesc').textContent = installed
    ? 'Lukas ya está en tu pantalla de inicio. Si quieres instalarla en otro teléfono o navegador, revisa la guía.'
    : 'Guía paso a paso para Chrome, Samsung Internet, Edge, Firefox, Brave, Opera y iPhone.';
  $('#installBtnText').textContent = installed ? 'Ver guía para otro dispositivo' : 'Cómo instalar Lukas';
  $('#installBtn').classList.toggle('installed', installed);
  let hidden = installed;
  try { hidden = hidden || localStorage.getItem(PROMO_KEY) === '1'; } catch {}
  $('#installPromo').hidden = installed || hidden;
}

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstall = e;
  // El navegador solo ofrece instalar si NO está instalada (p. ej. si la desinstalaste)
  if (!isStandalone()) { try { localStorage.removeItem(INSTALLED_KEY); } catch {} updateInstallUI(); }
  if ($('#installDialog').open) $('#installNow').hidden = false;
});
window.addEventListener('appinstalled', () => {
  markInstalled();
  deferredInstall = null;
  toast('¡Lukas quedó instalada! 🎉');
  updateInstallUI();
});

/* ---------- Tema (automático / claro / oscuro) ---------- */
const THEME_KEY = 'lukas:theme';
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
function getTheme() {
  try { const t = localStorage.getItem(THEME_KEY); if (t === 'light' || t === 'dark') return t; } catch {}
  return 'auto';
}
function applyTheme(t) {
  const root = document.documentElement;
  if (t === 'auto') delete root.dataset.theme; else root.dataset.theme = t;
  const dark = t === 'dark' || (t === 'auto' && darkQuery.matches);
  // Color de la barra de estado del teléfono (verde mientras se ve la pantalla de carga)
  if (!document.getElementById('splash')) $('meta[name="theme-color"]').setAttribute('content', dark ? '#0c1210' : '#f3f5f2');
  $$('#themeSeg button').forEach(b => b.classList.toggle('active', b.dataset.theme === t));
}
function setTheme(t) {
  try { if (t === 'auto') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, t); } catch {}
  applyTheme(t);
}

/* =========================================================
   1) CUENTAS
   ========================================================= */
const accById = id => state.accounts.find(a => a.id === id) || state.accounts[0];
const accountOf = t => (t.account && state.accounts.some(a => a.id === t.account)) ? t.account : state.accounts[0].id;
function guessAccountEmoji(name) {
  const n = norm(name);
  if (/efectivo|cash|billetera/.test(n)) return '💵';
  if (/tarjeta|credito|cmr|visa|master/.test(n)) return '💳';
  if (/mercado ?pago|tenpo|mach|fpay|chek|prex|dale|tapp/.test(n)) return '📱';
  if (/ahorro|inversion|fintual|deposito/.test(n)) return '🐷';
  return '🏦';
}
function addAccount(name) {
  name = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 24);
  if (!name) return null;
  const a = { id: 'acc_' + uid(), name, emoji: guessAccountEmoji(name) };
  state.accounts.push(a);
  return a;
}
function accountOptions(selected, withNew) {
  return state.accounts.map(a => `<option value="${esc(a.id)}" ${a.id === selected ? 'selected' : ''}>${esc(a.emoji)} ${esc(a.name)}</option>`).join('') +
    (withNew ? '<option value="__new">➕ Nueva cuenta…</option>' : '');
}
// Si la lista elige "Nueva cuenta…", pide el nombre y la crea
function handleNewAccountSelect(sel, fallback) {
  if (sel.value !== '__new') return;
  const a = addAccount(prompt('Nombre de la cuenta (ej: Mercado Pago, CuentaRUT, Efectivo):'));
  if (a) { save(); sel.innerHTML = accountOptions(a.id, true); sel.value = a.id; }
  else sel.value = fallback || state.accounts[0].id;
}
function renderAccountsCard() {
  renderInternalRules();
  $('#accList').innerHTML = state.accounts.map((a, i) => {
    const n = state.txns.filter(t => accountOf(t) === a.id).length;
    return `<div class="list-item" data-acc="${esc(a.id)}">
      <span class="bubble" style="--c:#3b7dd8">${esc(a.emoji)}</span>
      <div class="grow"><div>${esc(a.name)}</div><div class="sub">${n} ${n === 1 ? 'movimiento' : 'movimientos'}${i === 0 ? ' · principal' : ''}</div></div>
      <button type="button" class="btn small" data-acc-edit="${esc(a.id)}">Renombrar</button>
      ${state.accounts.length > 1 ? `<button type="button" class="x-btn" data-acc-del="${esc(a.id)}" aria-label="Eliminar cuenta">✕</button>` : ''}
    </div>`;
  }).join('');
}

// Reglas "siempre entre mis cuentas": si la descripción contiene la palabra, el movimiento no cuenta
const txnText = t => [cleanMerchant(t.desc), norm(t.desc), norm(t.extra || '')].join(' | ');
function applyInternalRules(only) {
  const rules = state.internalRules || [];
  if (!rules.length) return 0;
  let n = 0;
  for (const t of (only || state.txns)) {
    if (t.internal || t.internalOff || t.goalId) continue;
    if (rules.some(r => ruleMatches(txnText(t), r.kw))) { t.internal = true; n++; }
  }
  return n;
}
function addInternalRule(kw) {
  kw = norm(kw);
  if (!kw || kw.length < 3) return 0;
  state.internalRules = (state.internalRules || []).filter(r => r.kw !== kw);
  state.internalRules.push({ kw });
  // Recordar es una decisión explícita: también aplica a los que habías desmarcado por calce automático
  for (const t of state.txns) if (t.internalOff && !t.pairId && ruleMatches(txnText(t), kw)) delete t.internalOff;
  return applyInternalRules();
}
function renderInternalRules() {
  const rules = state.internalRules || [];
  $('#intRulesWrap').hidden = !rules.length;
  $('#intRules').innerHTML = rules.map(r => `<span class="rchip">🔄 ${esc(r.kw)}<button type="button" data-int-rule="${esc(r.kw)}" aria-label="Quitar regla ${esc(r.kw)}">✕</button></span>`).join('');
}

// Movimientos entre mis cuentas: sale un monto de una cuenta y entra el mismo en otra en ±3 días
const TRANSFER_HINT_RE = /transf|traspaso|carga|recarga|deposito|abono|envio|retiro|giro|mercado ?pago|tenpo|mach|cuenta ?rut|banco/;
function detectInternal() {
  if (state.accounts.length < 2) return 0;
  const free = t => countable(t) && !t.internalOff;
  const outs = state.txns.filter(t => t.type === 'gasto' && free(t));
  const ins = state.txns.filter(t => t.type === 'ingreso' && free(t));
  const used = new Set();
  let n = 0;
  for (const g of outs) {
    const hintG = g.cat === 'transfer' || TRANSFER_HINT_RE.test(norm(`${g.desc} ${g.extra || ''}`)) || looksLikePerson(g.desc);
    const match = ins.find(i => !used.has(i.id) && i.amount === g.amount && accountOf(i) !== accountOf(g)
      && Math.abs(new Date(i.date) - new Date(g.date)) <= 3 * 86400000
      && (hintG || TRANSFER_HINT_RE.test(norm(`${i.desc} ${i.extra || ''}`)) || looksLikePerson(i.desc)));
    if (!match) continue;
    used.add(match.id);
    const pair = 'pair_' + uid();
    g.internal = match.internal = true;
    g.pairId = match.pairId = pair;
    n += 2;
  }
  return n;
}
function renderAccountBreakdown() {
  const card = $('#accCard');
  if (state.accounts.length < 2) { card.hidden = true; return; }
  const rows = state.accounts.map(a => {
    const ts = txnsOfMonth(currentMonth).filter(t => accountOf(t) === a.id);
    return { a, g: ts.filter(t => t.type === 'gasto').reduce((s, t) => s + t.amount, 0), i: ts.filter(t => t.type === 'ingreso').reduce((s, t) => s + t.amount, 0) };
  });
  const internal = txnsOfMonthAll(currentMonth).filter(t => t.internal && t.type === 'gasto').reduce((s, t) => s + t.amount, 0);
  const max = Math.max(1, ...rows.map(r => r.g));
  card.hidden = false;
  $('#accBreakdown').innerHTML = rows.map(r => `
    <div class="acc-row">
      <div class="top"><span>${esc(r.a.emoji)} ${esc(r.a.name)}</span><span>−${money(r.g)} <small class="down">+${money(r.i)}</small></span></div>
      <div class="track"><div class="fill" style="width:${r.g / max * 100}%"></div></div>
    </div>`).join('') +
    (internal ? `<p class="muted small" style="margin:8px 0 0">🔄 ${money(internal)} movidos entre tus cuentas este mes (no cuentan como gasto).</p>` : '');
}

/* =========================================================
   2) GASTOS FIJOS Y SUSCRIPCIONES
   ========================================================= */
const median = arr => { const s = [...arr].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : 0; };
function fixedKey(desc) { return cleanMerchant(desc) || norm(desc); }
// Busca gastos que se repiten cada mes con monto parecido (Spotify, arriendo, plan del celular…)
function detectFixed() {
  const groups = new Map();
  for (const t of state.txns) {
    if (t.type !== 'gasto' || !countable(t) || t.src === 'fijo') continue;
    const key = fixedKey(t.desc);
    if (!key || isGenericKey(key) || looksLikePerson(t.desc)) continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(t);
  }
  const out = [];
  for (const [key, ts] of groups) {
    const byMonth = new Map();
    for (const t of ts) { const m = monthOf(t.date); byMonth.set(m, (byMonth.get(m) || 0) + t.amount); }
    const months = [...byMonth.keys()].sort();
    if (months.length < 2) continue;
    if (ts.length / months.length > 1.5) continue;                  // se compra muy seguido (ej. viajes): no es fijo
    const amounts = [...byMonth.values()];
    const med = median(amounts);
    const similar = amounts.filter(a => Math.abs(a - med) <= med * 0.2).length / amounts.length;
    const span = (+months.at(-1).slice(0, 4) * 12 + +months.at(-1).slice(5)) - (+months[0].slice(0, 4) * 12 + +months[0].slice(5)) + 1;
    const regular = months.length / span >= 0.66;                   // aparece casi todos los meses
    if (similar < 0.7 || !regular || (months.length === 2 && similar < 1)) continue;
    const last = ts.reduce((a, b) => a.date > b.date ? a : b);
    out.push({ key, name: last.desc, amount: Math.round(byMonth.get(months.at(-1))), day: median(ts.map(t => +t.date.slice(8))), cat: last.cat, account: accountOf(last), months: months.length, detected: true });
  }
  return out.sort((a, b) => b.amount - a.amount);
}
function fixedPaidThisMonth(f, mk = monthOf(todayISO())) {
  return txnsOfMonth(mk).some(t => t.type === 'gasto' && (f.id && t.fixedId === f.id || (f.key && fixedKey(t.desc) === f.key)));
}
function fixedNextDate(f) {
  const today = todayISO(); const mk = monthOf(today);
  const dayIn = m => `${m}-${pad(Math.min(f.day, daysInMonth(m)))}`;
  if (isCuota(f)) {   // cuotas: solo meses dentro del plan
    if (cuotaActive(f, mk) && !fixedPaidThisMonth(f)) return dayIn(mk);
    const next = shiftMonth(mk, 1);
    return cuotaActive(f, next) ? dayIn(next) : null;
  }
  if (!fixedPaidThisMonth(f) && dayIn(mk) >= today) return dayIn(mk);
  if (!fixedPaidThisMonth(f) && dayIn(mk) < today) return dayIn(mk);   // atrasado: el día ya pasó y no se ve el pago
  return dayIn(shiftMonth(mk, 1));
}

/* ---------- Compras en cuotas (gastos fijos con fin) ----------
   startMonth = mes de la cuota 1; la cuota actual se calcula sola con el paso de los meses. */
const isCuota = f => f.kind === 'cuotas';
const monthsBetween = (a, b) => (+b.slice(0, 4) * 12 + +b.slice(5)) - (+a.slice(0, 4) * 12 + +a.slice(5));
const cuotaNum = (f, mk = monthOf(todayISO())) => monthsBetween(f.startMonth, mk) + 1;
const cuotaActive = (f, mk = monthOf(todayISO())) => { const n = cuotaNum(f, mk); return n >= 1 && n <= f.total; };
const cuotaDone = f => cuotaNum(f) > f.total || (cuotaNum(f) === f.total && fixedPaidThisMonth(f));
const cuotaEnd = f => shiftMonth(f.startMonth, f.total - 1);
const fixedActive = (f, mk = monthOf(todayISO())) => !isCuota(f) || cuotaActive(f, mk);
// Para los totales: una compra en cuotas ya pagada por completo deja de sumar
const fixedCounts = f => fixedActive(f) && !(isCuota(f) && cuotaDone(f));
// Lo que falta por pagar (incluye la cuota de este mes si todavía no aparece pagada)
function cuotaLeft(f) {
  const n = cuotaNum(f);
  if (n > f.total) return 0;
  const left = f.total - Math.max(n, 1) + (n >= 1 && fixedPaidThisMonth(f) ? 0 : 1);
  return Math.max(0, left) * f.amount;
}
const monthYear = mk => `${MONTHS_SHORT[+mk.slice(5) - 1]} ${mk.slice(0, 4)}`;
// Lista completa: confirmados/manuales + detectados que no descartaste
function allFixed() {
  const conf = state.fixed;
  const keys = new Set(conf.map(f => f.key).filter(Boolean));
  const ignored = new Set(state.fixedIgnored);
  const detected = detectFixed().filter(d => !keys.has(d.key) && !ignored.has(d.key));
  return { confirmed: conf, suggested: detected };
}
const daysUntil = d => Math.round((new Date(d + 'T12:00:00') - new Date(todayISO() + 'T12:00:00')) / 86400000);
function whenText(d) {
  const n = daysUntil(d);
  if (n < 0) return `atrasado ${-n} ${-n === 1 ? 'día' : 'días'}`;
  if (n === 0) return 'hoy'; if (n === 1) return 'mañana';
  return `en ${n} días · ${shortDate(d)}`;
}
function renderFixed() {
  const { confirmed, suggested } = allFixed();
  const active = confirmed.filter(fixedCounts);
  const total = active.reduce((a, f) => a + f.amount, 0);
  $('#fxTotal').textContent = active.length ? `${money(total)} al mes en ${active.length} ${active.length === 1 ? 'gasto fijo' : 'gastos fijos'}` : 'Aún no tienes gastos fijos confirmados';
  const debt = confirmed.filter(isCuota).reduce((a, f) => a + cuotaLeft(f), 0);
  $('#fxDebt').hidden = !debt;
  $('#fxDebt').textContent = `💳 Debes ${money(debt)} en cuotas`;
  const row = (f, sug) => {
    const c = catById(f.cat); const paid = fixedPaidThisMonth(f); const next = fixedNextDate(f);
    if (isCuota(f)) {
      const n = Math.min(Math.max(cuotaNum(f), 1), f.total), done = cuotaDone(f), notYet = cuotaNum(f) < 1;
      const paidN = Math.min(f.total, Math.max(0, cuotaNum(f) - 1 + (paid ? 1 : 0)));
      const card = state.accounts.length > 1 || f.account ? accById(f.account || state.accounts[0].id) : null;
      return `<div class="fx-item cuota ${done ? 'done' : ''}" data-fx="${esc(f.id)}">
        <span class="bubble" style="--c:#3b7dd8">${icon('card')}</span>
        <div class="grow"><b>${esc(f.name)}</b>
          <span>${notYet ? `Empieza en ${monthYear(f.startMonth)}` : done ? '✓ Terminada' : `Cuota ${n} de ${f.total}`} · ${money(f.amount)}${card ? ` · ${esc(card.emoji)} ${esc(card.name)}` : ''}</span>
          <div class="track"><div class="fill" style="width:${paidN / f.total * 100}%"></div></div>
          <span class="${done ? 'down' : paid ? 'down' : next && daysUntil(next) <= 3 ? 'up' : ''}">${done ? `Pagaste las ${f.total} cuotas` : `${paid ? '✓ Pagada este mes · ' : next ? `Próxima: ${whenText(next)} · ` : ''}Te quedan ${money(cuotaLeft(f))} · termina en ${monthYear(cuotaEnd(f))}`}</span></div>
        <button type="button" class="x-btn" data-fx-del aria-label="Quitar">✕</button>
      </div>`;
    }
    return `<div class="fx-item ${sug ? 'sug' : ''}" data-fx="${esc(f.id || f.key)}">
      <span class="bubble" style="--c:${esc(c.color)}">${esc(c.emoji)}</span>
      <div class="grow"><b>${esc(f.name)}</b>
        <span>${money(f.amount)} · día ${f.day}${sug ? ` · visto ${f.months} meses` : ''}${f.autoAdd ? ' · se anota solo' : ''}</span>
        <span class="${paid ? 'down' : daysUntil(next) <= 3 ? 'up' : ''}">${paid ? '✓ Pagado este mes' : `Próximo: ${whenText(next)}`}</span></div>
      ${sug ? `<div class="fx-actions"><button type="button" class="btn small primary" data-fx-yes>Es fijo</button><button type="button" class="btn small" data-fx-no>No</button></div>`
            : `<button type="button" class="x-btn" data-fx-del aria-label="Quitar">✕</button>`}
    </div>`;
  };
  // Primero los que vienen antes; las cuotas terminadas al final
  const order = f => (isCuota(f) && cuotaDone(f) ? '2' : '1') + (fixedNextDate(f) || '9999');
  $('#fxList').innerHTML = (confirmed.length ? confirmed.slice().sort((a, b) => order(a).localeCompare(order(b))).map(f => row(f, false)).join('') : '') +
    (suggested.length ? `<div class="group-label" style="margin-top:14px">Lukas encontró estos pagos que se repiten</div>${suggested.map(f => row(f, true)).join('')}` : '') ||
    `<div class="empty"><span class="big">🔁</span>Importa un par de meses de cartolas para que Lukas detecte tus gastos fijos, o agrégalos a mano abajo.</div>`;
  $('#fxCat').innerHTML = catsOf('gasto').map(c => `<option value="${esc(c.id)}">${esc(c.emoji)} ${esc(c.name)}</option>`).join('');
  updateFxForm();
}
// Formulario: cambia según sea gasto fijo normal o compra en cuotas
function updateFxForm() {
  const cuota = $('#fxIsCuota').checked;
  $('#fxCuotaFields').hidden = !cuota;
  $('#fxAmountLabel').textContent = cuota ? 'Valor de cada cuota' : 'Monto';
  $('#fxDayLabel').textContent = cuota ? 'Día de pago' : 'Día del mes';
  $('#fxName').placeholder = cuota ? 'Ej: Notebook, Refrigerador' : 'Ej: Arriendo, Plan celular';
  $('#fxAccLabel').textContent = cuota ? 'Tarjeta' : 'Cuenta';
  $('#fxAutoLabel').textContent = cuota ? 'Anotar cada cuota sola como gasto el día de pago' : 'Anotarlo solo cada mes (útil si lo pagas en efectivo)';
  // La tarjeta siempre se puede elegir (o crear) en cuotas; en fijos normales solo si hay varias cuentas
  $('#fxAccWrap').hidden = !cuota && state.accounts.length < 2;
  const prev = $('#fxAcc').value;
  const card = state.accounts.find(a => a.emoji === '💳')?.id;
  $('#fxAcc').innerHTML = accountOptions(state.accounts.some(a => a.id === prev) ? prev : (cuota && card) || state.accounts[0].id, cuota);
  // Vista previa: "Cuota 3 de 12 · termina en sep 2027 · te quedan $X"
  const total = digits($('#fxTotalCuotas').value), now = Math.max(1, digits($('#fxCuotaNow').value) || 1), amount = digits($('#fxAmount').value);
  const pv = $('#fxCuotaPreview');
  pv.hidden = !(cuota && total);
  if (cuota && total) {
    const start = shiftMonth(monthOf(todayISO()), -(now - 1));
    pv.textContent = now > total ? '⚠️ La cuota de este mes no puede ser mayor que el total'
      : `Cuota ${now} de ${total} este mes · termina en ${monthYear(shiftMonth(start, total - 1))}${amount ? ` · te quedan ${money((total - now + 1) * amount)}` : ''}`;
  }
}
// Gastos fijos a mano con "anotar solo": se agregan el día que corresponde
function autoAddFixed() {
  const today = todayISO(); const mk = monthOf(today); let n = 0;
  for (const f of state.fixed) {
    if (!f.autoAdd || !fixedActive(f, mk)) continue;
    const date = `${mk}-${pad(Math.min(f.day, daysInMonth(mk)))}`;
    if (date > today || (f.created && date < f.created)) continue;
    if (state.txns.some(t => t.fixedId === f.id && monthOf(t.date) === mk)) continue;
    const desc = isCuota(f) ? `${f.name} (cuota ${cuotaNum(f, mk)}/${f.total})` : f.name;
    state.txns.push({ id: uid(), date, amount: f.amount, type: 'gasto', cat: f.cat, desc, account: f.account, src: 'fijo', fixedId: f.id, created: Date.now() });
    n++;
  }
  if (n) { save(); toast(`🔁 ${n} ${n === 1 ? 'gasto fijo anotado' : 'gastos fijos anotados'} automáticamente`); }
}
function fixedSummary() {
  const conf = state.fixed.filter(fixedCounts);
  if (!conf.length) { const s = allFixed().suggested.length; return s ? `${s} por revisar` : 'Agregar'; }
  return money(conf.reduce((a, f) => a + f.amount, 0));
}

/* =========================================================
   3) METAS DE AHORRO
   ========================================================= */
// Lo ahorrado = abonos/retiros a mano + movimientos marcados como "Ahorro para esta meta"
const goalTxns = g => state.txns.filter(t => t.goalId === g.id && t.type === 'gasto');
const goalSaved = g => (g.moves || []).reduce((a, m) => a + m.amount, 0) + goalTxns(g).reduce((a, t) => a + t.amount, 0);
function goalOptions(selected) {
  return '<option value="">— No es ahorro —</option>' +
    state.goals.map(g => `<option value="${esc(g.id)}" ${g.id === selected ? 'selected' : ''}>${esc(g.emoji || '🎯')} ${esc(g.name)}</option>`).join('') +
    '<option value="__new">➕ Nueva meta…</option>';
}
// Solo los gastos pueden ser ahorro (y "Entre mis cuentas" no aplica si es ahorro)
function updateGoalField() {
  const isGasto = txnType === 'gasto';
  $('#txnGoalWrap').hidden = !isGasto;
  if (!isGasto) $('#txnGoal').value = '';
  $('#txnInternalWrap').hidden = !!$('#txnGoal').value;
  updateIntLearn();
}
// "Recordar … siempre es entre mis cuentas": visible al marcar la casilla, con el texto sugerido
function updateIntLearn() {
  const desc = $('#txnDesc').value.trim();
  const show = $('#txnInternal').checked && !$('#txnInternalWrap').hidden && !!desc;
  $('#intLearnWrap').hidden = !show;
  if (!show) return;
  if (!$('#intLearnKw').dataset.touched) $('#intLearnKw').value = (cleanMerchant(desc) || norm(desc)).slice(0, 40);
  // Cuántos otros movimientos cambiarían con este texto
  const kw = norm($('#intLearnKw').value);
  const others = kw.length >= 3 ? state.txns.filter(t => t.id !== editing && !t.internal && !t.goalId && ruleMatches(txnText(t), kw)).length : 0;
  $('#intLearnText').innerHTML = kw.length < 3
    ? 'Escribe al menos 3 letras para recordarlo'
    : others
      ? `Hacer lo mismo con <b>otros ${others} ${others === 1 ? 'movimiento' : 'movimientos'}</b> que dicen «${esc(kw)}» (y con los que vengan)`
      : `Recordarlo: lo que diga «${esc(kw)}» en próximas cartolas será entre mis cuentas`;
}

/* =========================================================
   7) DEUDAS
   ========================================================= */
function renderDebts() {
  const open = state.debts.filter(d => !d.paid), paid = state.debts.filter(d => d.paid);
  const owedToMe = open.filter(d => d.dir === 'in').reduce((a, d) => a + d.amount, 0);
  const iOwe = open.filter(d => d.dir === 'out').reduce((a, d) => a + d.amount, 0);
  $('#dbSummary').innerHTML = `<div><span>Te deben</span><b class="down">${money(owedToMe)}</b></div><div><span>Debes</span><b class="up">${money(iOwe)}</b></div>`;
  const row = d => `<div class="debt-item ${d.paid ? 'paid' : ''}" data-debt="${esc(d.id)}">
      <span class="bubble" style="--c:${d.dir === 'in' ? '#14805c' : '#d1453b'}">${d.dir === 'in' ? '🫴' : '🫳'}</span>
      <div class="grow"><b>${esc(d.person)} ${d.dir === 'in' ? 'te debe' : '· le debes'}</b>
        <span>${money(d.amount)}${d.note ? ` · ${esc(d.note)}` : ''} · ${fmtDate(d.date)}${d.paid ? ` · pagada ${fmtDate(d.paid)}` : ''}</span></div>
      ${d.paid ? `<button type="button" class="x-btn" data-debt-del aria-label="Eliminar">✕</button>` : `
      <div class="fx-actions">
        ${d.dir === 'in' ? '<button type="button" class="btn small" data-debt-remind>Recordar</button>' : ''}
        <button type="button" class="btn small primary" data-debt-paid>Pagada</button>
      </div>`}
    </div>`;
  $('#dbList').innerHTML = open.length ? open.map(row).join('') : `<div class="empty"><span class="big">🤝</span>No tienes deudas pendientes.</div>`;
  $('#dbPaidWrap').hidden = !paid.length;
  $('#dbPaidCount').textContent = paid.length;
  $('#dbPaid').innerHTML = paid.slice().reverse().map(row).join('');
}
function debtsSummary() {
  const open = state.debts.filter(d => !d.paid);
  if (!open.length) return 'Ninguna';
  const owed = open.filter(d => d.dir === 'in').reduce((a, d) => a + d.amount, 0);
  const owe = open.filter(d => d.dir === 'out').reduce((a, d) => a + d.amount, 0);
  return owed && owe ? `+${money(owed)} −${money(owe)}` : owed ? `+${money(owed)}` : `−${money(owe)}`;
}
async function remindDebt(d) {
  const text = `Hola ${d.person.split(' ')[0]} 🙂 te recuerdo los ${money(d.amount)}${d.note ? ` por ${d.note}` : ''}. ¡Gracias!`;
  try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e?.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); toast('📋 Mensaje copiado: pégalo en WhatsApp'); } catch { prompt('Copia este mensaje:', text); }
}

/* ---------- Detalle de "Disponible del mes": de dónde viene el dinero ---------- */
const savedInMonth = mk => state.txns.filter(t => t.goalId && t.type === 'gasto' && monthOf(t.date) === mk).reduce((a, t) => a + t.amount, 0);
// Ajuste manual del disponible (ej. saldo del mes anterior o efectivo no anotado): diferencia guardada por mes
const availAdjust = mk => (state.availAdjust || {})[mk] || 0;
function availableOf(mk) {
  const { spent, income } = totals(mk);
  return income - spent - savedInMonth(mk) + availAdjust(mk);
}
let availOpen = null;   // grupo desplegado en el detalle
function renderAvailable() {
  const mk = currentMonth;
  const { spent, income } = totals(mk);
  const saved = savedInMonth(mk);
  const adj = availAdjust(mk);
  const left = income - spent - saved + adj;
  $('#avTitle').textContent = `Disponible de ${MONTHS[+mk.slice(5) - 1]}`;
  $('#avTotal').innerHTML = `<b class="${left >= 0 ? 'pos' : 'neg'}">${money(left)}</b>`;
  // Ingresos agrupados por origen (misma descripción) — así se ve "Sueldo", "Transferencias recibidas", etc.
  const ins = txnsOfMonth(mk).filter(t => t.type === 'ingreso');
  const groups = new Map();
  for (const t of ins) {
    const key = (cleanMerchant(t.desc) || norm(t.desc) || catById(t.cat).name).slice(0, 40);
    const g = groups.get(key) || { key, label: t.desc || catById(t.cat).name, cat: catById(t.cat), total: 0, list: [] };
    g.total += t.amount; g.list.push(t); groups.set(key, g);
  }
  const inRows = [...groups.values()].sort((a, b) => b.total - a.total);
  const outRows = Object.entries(spentByCat(mk)).sort((a, b) => b[1] - a[1]);
  const goalRows = state.goals.map(g => ({ g, v: state.txns.filter(t => t.goalId === g.id && monthOf(t.date) === mk).reduce((a, t) => a + t.amount, 0) })).filter(x => x.v);
  const txRow = t => `<button type="button" class="wd-txn" data-txn="${esc(t.id)}"><span class="wd-day">${esc(shortDate(t.date))}</span><span class="wd-desc">${esc(t.desc || catById(t.cat).name)}</span><span class="wd-val">${money(t.amount)}</span></button>`;
  const group = (id, ico, name, sub, amount, sign, list) => `
    <div class="av-row ${availOpen === id ? 'open' : ''}">
      <button type="button" class="av-head" data-av="${esc(id)}">
        <span class="av-ico">${ico}</span>
        <span class="grow"><b>${esc(name)}</b><span>${esc(sub)}</span></span>
        <span class="av-amt ${sign === '+' ? 'pos' : ''}">${sign}${money(amount)}</span>
      </button>
      ${availOpen === id ? `<div class="av-list">${list.map(txRow).join('')}</div>` : ''}
    </div>`;
  $('#avBody').innerHTML = `
    <div class="av-section"><div class="av-sec-head"><span>Entró</span><b class="pos">${money(income)}</b></div>
      ${inRows.length ? inRows.map(g => group('in:' + g.key, esc(g.cat.emoji), g.label, `${g.cat.name} · ${g.list.length} ${g.list.length === 1 ? 'movimiento' : 'movimientos'}`, g.total, '+', g.list)).join('') : '<p class="muted small">No hay ingresos este mes.</p>'}
    </div>
    <div class="av-section"><div class="av-sec-head"><span>Salió</span><b class="neg">−${money(spent)}</b></div>
      ${outRows.length ? outRows.map(([id, v]) => {
        const c = catById(id); const list = txnsOfMonth(mk).filter(t => t.type === 'gasto' && t.cat === id).sort((a, b) => b.amount - a.amount);
        return group('out:' + id, esc(c.emoji), c.name, `${list.length} ${list.length === 1 ? 'gasto' : 'gastos'} · ${Math.round(v / (spent || 1) * 100)}%`, v, '−', list);
      }).join('') : '<p class="muted small">No hay gastos este mes.</p>'}
    </div>
    ${goalRows.length ? `<div class="av-section"><div class="av-sec-head"><span>Ahorrado</span><b>−${money(saved)}</b></div>
      ${goalRows.map(({ g, v }) => group('goal:' + g.id, esc(g.emoji || '🎯'), g.name, 'Ahorro', v, '−', state.txns.filter(t => t.goalId === g.id && monthOf(t.date) === mk))).join('')}</div>` : ''}
    ${adj ? `<div class="av-section"><div class="av-sec-head"><span>Ajuste manual</span><b class="${adj > 0 ? 'pos' : 'neg'}">${adj > 0 ? '+' : '−'}${money(Math.abs(adj))}</b></div>
      <p class="muted small" style="margin:4px 2px">Diferencia que ingresaste para que el disponible calce con lo que tienes. <button type="button" class="link" id="avAdjClear">Quitar ajuste</button></p></div>` : ''}
    <div class="av-result">
      <span>${money(income)} entraron − ${money(spent)} gastados${saved ? ` − ${money(saved)} ahorrados` : ''}${adj ? ` ${adj > 0 ? '+' : '−'} ${money(Math.abs(adj))} de ajuste` : ''}</span>
      <b class="${left >= 0 ? 'pos' : 'neg'}">= ${money(left)} disponibles</b>
    </div>
    <button type="button" class="btn block" id="avAdjust" style="margin-top:10px">Ajustar el disponible</button>`;
}
function adjustAvailable() {
  const mk = currentMonth;
  const base = availableOf(mk) - availAdjust(mk);
  const v = prompt(`¿Cuánto dinero tienes realmente disponible en ${MONTHS[+mk.slice(5) - 1]}?\n(Lukas calcula ${money(base)} con tus movimientos)`, String(Math.max(0, availableOf(mk))));
  if (v === null) return;
  const neg = /^\s*-/.test(v);
  const real = (neg ? -1 : 1) * digits(v);
  state.availAdjust = state.availAdjust || {};
  if (real === base) delete state.availAdjust[mk]; else state.availAdjust[mk] = real - base;
  save(); renderAvailable(); render();
  toast(`✏️ Disponible ajustado a ${money(real)}`);
}
function openAvailable() { availOpen = null; renderAvailable(); $('#availDialog').showModal(); }

/* =========================================================
   LEER CAPTURAS DE PANTALLA (OCR dentro del teléfono)
   1) eliges la imagen  2) marcas el recuadro  3) Lukas lee el texto
   4) detecta comercio, monto, fecha y tipo  5) revisas y agregas
   ========================================================= */
const TESS_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
let ocrWorker = null, ocrLog = null;
let shotSel = null;            // recuadro elegido, en proporciones de la imagen {x, y, w, h}
let shotItems = [];            // movimientos encontrados
let shotUrl = null;
async function getOcr() {
  if (!window.Tesseract) await loadScript(TESS_URL);
  if (!ocrWorker) ocrWorker = await Tesseract.createWorker('spa', 1, { logger: m => ocrLog && ocrLog(m) });
  return ocrWorker;
}
function openShotPicker() { $('#shotFile').value = ''; $('#shotFile').click(); }
function loadShot(file) {
  if (!file || !/^image\//.test(file.type)) { toast('Elige una imagen (captura de pantalla)'); return; }
  if (shotUrl) URL.revokeObjectURL(shotUrl);
  shotUrl = URL.createObjectURL(file);
  shotSel = null;
  $('#shotSel').hidden = true;
  $('#shotProgress').hidden = true;
  $('#shotRead').disabled = false;
  $('#shotImg').src = shotUrl;
  $('#shotRead').textContent = 'Leer toda la imagen';
  if (!$('#shotDialog').open) $('#shotDialog').showModal();
}
function drawShotSel() {
  const el = $('#shotSel');
  if (!shotSel) { el.hidden = true; $('#shotRead').textContent = 'Leer toda la imagen'; return; }
  const img = $('#shotImg'), st = $('#shotStage');
  const ox = img.offsetLeft, oy = img.offsetTop, w = img.clientWidth, h = img.clientHeight;
  Object.assign(el.style, { left: ox + shotSel.x * w + 'px', top: oy + shotSel.y * h + 'px', width: shotSel.w * w + 'px', height: shotSel.h * h + 'px' });
  el.hidden = false;
  $('#shotRead').textContent = 'Leer recuadro';
  void st;
}
// Arrastrar para marcar el recuadro (dedo o mouse)
function bindShotStage() {
  const st = $('#shotStage'), img = $('#shotImg');
  let start = null;
  const pos = e => {
    const r = img.getBoundingClientRect();
    return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
  };
  st.addEventListener('pointerdown', e => { if ($('#shotRead').disabled) return; start = pos(e); st.setPointerCapture(e.pointerId); e.preventDefault(); });
  st.addEventListener('pointermove', e => {
    if (!start) return;
    const p = pos(e);
    shotSel = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
    drawShotSel();
  });
  const end = () => {
    if (!start) return;
    start = null;
    if (shotSel && (shotSel.w < 0.04 || shotSel.h < 0.02)) shotSel = null;   // toque sin arrastrar: sin recuadro
    drawShotSel();
  };
  st.addEventListener('pointerup', end);
  st.addEventListener('pointercancel', end);
  window.addEventListener('resize', () => { if ($('#shotDialog').open) drawShotSel(); });
}
// Recorta el recuadro y lo prepara para leer mejor: más grande, en gris, con contraste y fondo claro
function shotCanvas() {
  const img = $('#shotImg');
  const W = img.naturalWidth, H = img.naturalHeight;
  const s = shotSel || { x: 0, y: 0, w: 1, h: 1 };
  const sx = Math.round(s.x * W), sy = Math.round(s.y * H), sw = Math.max(1, Math.round(s.w * W)), sh = Math.max(1, Math.round(s.h * H));
  const scale = Math.min(3, Math.max(1, 1400 / sw));
  const c = document.createElement('canvas');
  c.width = Math.round(sw * scale); c.height = Math.round(sh * scale);
  const g = c.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
  let sum = 0;
  for (let i = 0; i < p.length; i += 4) { const l = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]; p[i] = l; sum += l; }
  const dark = sum / (p.length / 4) < 115;   // captura en modo oscuro: se invierte
  for (let i = 0; i < p.length; i += 4) {
    let l = p[i]; if (dark) l = 255 - l;
    l = Math.max(0, Math.min(255, (l - 128) * 1.35 + 140));
    p[i] = p[i + 1] = p[i + 2] = l;
  }
  g.putImageData(d, 0, 0);
  return c;
}
async function readShot() {
  if (!$('#shotImg').naturalWidth) return;
  $('#shotRead').disabled = true;
  $('#shotProgress').hidden = false;
  const bar = $('#shotBar'), status = $('#shotStatus');
  bar.style.width = '4%'; status.textContent = 'Preparando el lector…';
  ocrLog = m => {
    if (m.status === 'recognizing text') { bar.style.width = 30 + m.progress * 70 + '%'; status.textContent = `Leyendo… ${Math.round(m.progress * 100)}%`; }
    else if (/load|initiali/.test(m.status)) { bar.style.width = 4 + (m.progress || 0) * 26 + '%'; status.textContent = 'Preparando el lector (solo la primera vez tarda más)…'; }
  };
  try {
    const worker = await getOcr();
    const { data } = await worker.recognize(shotCanvas());
    const lines = (data.lines && data.lines.length ? data.lines.map(l => l.text) : data.text.split('\n')).map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
    shotItems = parseShotLines(lines);
    $('#srRaw').textContent = lines.join('\n');
    bar.style.width = '100%';
    $('#shotDialog').close();
    openShotReview();
  } catch (err) {
    status.textContent = navigator.onLine === false ? 'Sin conexión: la primera vez Lukas necesita internet para preparar el lector.' : 'No se pudo leer la imagen. Intenta con otro recuadro.';
    console.error(err);
  } finally { ocrLog = null; $('#shotRead').disabled = false; }
}

/* ---------- Interpretar el texto leído ---------- */
// Montos: "$12.990", "-$ 5.000", "+$850.000", "12.990" (con punto de miles). "S" suele ser un "$" mal leído.
const SHOT_AMT_RE = /([+\-−–]\s*)?(?:\$|S(?=\s?\d))\s?(\d{1,3}(?:[.,\s]\d{3})+|\d+)(?:,\d{1,2})?|([+\-−–]\s*)?(?<![\d/.])(\d{1,3}(?:\.\d{3})+)(?![\d/])/g;
const MES_RE = 'ene|feb|mar|abr|may|jun|jul|ago|sep|set|oct|nov|dic';
function shotDate(s) {
  const t = norm(s);
  let m = t.match(/\b(hoy|ayer|anteayer)\b/);
  if (m) return { date: shiftDay(todayISO(), m[1] === 'hoy' ? 0 : m[1] === 'ayer' ? -1 : -2), raw: m[0] };
  m = t.match(new RegExp(`\\b(\\d{1,2})\\s*(?:de\\s+)?(${MES_RE})[a-z]*\\.?(?:\\s*(?:de\\s+|del\\s+)?(\\d{4}))?`));
  if (m) {
    const mi = MONTHS_SHORT.indexOf(m[2] === 'set' ? 'sep' : m[2]) + 1, d = +m[1];
    if (d >= 1 && d <= 31) return { date: m[3] ? `${m[3]}-${pad(mi)}-${pad(d)}` : withYear(mi, d), raw: m[0] };
  }
  m = t.match(/\b(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?\b/);
  if (m) {
    const d = +m[1], mo = +m[2];
    let y = m[3] ? +m[3] : null; if (y && y < 100) y += 2000;
    if (d >= 1 && d <= 31 && mo >= 1 && mo <= 12) return { date: y ? `${y}-${pad(mo)}-${pad(d)}` : withYear(mo, d), raw: m[0] };
  }
  return null;
}
const SHOT_SKIP_RE = /\b(saldo|disponible|cupo|total|utilizado|facturado|deuda total|pago minimo)\b/;
const SHOT_IN_RE = /\b(abono|deposito|recibid|recibiste|transferencia de|te transfirio|sueldo|remuneracion|devolucion|reembolso|ingreso|cashback|reintegro|rentabilidad)/;
const SHOT_GENERIC_RE = /^(compra|compras|pago|cargo|transferencia|transferencia enviada|giro|abono|deposito|compra nacional|compra internacional|pago en linea|pago con tarjeta|debito|credito)$/;
function shotAmounts(line) {
  const out = [];
  for (const m of line.matchAll(SHOT_AMT_RE)) {
    const raw = m[2] || m[4], sign = (m[1] || m[3] || '').trim();
    if (!raw || isRut(line.slice(Math.max(0, m.index - 2), m.index + m[0].length + 3))) continue;
    const v = Math.abs(parseAmount(raw.replace(/\s/g, '.')));
    if (!(v >= 10 && v < 1e8)) continue;
    out.push({ value: Math.round(v), sign: sign ? (sign === '+' ? '+' : '-') : '', raw: m[0], hasPeso: /[$S]/.test(m[0]) });
  }
  // Si hay montos con "$", se ignoran los números sueltos (suelen ser números de operación)
  return out.some(a => a.hasPeso) ? out.filter(a => a.hasPeso) : out;
}
const shotClean = s => s.replace(/\b\d{1,2}:\d{2}(\s?(am|pm|hrs?))?\b/gi, ' ')       // horas
  .replace(/[|•·*_=~<>«»©®™“”"'`´^]+/g, ' ').replace(/\s[-–—]\s/g, ' ').replace(/\s+/g, ' ').replace(/^[\s\-–—.,:;]+|[\s\-–—.,:;]+$/g, '').trim();
/* ---------- Comprobantes (pago de servicio, compra, transferencia) ----------
   Son una sola operación escrita como "Etiqueta   Valor": se toma el monto pagado,
   a quién se le pagó (servicio, comercio, destinatario) y la fecha de la operación (no el vencimiento). */
const RC_AMT = /^(monto (pagado|transferido|total|de la compra|a pagar|abonado|recibido|cargado)|total (pagado|a pagar|cargado)|monto|importe|valor pagado)\b/;
const RC_NAME = /^(servicio|comercio|empresa|convenio|institucion|destinatario|nombre (del )?destinatario|beneficiario|nombre (del )?beneficiario|para|tienda|establecimiento|nombre (del )?comercio|remitente|nombre (del )?remitente|origen|nombre de origen|enviado por|glosa|descripcion|detalle|motivo)\b/;
const RC_DATE = /^(fecha y hora|fecha de (pago|operacion|transaccion|transferencia|compra|abono)|fecha)\b(?! de vencimiento)/;
const RC_HINT = /\b(comprobante|n ?° ?(de )?operacion|numero de operacion|codigo (de )?autorizacion|n ?° ?transaccion|operacion realizada|transferencia exitosa|pago exitoso|compra exitosa|voucher)\b/;
const RC_SKIP_NAME = /^(cuenta|cuentarut|cuenta rut|cuenta vista|cuenta corriente|tarjeta|n\b|\*)/;
function parseReceipt(lines) {
  const L = lines.map(l => ({ raw: l, n: norm(l).replace(/^[^a-z0-9ñ]+/, '') }));
  const valueOf = (i, re) => {
    // Valor en la misma línea (después de la etiqueta) o en la siguiente
    const m = L[i].n.match(re);
    const cut = L[i].raw.replace(/^[^A-Za-zÁÉÍÓÚÑáéíóúñ0-9]+/, '');
    let v = cut.slice(m[0].length).replace(/^[\s:.\-–]+/, '').trim();
    if (!v && L[i + 1]) v = L[i + 1].raw.trim();
    return v;
  };
  let amount = null, name = null, date = null, labels = 0;
  for (let i = 0; i < L.length; i++) {
    const n = L[i].n;
    if (/vencimiento/.test(n)) continue;
    if (amount == null && RC_AMT.test(n)) {
      const a = shotAmounts(valueOf(i, RC_AMT));
      if (a.length) { amount = a[0].value; labels++; continue; }
    }
    if (!name && RC_NAME.test(n)) {
      const v = shotClean(valueOf(i, RC_NAME));
      if (v.length >= 2 && /[a-záéíóúñ]{2}/i.test(v) && !RC_SKIP_NAME.test(norm(v))) { name = v; labels++; continue; }
    }
    if (!date && RC_DATE.test(n)) {
      const d = shotDate(valueOf(i, RC_DATE));
      if (d) { date = d.date; labels++; }
    }
  }
  const all = norm(lines.join(' '));
  if (amount == null || !(labels >= 2 || RC_HINT.test(all))) return null;
  const incoming = /\b(recibiste|te transfirio|transferencia recibida|abono recibido|deposito recibido|remitente|nombre de origen|enviado por)\b/.test(all);
  const kind = /pago de (servicio|cuenta)|pago de cuentas|servicio/.test(all) ? 'servicio' : /transferencia/.test(all) ? 'transfer' : 'compra';
  const desc = (name || (kind === 'servicio' ? 'Pago de servicio' : kind === 'transfer' ? 'Transferencia' : 'Compra')).slice(0, 60);
  return { on: true, desc, amount, date: date || todayISO(), type: incoming ? 'ingreso' : 'gasto', receipt: true };
}

function parseShotLines(lines) {
  // ¿Es un comprobante de una sola operación? Entonces es UN movimiento, no una lista
  const rc = parseReceipt(lines);
  if (rc) {
    rc.dup = state.txns.some(t => t.type === rc.type && t.amount === rc.amount && Math.abs(daysBetween(t.date, rc.date)) <= 1);
    if (rc.dup) rc.on = false;
    return [rc];
  }
  const items = [];
  let curDate = null, pending = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const amts = shotAmounts(line);
    let rest = line;
    for (const a of amts) rest = rest.replace(a.raw, ' ');
    const d = shotDate(rest);
    if (d) rest = rest.replace(new RegExp(d.raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), ' ');
    rest = shotClean(rest);
    const n = norm(line);
    if (!amts.length) {
      if (d) curDate = d.date;
      if (SHOT_SKIP_RE.test(n)) { pending = []; continue; }
      if (rest.length >= 2 && /[a-záéíóúñ]{2}/i.test(rest) && !(d && rest.length < 4)) pending = [...pending, rest].slice(-2);
      continue;
    }
    if (SHOT_SKIP_RE.test(n)) { pending = []; continue; }
    const a = amts[amts.length - 1];   // el monto suele ir a la derecha
    let desc = rest.length >= 3 && /[a-záéíóúñ]{2}/i.test(rest) ? rest : '';
    if (!desc || SHOT_GENERIC_RE.test(norm(desc))) desc = [...pending, desc].filter(Boolean).join(' · ');
    let date = d?.date || null;
    // La fecha a veces viene en la línea siguiente ("Uber / $5.000 / 12 dic")
    if (!date && lines[i + 1] && !shotAmounts(lines[i + 1]).length) {
      const nd = shotDate(lines[i + 1]);
      if (nd && shotClean(lines[i + 1].replace(new RegExp(nd.raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), ' ')).length < 12) { date = nd.date; i++; }
    }
    date = date || curDate || todayISO();
    const ctx = norm(desc + ' ' + line);
    const type = a.sign === '+' ? 'ingreso' : a.sign === '-' ? 'gasto' : SHOT_IN_RE.test(ctx) ? 'ingreso' : 'gasto';
    desc = (desc || 'Movimiento').slice(0, 60);
    items.push({ on: true, desc, amount: a.value, date, type });
    pending = [];
  }
  // Marca los que ya parecen estar en Lukas (mismo monto y tipo, ±1 día)
  for (const it of items) {
    it.dup = state.txns.some(t => t.type === it.type && t.amount === it.amount && Math.abs(daysBetween(t.date, it.date)) <= 1);
    if (it.dup) it.on = false;
  }
  return items;
}
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);

/* ---------- Revisar y agregar ---------- */
function openShotReview() {
  $('#srAcc').innerHTML = accountOptions(state.lastImportAccount || state.accounts[0].id);
  $('#srAccWrap').hidden = state.accounts.length < 2;
  $('#srRawWrap').open = !shotItems.length;
  renderShotReview();
  $('#shotReview').showModal();
}
function renderShotReview() {
  const on = shotItems.filter(i => i.on);
  $('#srCount').textContent = shotItems.length === 1 && shotItems[0].receipt
    ? 'Lukas leyó un comprobante: es un solo movimiento. Revisa que esté bien.'
    : shotItems.length
    ? `Lukas encontró ${shotItems.length} ${shotItems.length === 1 ? 'movimiento' : 'movimientos'}. Revisa y corrige lo que haga falta.`
    : 'No encontramos montos en el recuadro. Prueba marcando solo la lista de movimientos.';
  $('#srList').innerHTML = shotItems.map((it, i) => {
    const c = catById(categorize(it.desc, it.type));
    return `<div class="sr-item ${it.on ? '' : 'off'}" data-sr="${i}">
      <label class="sr-check"><input type="checkbox" data-sr-on ${it.on ? 'checked' : ''}></label>
      <div class="grow">
        <input type="text" class="sr-desc" data-sr-f="desc" value="${esc(it.desc)}" aria-label="Descripción">
        <div class="sr-row">
          <button type="button" class="sr-type ${it.type}" data-sr-type>${it.type === 'gasto' ? 'Gasto' : 'Ingreso'}</button>
          <input type="text" inputmode="numeric" class="sr-amt" data-sr-f="amount" value="${money(it.amount)}" aria-label="Monto">
          <input type="date" class="sr-date" data-sr-f="date" value="${esc(it.date)}" aria-label="Fecha">
        </div>
        <span class="sr-cat">${esc(c.emoji)} ${esc(c.name)}${it.dup ? ' · <b>posible repetido</b>' : ''}</span>
      </div>
    </div>`;
  }).join('');
  $('#srSave').textContent = on.length ? `Agregar ${on.length}` : 'Agregar';
  $('#srSave').disabled = !on.length;
}
function saveShot() {
  const list = shotItems.filter(i => i.on && i.amount > 0 && i.date);
  if (!list.length) return;
  const account = state.accounts.some(a => a.id === $('#srAcc').value) ? $('#srAcc').value : state.accounts[0].id;
  state.lastImportAccount = account;
  const now = Date.now();
  list.forEach((it, n) => state.txns.push({ id: uid() + n, date: it.date, amount: it.amount, type: it.type, cat: categorize(it.desc, it.type),
    desc: it.desc, account, src: 'captura', created: now }));
  applyInternalRules();
  save();
  $('#shotReview').close();
  const latest = list.reduce((a, b) => a.date > b.date ? a : b).date;
  currentMonth = monthOf(latest);
  toast(`${list.length} ${list.length === 1 ? 'movimiento agregado' : 'movimientos agregados'} desde la captura`);
  showView('movs');
}
function bindShot() {
  bindShotStage();
  $('#shotFile').addEventListener('change', e => loadShot(e.target.files[0]));
  $('#shotImg').addEventListener('load', () => drawShotSel());
  $('#shotAll').addEventListener('click', () => { shotSel = null; drawShotSel(); });
  $('#shotOther').addEventListener('click', openShotPicker);
  $('#shotCancel').addEventListener('click', () => $('#shotDialog').close());
  $('#shotRead').addEventListener('click', readShot);
  $('#srBack').addEventListener('click', () => { $('#shotReview').close(); $('#shotDialog').showModal(); requestAnimationFrame(drawShotSel); });
  $('#srSave').addEventListener('click', saveShot);
  $('#srList').addEventListener('change', e => {
    const row = e.target.closest('[data-sr]'); if (!row) return;
    const it = shotItems[+row.dataset.sr];
    if (e.target.matches('[data-sr-on]')) it.on = e.target.checked;
    const f = e.target.dataset.srF;
    if (f === 'desc') it.desc = e.target.value.trim() || 'Movimiento';
    if (f === 'amount') it.amount = digits(e.target.value);
    if (f === 'date' && e.target.value) it.date = e.target.value;
    renderShotReview();
  });
  $('#srList').addEventListener('input', e => {
    if (e.target.dataset.srF === 'amount') { const n = digits(e.target.value); e.target.value = n ? money(n) : ''; }
  });
  $('#srList').addEventListener('click', e => {
    const b = e.target.closest('[data-sr-type]'); if (!b) return;
    const it = shotItems[+b.closest('[data-sr]').dataset.sr];
    it.type = it.type === 'gasto' ? 'ingreso' : 'gasto';
    renderShotReview();
  });
}

/* =========================================================
   ÍCONOS (reemplazan emojis en la interfaz)
   ========================================================= */
const ICONS = new Set(['repeat', 'piggy', 'users', 'card', 'alert', 'check', 'spark', 'trend', 'calendar', 'bell', 'lock', 'folder', 'bulb',
  'briefcase', 'target', 'wallet', 'chart', 'trash', 'arrow', 'coins', 'inbox', 'plus', 'upload', 'phone', 'info', 'down', 'scan']);
const icon = name => `<svg class="i"><use href="#i-${name}"/></svg>`;
// Un ícono de la lista o, si no está, el texto tal cual (emoji de una categoría)
const icoHtml = v => ICONS.has(v) ? icon(v) : esc(v);
const round1000 = n => Math.max(0, Math.round(n / 1000) * 1000);
const ceil1000 = n => Math.max(0, Math.ceil(n / 1000) * 1000);

/* =========================================================
   SUELDO: sí / no, monto y día → se anota solo cada mes
   state.salary = { has, amount, day, account, auto, since }
   ========================================================= */
const sueldoCat = () => (catsOf('ingreso').find(c => c.id === 'sueldo') || catsOf('ingreso')[0])?.id;
const isSalaryTxn = t => t.type === 'ingreso' && (t.salaryAuto || t.cat === 'sueldo');
function autoAddSalary() {
  const s = state.salary;
  if (!s || !s.has || !s.auto || !s.amount) return 0;
  const today = todayISO(), mk = monthOf(today);
  const date = `${mk}-${pad(Math.min(s.day || 1, daysInMonth(mk)))}`;
  if (date > today || (s.since && mk < s.since)) return 0;
  if (txnsOfMonthAll(mk).some(isSalaryTxn)) return 0;   // ya está (anotado o importado)
  state.txns.push({ id: uid(), date, amount: s.amount, type: 'ingreso', cat: sueldoCat(), desc: 'Sueldo', account: s.account || state.accounts[0].id,
    src: 'sueldo', salaryAuto: true, created: Date.now() });
  save();
  return 1;
}
// Si después importas la cartola con el sueldo real, se quita el que Lukas anotó solo ese mes
function reconcileSalary() {
  const autos = state.txns.filter(t => t.salaryAuto);
  let n = 0;
  for (const a of autos) {
    const real = state.txns.some(t => t !== a && !t.salaryAuto && t.type === 'ingreso' && monthOf(t.date) === monthOf(a.date)
      && (t.cat === 'sueldo' || Math.abs(t.amount - a.amount) <= a.amount * 0.15));
    if (real) { state.txns = state.txns.filter(t => t !== a); n++; }
  }
  if (n) save();
  return n;
}
// Sueldo regular detectado en tus movimientos (al menos 2 meses parecidos)
function detectSalary() {
  const cur = monthOf(todayISO());
  const byKey = new Map();
  for (const t of state.txns) {
    if (t.type !== 'ingreso' || t.internal || t.salaryAuto || t.amount < 100000) continue;
    const mk = monthOf(t.date); if (mk > cur || mk < shiftMonth(cur, -6)) continue;
    const key = t.cat === 'sueldo' ? '§sueldo' : fixedKey(t.desc);
    if (!key) continue;
    const g = byKey.get(key) || new Map();
    const m = g.get(mk) || { amount: 0, day: +t.date.slice(8) };
    m.amount += t.amount; g.set(mk, m); byKey.set(key, g);
  }
  let best = null;
  for (const [key, months] of byKey) {
    if (months.size < 2) continue;
    const vals = [...months.values()].map(m => m.amount).sort((a, b) => a - b);
    const med = vals[Math.floor(vals.length / 2)];
    const regular = vals.filter(v => Math.abs(v - med) <= med * 0.25).length;
    if (regular < 2) continue;
    const days = [...months.values()].map(m => m.day).sort((a, b) => a - b);
    const cand = { amount: round1000(med), day: days[Math.floor(days.length / 2)], months: regular, isSueldo: key === '§sueldo' };
    if (!best || cand.isSueldo > best.isSueldo || (cand.isSueldo === best.isSueldo && cand.amount > best.amount)) best = cand;
  }
  return best;
}
// Lo que Lukas usa como "tu sueldo" para los cálculos
function salaryBase() {
  const s = state.salary;
  if (s?.has && s.amount) return { amount: s.amount, day: s.day, source: 'config' };
  const d = detectSalary();
  return d ? { amount: d.amount, day: d.day, source: 'detected', months: d.months } : null;
}
function salarySummaryText() {
  const s = state.salary;
  if (s?.has && s.amount) return `${money(s.amount)} el día ${s.day} de cada mes${s.auto ? ' · se anota solo' : ''}`;
  if (s && s.has === false) return 'Sin sueldo fijo. Lukas calcula tus ahorros con lo que te entra.';
  const d = detectSalary();
  return d ? `Lukas detectó un ingreso regular de unos ${money(d.amount)} (${d.months} meses). Confírmalo para que se anote solo.`
           : 'Dile a Lukas cuánto y qué día te pagan para anotarlo solo cada mes.';
}
let slHas = true;
function openSalary() {
  const s = state.salary || {}, d = detectSalary();
  slHas = s.has !== false;
  $('#slAmount').value = s.amount ? money(s.amount) : d ? money(d.amount) : '';
  $('#slDay').value = s.day || d?.day || '';
  $('#slAuto').checked = s.auto !== false;
  $('#slAcc').innerHTML = accountOptions(s.account || state.accounts[0].id);
  $('#slAccWrap').hidden = state.accounts.length < 2;
  $('#slDetected').hidden = !(d && !s.amount);
  if (d) $('#slDetected').innerHTML = `${icon('spark')}<span>Vimos un ingreso de unos <b>${money(d.amount)}</b> cerca del día <b>${d.day}</b> en ${d.months} meses. Lo dejamos listo; solo confirma.</span>`;
  updateSalaryForm();
  $('#salaryDialog').showModal();
}
function updateSalaryForm() {
  $$('#slHas button').forEach(b => b.classList.toggle('active', (b.dataset.has === '1') === slHas));
  $('#slFields').hidden = !slHas;
  $('#slNoText').hidden = slHas;
}
function saveSalary() {
  if (!slHas) {
    state.salary = { has: false };
    save(); $('#salaryDialog').close(); render(); toast('Listo: sin sueldo fijo'); return;
  }
  const amount = digits($('#slAmount').value), day = Math.min(31, Math.max(1, digits($('#slDay').value) || 0));
  if (!amount || !digits($('#slDay').value)) { toast('Escribe cuánto recibes y qué día'); return; }
  const prev = state.salary || {};
  state.salary = { has: true, amount, day, account: state.accounts.length > 1 ? $('#slAcc').value : state.accounts[0].id,
    auto: $('#slAuto').checked, since: prev.since || monthOf(todayISO()) };
  // Cambió el monto: actualiza el sueldo que Lukas anotó solo este mes (si existe)
  const mk = monthOf(todayISO());
  state.txns.forEach(t => { if (t.salaryAuto && monthOf(t.date) === mk) { t.amount = amount; t.date = `${mk}-${pad(Math.min(day, daysInMonth(mk)))}`; } });
  save();
  const added = autoAddSalary();
  $('#salaryDialog').close(); render();
  toast(added ? `Sueldo guardado y anotado en ${MONTHS[+mk.slice(5) - 1]}` : 'Sueldo guardado: se anotará solo cada mes');
}

/* =========================================================
   AHORROS: plan inteligente, % del sueldo, cuotas por ahorro
   ========================================================= */
// Gasto promedio de los últimos meses completos con datos
function avgMonthlySpent() {
  const cur = monthOf(todayISO()); const vals = [];
  for (let i = 1; i <= 6 && vals.length < 3; i++) { const m = shiftMonth(cur, -i); if (monthHasData(m)) vals.push(totals(m).spent); }
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
}
// Ahorrado en un mes: movimientos marcados como ahorro + abonos hechos ese mes
const savedThisMonth = (mk = monthOf(todayISO())) => savedInMonth(mk) +
  state.goals.reduce((a, g) => a + (g.moves || []).filter(m => monthOf(m.date) === mk).reduce((s, m) => s + m.amount, 0), 0);
const totalSaved = () => state.goals.reduce((a, g) => a + goalSaved(g), 0);
const FIT = { comodo: 'Cómodo', justo: 'Justo', exigente: 'Exigente' };
function fitOf(amount, inc, capacity) {
  if (capacity > 0) return amount <= capacity * 0.6 ? 'comodo' : amount <= capacity ? 'justo' : 'exigente';
  return amount <= inc * 0.1 ? 'comodo' : amount <= inc * 0.2 ? 'justo' : 'exigente';
}
function savingsPlan() {
  const base = salaryBase();
  if (!base) return null;
  const inc = base.amount, spend = avgMonthlySpent();
  const capacity = spend ? inc - spend : 0;
  const plans = [['suave', 'Suave', 0.1], ['equilibrado', 'Equilibrado', 0.2], ['ambicioso', 'Ambicioso', 0.3]]
    .map(([id, name, pct]) => { const amount = round1000(inc * pct); return { id, name, pct, amount, fit: fitOf(amount, inc, capacity) }; });
  const rec = plans.filter(p => p.fit === 'comodo').pop() || plans.find(p => p.fit === 'justo') || plans[0];
  const pct = state.savePlan?.pct ?? rec.pct;
  return { base, inc, spend, capacity, plans, rec, pct, amount: round1000(inc * pct) };
}
// Opciones de cuotas para llegar a un ahorro, acomodadas a tu sueldo
function goalOptionsFor(g, plan) {
  const left = Math.max(0, g.target - goalSaved(g));
  if (!left) return [];
  const opts = [3, 6, 9, 12, 18, 24, 36].map(n => ({ n, amount: ceil1000(left / n) }));
  if (!plan) return opts.filter(o => [3, 6, 12].includes(o.n));
  const fit = o => fitOf(o.amount, plan.inc, plan.capacity);
  // Lo más rápido que siga siendo cómodo, uno justo y uno más holgado
  const comodos = opts.filter(o => fit(o) === 'comodo');
  const pick = [opts.filter(o => fit(o) === 'justo').shift() || opts[0], comodos[0], comodos[2] || comodos[1] || opts[opts.length - 1]]
    .filter(Boolean).filter((o, i, a) => a.findIndex(x => x.n === o.n) === i).sort((a, b) => a.n - b.n);
  return pick.slice(0, 3).map(o => ({ ...o, fit: fit(o) }));
}
function goalPace(g) {
  const left = Math.max(0, g.target - goalSaved(g));
  if (!g.target) return g.monthly ? `Plan: ${money(g.monthly)} al mes` : '';
  if (!left) return '';
  if (g.monthly) return `Plan: ${money(g.monthly)} al mes · llegas en ${monthYear(shiftMonth(monthOf(todayISO()), Math.ceil(left / g.monthly) - 1))}`;
  if (!g.deadline) return '';
  const days = daysUntil(g.deadline);
  if (days <= 0) return `La fecha ya pasó · faltan ${money(left)}`;
  const months = Math.max(1, days / 30.4);
  return `Guarda ${money(ceil1000(left / months))} al mes para llegar el ${fmtDate(g.deadline)}`;
}
let svPct = null;          // % elegido en el control (antes de guardar)
let glOpen = null;         // ahorro con las opciones de cuotas abiertas
function renderSavePlan() {
  const plan = savingsPlan();
  const mk = monthOf(todayISO());
  const saved = savedThisMonth(mk);
  $('#svTotal').innerHTML = `<span>Tienes ahorrado</span><b>${money(totalSaved())}</b>${saved ? `<em>+${money(saved)} este mes</em>` : ''}`;
  if (!plan) {
    $('#svPlan').innerHTML = `<div class="sv-card">
      <div class="sv-head">${icon('briefcase')}<div><b>Activa tu plan de ahorro</b><span>Cuéntale a Lukas tu sueldo y te dirá cuánto ahorrar cada mes, sin ahogarte.</span></div></div>
      <button type="button" class="btn primary block" data-open-salary>Configurar sueldo</button></div>`;
    return;
  }
  if (svPct === null) svPct = Math.round(plan.pct * 100);
  const amount = round1000(plan.inc * svPct / 100);
  const fit = fitOf(amount, plan.inc, plan.capacity);
  const goalMonthly = state.goals.reduce((a, g) => a + (g.monthly || 0), 0);
  const target = round1000(plan.inc * plan.pct);
  const progress = target ? Math.min(100, saved / target * 100) : 0;
  $('#svPlan').innerHTML = `<div class="sv-card">
    <div class="sv-head">${icon('spark')}<div>
      <b>Tu plan: ${money(target)} al mes</b>
      <span>${plan.base.source === 'detected' ? `Sueldo regular detectado: ${money(plan.inc)}` : `Sueldo: ${money(plan.inc)}`}${plan.spend ? ` · gastas en promedio ${money(plan.spend)}` : ''}</span>
    </div></div>
    <div class="sv-month"><div class="row between"><span>Este mes</span><b>${money(saved)} de ${money(target)}</b></div>
      <div class="track"><div class="fill" style="width:${progress}%"></div></div>
      <small>${saved >= target ? '¡Cumpliste tu plan de este mes!' : `Te faltan ${money(target - saved)} para cumplirlo`}</small></div>
    <div class="sv-plans">${plan.plans.map(p => `
      <button type="button" class="sv-plan ${Math.round(p.pct * 100) === svPct ? 'active' : ''}" data-sv-pct="${Math.round(p.pct * 100)}">
        <span>${p.name}${p.id === plan.rec.id ? '<i>Recomendado</i>' : ''}</span><b>${Math.round(p.pct * 100)}%</b><em>${money(p.amount)}</em><small class="fit ${p.fit}">${FIT[p.fit]}</small>
      </button>`).join('')}</div>
    <div class="sv-slider">
      <div class="row between"><span>Ahorrar el</span><b><span id="svPctLbl">${svPct}</span>% de tu sueldo</b></div>
      <input type="range" id="svRange" min="1" max="50" step="1" value="${svPct}" style="--p:${(svPct - 1) / 49 * 100}%">
      <div class="row between sv-amt"><b id="svAmt">${money(amount)}</b><small class="fit ${fit}" id="svFit">${FIT[fit]}</small></div>
    </div>
    <div class="sv-to"><label>Mandarlo a<select id="svGoal">${state.goals.map(g => `<option value="${esc(g.id)}">${esc(g.emoji || '🎯')} ${esc(g.name)}</option>`).join('')}<option value="__new">Ahorro general (nuevo)</option></select></label></div>
    <div class="row">
      <button type="button" class="btn grow" id="svSavePlan">Usar como mi plan</button>
      <button type="button" class="btn primary grow" id="svSendNow">Ahorrar ${money(amount)}</button>
    </div>
    <p class="muted small" style="margin:8px 0 0">"Ahorrar" lo descuenta de tu disponible del mes y lo suma a tus ahorros.${goalMonthly ? ` Tus ahorros con plan piden ${money(goalMonthly)} al mes.` : ''}</p>
  </div>`;
}
function updateSvSlider(v) {
  const plan = savingsPlan(); if (!plan) return;
  svPct = v;
  const amount = round1000(plan.inc * v / 100), fit = fitOf(amount, plan.inc, plan.capacity);
  $('#svPctLbl').textContent = v;
  $('#svAmt').textContent = money(amount);
  $('#svFit').textContent = FIT[fit]; $('#svFit').className = 'fit ' + fit;
  $('#svSendNow').textContent = `Ahorrar ${money(amount)}`;
  $$('.sv-plan').forEach(b => b.classList.toggle('active', +b.dataset.svPct === v));
  $('#svRange').style.setProperty('--p', `${(v - 1) / 49 * 100}%`);
}
// Manda un monto a un ahorro: queda como movimiento "ahorro" (sale del disponible del mes)
function sendToSavings(amount, goalId, desc) {
  let g = state.goals.find(x => x.id === goalId);
  if (!g) {
    g = state.goals.find(x => x.general) || { id: 'gl_' + uid(), name: 'Ahorro general', emoji: '🏦', target: 0, general: true, moves: [], created: todayISO() };
    if (!state.goals.includes(g)) state.goals.push(g);
  }
  state.txns.push({ id: uid(), date: todayISO(), amount, type: 'gasto', cat: otrosId() || catsOf('gasto')[0].id, desc: desc || `Ahorro para ${g.name}`,
    account: state.salary?.account || state.accounts[0].id, goalId: g.id, src: 'ahorro', created: Date.now() });
  save();
  return g;
}
function renderGoals() {
  renderSavePlan();
  const plan = savingsPlan();
  $('#glList').innerHTML = state.goals.length ? state.goals.map(g => {
    const s = goalSaved(g), open = !g.target, p = open ? 0 : Math.min(100, s / g.target * 100), done = !open && s >= g.target;
    const opts = !done && !open ? goalOptionsFor(g, plan) : [];
    return `<div class="goal-item ${done ? 'done' : ''}" data-goal="${esc(g.id)}">
      <div class="gl-head"><span class="gl-emo">${esc(g.emoji || '🎯')}</span>
        <div class="grow"><b>${esc(g.name)}</b><span>${open ? `${money(s)} ahorrados · sin meta fija` : `${money(s)} de ${money(g.target)}`}${done ? ' · ¡Lograda!' : ''}</span></div>
        ${open ? '' : `<span class="gl-pct">${Math.floor(p)}%</span>`}</div>
      ${open ? '' : `<div class="track"><div class="fill" style="width:${p}%"></div></div>`}
      ${!done ? `<p class="muted small" style="margin:6px 0 0">${esc(goalPace(g) || (open ? 'Abona cuando quieras' : `Te faltan ${money(g.target - s)}`))}</p>` : ''}
      ${opts.length ? `<button type="button" class="gl-plan-btn" data-goal-plans>${glOpen === g.id ? 'Ocultar cuotas' : g.monthly ? 'Cambiar cuota mensual' : '¿En cuántas cuotas llego?'}</button>
        ${glOpen === g.id ? `<div class="gl-opts">${opts.map(o => `<button type="button" class="gl-opt ${g.monthly === o.amount ? 'active' : ''}" data-goal-pick="${o.amount}">
          <b>${money(o.amount)}<small>/mes</small></b><span>${o.n} meses · hasta ${monthYear(shiftMonth(monthOf(todayISO()), o.n - 1))}</span>${o.fit ? `<small class="fit ${o.fit}">${FIT[o.fit]}</small>` : ''}</button>`).join('')}</div>` : ''}` : ''}
      <div class="row" style="margin-top:10px">
        <button type="button" class="btn small primary grow" data-goal-add>Abonar${g.monthly ? ` ${money(g.monthly)}` : ''}</button>
        <button type="button" class="btn small grow" data-goal-sub ${s ? '' : 'disabled'}>Sacar</button>
        <button type="button" class="x-btn" data-goal-del aria-label="Eliminar ahorro">✕</button>
      </div>
    </div>`;
  }).join('') : `<div class="empty"><span class="big">${icon('piggy')}</span>Crea tu primer ahorro: vacaciones, un celular nuevo, un fondo de emergencia…</div>`;
  // Atajos para crear un ahorro
  const spend = avgMonthlySpent() || (plan ? plan.inc * 0.7 : 0);
  const presets = [['🛟', 'Fondo de emergencia', spend ? round1000(spend * 3) : 0], ['✈️', 'Vacaciones', 0], ['📱', 'Celular nuevo', 0], ['🎓', 'Estudios', 0], ['🚗', 'Auto', 0]]
    .filter(([, n]) => !state.goals.some(g => norm(g.name) === norm(n)));
  $('#glPresets').innerHTML = presets.map(([e, n, t]) => `<button type="button" data-preset="${esc(n)}" data-emoji="${e}" data-target="${t}">${e} ${esc(n)}</button>`).join('');
}
function goalsSummary() {
  if (!state.goals.length) { const p = savingsPlan(); return p ? `Plan ${money(p.amount)}` : 'Crear'; }
  return money(totalSaved());
}

/* =========================================================
   TUTORIAL de bienvenida + MINI TUTORIALES por sección
   (cada sección/función nueva debe traer su mini tutorial)
   ========================================================= */
const TOUR_KEY = 'lukas:tour';
const COACH_KEY = 'lukas:coach';
const TOUR = [
  { art: 'logo', title: 'Bienvenido a Lukas', text: 'Tu dinero, claro y bajo control. Te muestro lo esencial en menos de un minuto.', extra: 'name' },
  { art: 'plus', title: 'Anota en un toque', text: 'Con el botón + registras un gasto o un ingreso: escribe el monto, elige la categoría y listo.' },
  { art: 'upload', title: 'O importa tu cartola', text: 'Carga el PDF, Excel o CSV de tu banco y Lukas ordena todos tus movimientos por categoría.' },
  { art: 'briefcase', title: 'Tu sueldo, automático', text: 'Dile cuánto y qué día te pagan, y Lukas lo anotará solo cada mes.', extra: 'salary' },
  { art: 'piggy', title: 'Ahorra con inteligencia', text: 'Lukas aprende de tus ingresos, te sugiere cuánto ahorrar y en cuántas cuotas llegar a cada meta. También te recuerda ahorrar cuando te entra dinero.' },
  { art: 'lock', title: 'Privado de verdad', text: 'Todo se guarda solo en tu teléfono. Nadie más puede verlo. Cuando entres a una sección por primera vez, te explicaré para qué sirve.' },
];
let tourIdx = 0;
const tourDone = () => { try { return localStorage.getItem(TOUR_KEY) === '1'; } catch { return true; } };
function renderTour() {
  const s = TOUR[tourIdx];
  const art = s.art === 'logo'
    ? '<img src="icons/icon.svg" alt="" width="84" height="84">'
    : `<div class="tour-ico">${icon(s.art)}</div>`;
  $('#tourArt').innerHTML = art;
  $('#tourStep').textContent = `${tourIdx + 1} de ${TOUR.length}`;
  $('#tourTitle').textContent = s.title;
  $('#tourText').textContent = s.text;
  const sal = state.salary || {}, det = detectSalary();
  $('#tourExtra').innerHTML = s.extra === 'name'
    ? `<label>¿Cómo te llamamos? (opcional)<input type="text" id="tourName" maxlength="20" placeholder="Tu nombre o alias" value="${esc(state.profileName || '')}" autocomplete="off"></label>`
    : s.extra === 'salary'
      ? `<div class="row"><label class="grow">Sueldo líquido<input type="text" inputmode="numeric" id="tourSal" placeholder="$0" value="${sal.amount ? money(sal.amount) : det ? money(det.amount) : ''}" autocomplete="off"></label>
         <label style="width:96px">Día<input type="text" inputmode="numeric" id="tourDay" placeholder="1–31" value="${sal.day || det?.day || ''}" autocomplete="off"></label></div>
         <label class="check"><input type="checkbox" id="tourNoSal" ${sal.has === false ? 'checked' : ''}><span>No tengo sueldo fijo</span></label>`
      : '';
  $('#tourDots').innerHTML = TOUR.map((_, i) => `<i class="${i === tourIdx ? 'on' : ''}"></i>`).join('');
  $('#tourNext').textContent = tourIdx === TOUR.length - 1 ? 'Empezar' : 'Siguiente';
  $('#tourSkip').hidden = tourIdx === TOUR.length - 1;
  const card = $('#tourCard');
  card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
  const sa = $('#tourSal'); if (sa) sa.addEventListener('input', e => { const n = digits(e.target.value); e.target.value = n ? money(n) : ''; });
}
// Guarda lo que se escribió en el paso actual (nombre / sueldo)
function tourCollect() {
  const nm = $('#tourName');
  if (nm) { const v = nm.value.trim(); state.profileName = v || null; save(); }
  if ($('#tourSal')) {
    if ($('#tourNoSal').checked) { state.salary = { has: false }; save(); }
    else {
      const amount = digits($('#tourSal').value), day = digits($('#tourDay').value);
      if (amount && day) {
        state.salary = { has: true, amount, day: Math.min(31, Math.max(1, day)), account: state.accounts[0].id, auto: true, since: monthOf(todayISO()) };
        save(); autoAddSalary();
      }
    }
  }
}
function openTour() {
  tourIdx = 0; renderTour();
  $('#tour').hidden = false;
  document.documentElement.classList.add('modal-open');
  requestAnimationFrame(() => $('#tour').classList.add('show'));
}
function closeTour() {
  tourCollect();
  try { localStorage.setItem(TOUR_KEY, '1'); } catch {}
  $('#tour').classList.remove('show');
  setTimeout(() => { $('#tour').hidden = true; document.documentElement.classList.toggle('modal-open', $$('dialog').some(d => d.open)); render(); coach('view-' + currentView); }, 300);
}

// Mini tutoriales: aparecen la primera vez que abres cada sección
const COACH = {
  'view-inicio': { icon: 'wallet', title: 'Tu resumen', text: 'Toca el monto gastado para ver tus movimientos. Abajo tienes tus gastos fijos, ahorros y deudas, y recomendaciones según cómo gastas.' },
  'view-movs': { icon: 'inbox', title: 'Movimientos', text: 'Todo lo que entra y sale del mes. Busca, filtra por categoría o cuenta, y toca cualquier movimiento para editarlo o cambiar su categoría.' },
  'view-analisis': { icon: 'chart', title: 'Análisis', text: 'Mira en qué se va tu dinero: toca un color del gráfico para ver el detalle, revisa cada semana y compara con tu promedio.' },
  'view-ajustes': { icon: 'info', title: 'Ajustes', text: 'Aquí configuras tu sueldo, tus cuentas, categorías y presupuesto, importas cartolas y haces respaldos de tus datos.' },
  fixedDialog: { icon: 'repeat', title: 'Gastos fijos', text: 'Lo que pagas todos los meses (arriendo, planes, suscripciones) y tus compras en cuotas. Lukas te avisa antes de cada cobro y puede anotarlos solo.' },
  goalsDialog: { icon: 'piggy', title: 'Ahorros', text: 'Elige qué % de tu sueldo ahorrar y mándalo a tus ahorros con un toque. Crea varios ahorros y Lukas te propone en cuántas cuotas llegar a cada uno según tu sueldo.' },
  debtsDialog: { icon: 'users', title: 'Deudas', text: 'Anota lo que te deben y lo que debes. Con "Recordar" le mandas un mensaje amable a quien te debe.' },
  availDialog: { icon: 'wallet', title: 'Disponible del mes', text: 'Lo que te entró menos lo que gastaste y ahorraste. Toca cada fila para ver sus movimientos, o ajusta el monto si no calza con tu saldo real.' },
  organizeDialog: { icon: 'folder', title: 'Organizar gastos', text: 'Elige una categoría para cada comercio. Lukas la recordará y clasificará solo tus próximas cartolas.' },
  importDialog: { icon: 'upload', title: 'Importar cartola', text: 'Lukas detecta las columnas solo. Revisa la vista previa, elige de qué cuenta es la cartola y toca Importar. Los movimientos repetidos se omiten.' },
  txnDialog: { icon: 'plus', title: 'Nuevo movimiento', text: 'Escribe el monto y elige la categoría. Usa Cantidad si compraste varias unidades. Si es un ahorro, elígelo en "Va a un ahorro".' },
  shotDialog: { v: 2, icon: 'scan', title: 'Leer captura', text: 'Sirve con listas de movimientos y con comprobantes (pago de servicio, compra o transferencia). En una lista, marca solo los movimientos, sin el saldo. Un comprobante se lee como un solo movimiento: a quién pagaste, cuánto y cuándo. Todo se lee dentro de tu teléfono.' },
  shotReview: { icon: 'check', title: 'Revisa antes de agregar', text: 'Corrige el nombre, el monto o la fecha si algo se leyó mal. Toca Gasto/Ingreso para cambiar el tipo y desmarca lo que no quieras. Los que parecen repetidos vienen desmarcados.' },
  salaryDialog: { icon: 'briefcase', title: 'Tu sueldo', text: 'Con tu sueldo y día de pago, Lukas lo anota solo cada mes y calcula cuánto puedes ahorrar. Si importas la cartola con el sueldo real, no se duplica.' },
};
function coachSeen() { try { return new Set(JSON.parse(localStorage.getItem(COACH_KEY) || '[]')); } catch { return new Set(); } }
function coach(id) {
  const c = COACH[id];
  if (!c || !tourDone() || !$('#tour').hidden) return;
  const seen = coachSeen();
  const key = c.v ? `${id}:v${c.v}` : id;   // v: versión del mini tutorial (se vuelve a mostrar si la función cambió)
  if (seen.has(key)) return;
  const host = $('#' + id);
  if (!host || host.querySelector('.coach')) return;
  const el = document.createElement('div');
  el.className = 'coach';
  el.innerHTML = `<div class="coach-ico">${icon(c.icon)}</div><div class="grow"><b>${esc(c.title)}</b><p>${esc(c.text)}</p>
    <button type="button" class="btn small primary" data-coach-ok>Entendido</button></div>`;
  el.querySelector('[data-coach-ok]').addEventListener('click', e => {
    e.stopPropagation();
    seen.add(key); try { localStorage.setItem(COACH_KEY, JSON.stringify([...seen])); } catch {}
    el.classList.add('out'); setTimeout(() => el.remove(), 260);
  });
  if (host.tagName === 'DIALOG') {
    const anchor = host.querySelector('.dlg-head, h3');
    anchor ? anchor.after(el) : host.prepend(el);
  } else host.prepend(el);
}

/* ---------- Saludo según la hora: mañana (5–12), tarde (12–20), noche (20–5) ---------- */
const GREET_ICONS = {
  dia: '<svg class="gr-ico dia" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity=".25"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6L6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>',
  tarde: '<svg class="gr-ico tarde" viewBox="0 0 24 24"><path d="M6.5 16a5.5 5.5 0 0 1 11 0z" fill="currentColor" fill-opacity=".25"/><path d="M6.5 16a5.5 5.5 0 0 1 11 0M2.5 16h19M5 20h14M12 4.5v2.5M4.9 8.9l1.6 1.6M19.1 8.9l-1.6 1.6"/></svg>',
  noche: '<svg class="gr-ico noche" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="currentColor" fill-opacity=".25"/><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z" fill="currentColor" stroke="none"/></svg>',
};
function updateGreeting() {
  const h = new Date().getHours();
  const k = h >= 5 && h < 12 ? 'dia' : h >= 12 && h < 20 ? 'tarde' : 'noche';
  const el = $('#greeting');
  if (el.dataset.k === k) return;
  el.dataset.k = k;
  el.innerHTML = `${{ dia: 'Buenos días', tarde: 'Buenas tardes', noche: 'Buenas noches' }[k]} ${GREET_ICONS[k]}`;
}

/* ---------- Número que sube animado (monto principal) ---------- */
function countUp(el, value) {
  const from = +(el.dataset.v || 0);
  el.dataset.v = value;
  if (from === value || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = money(value); return; }
  const t0 = performance.now(), dur = 650;
  cancelAnimationFrame(el._raf);
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = money(from + (value - from) * e);
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

/* ---------- Accesos en Inicio (Fijos / Metas / Deudas) ---------- */
function renderTools() {
  $('#toolFixed').textContent = fixedSummary();
  $('#toolGoals').textContent = goalsSummary();
  $('#toolDebts').textContent = debtsSummary();
}

/* ---------- Eventos ---------- */
function bind() {
  $('#monthLabel').addEventListener('click', openMonthPicker);
  // Por semana: tocar una semana la despliega; tocar un gasto lo abre para editar
  $('#weekBars').addEventListener('click', e => {
    const tx = e.target.closest('[data-txn]');
    if (tx) { openTxn(tx.dataset.txn); return; }
    const wk = e.target.closest('[data-week]');
    if (!wk) return;
    openWeek = openWeek === wk.dataset.week ? null : wk.dataset.week;
    renderWeekBars();
  });
  // ---- Montos con formato $ en los formularios nuevos ----
  ['#fxAmount', '#glTarget', '#dbAmount'].forEach(id => $(id).addEventListener('input', e => {
    const n = digits(e.target.value); e.target.value = n ? money(n) : '';
  }));
  // Cuotas: mostrar campos y actualizar la vista previa
  ['#fxIsCuota', '#fxTotalCuotas', '#fxCuotaNow', '#fxAmount'].forEach(id => $(id).addEventListener('input', updateFxForm));
  $('#fxIsCuota').addEventListener('change', updateFxForm);
  bindShot();   // leer capturas de pantalla
  $('#fxAcc').addEventListener('change', e => handleNewAccountSelect(e.target));
  // ---- Abrir / cerrar ventanas ----
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-fixed]')) { renderFixed(); $('#fixedDialog').showModal(); }
    else if (e.target.closest('[data-open-goals]')) {
      if ($('#goalsDialog').open) return;
      svPct = null; glOpen = null; renderGoals(); $('#goalsDialog').showModal();
    }
    else if (e.target.closest('[data-open-shot]')) { if ($('#txnDialog').open) $('#txnDialog').close(); openShotPicker(); }
    else if (e.target.closest('[data-open-salary]')) { if ($('#goalsDialog').open) $('#goalsDialog').close(); openSalary(); }
    else if (e.target.closest('[data-open-debts]')) { renderDebts(); $('#debtsDialog').showModal(); }
    const close = e.target.closest('[data-close-dialog]');
    if (close) { close.closest('dialog').close(); render(); }
  });

  // ---- 1) Cuentas ----
  $('#addAcc').addEventListener('click', () => {
    const a = addAccount(prompt('Nombre de la cuenta (ej: Mercado Pago, CuentaRUT, Tarjeta, Efectivo):'));
    if (!a) return;
    save(); render(); toast(`${a.emoji} Cuenta "${a.name}" creada`);
  });
  $('#accList').addEventListener('click', e => {
    const ed = e.target.closest('[data-acc-edit]'), del = e.target.closest('[data-acc-del]');
    if (ed) {
      const a = accById(ed.dataset.accEdit);
      const name = prompt('Nuevo nombre de la cuenta:', a.name);
      if (name && name.trim()) { a.name = name.trim().slice(0, 24); a.emoji = guessAccountEmoji(a.name); save(); render(); }
    } else if (del) {
      const a = accById(del.dataset.accDel), main = state.accounts.find(x => x.id !== a.id);
      const n = state.txns.filter(t => accountOf(t) === a.id).length;
      if (!confirm(`¿Eliminar la cuenta "${a.name}"?${n ? ` Sus ${n} movimientos pasarán a "${main.name}".` : ''}`)) return;
      state.txns.forEach(t => { if (accountOf(t) === a.id) t.account = main.id; });
      state.accounts = state.accounts.filter(x => x.id !== a.id);
      save(); render();
    }
  });
  $('#importAccount').addEventListener('change', e => handleNewAccountSelect(e.target, state.lastImportAccount));
  $('#txnAccount').addEventListener('change', e => handleNewAccountSelect(e.target));
  // "Recordar … siempre es entre mis cuentas"
  $('#txnInternal').addEventListener('change', updateIntLearn);
  $('#txnDesc').addEventListener('input', updateIntLearn);
  $('#intLearnKw').addEventListener('input', e => { e.target.dataset.touched = '1'; $('#intLearn').checked = true; updateIntLearn(); });
  $('#intRules').addEventListener('click', e => {
    const b = e.target.closest('[data-int-rule]'); if (!b) return;
    state.internalRules = (state.internalRules || []).filter(r => r.kw !== b.dataset.intRule);
    save(); render(); toast(`Regla «${b.dataset.intRule}» quitada (los movimientos ya marcados no cambian)`);
  });
  // Ahorro para una meta: "Nueva meta…" la crea en el momento
  $('#txnGoal').addEventListener('change', e => {
    if (e.target.value === '__new') {
      const name = (prompt('Nombre de la meta (ej: Vacaciones, Fondo de emergencia):') || '').trim();
      const target = name ? digits(prompt(`¿Cuánto quieres juntar para "${name}"?`) || '') : 0;
      if (name && target) {
        const g = { id: 'gl_' + uid(), name: name.slice(0, 30), emoji: '🎯', target, deadline: null, moves: [], created: todayISO() };
        state.goals.push(g); save();
        e.target.innerHTML = goalOptions(g.id);
      } else e.target.value = '';
    }
    updateGoalField();
  });

  // ---- 2) Gastos fijos ----
  $('#fxList').addEventListener('click', e => {
    const item = e.target.closest('[data-fx]'); if (!item) return;
    const id = item.dataset.fx;
    if (e.target.closest('[data-fx-yes]')) {
      const d = allFixed().suggested.find(f => f.key === id); if (!d) return;
      state.fixed.push({ id: 'fx_' + uid(), key: d.key, name: d.name, amount: d.amount, day: d.day, cat: d.cat, account: d.account, created: todayISO() });
      save(); renderFixed(); toast(`🔁 ${d.name} agregado a tus gastos fijos`);
    } else if (e.target.closest('[data-fx-no]')) {
      state.fixedIgnored.push(id); save(); renderFixed();
    } else if (e.target.closest('[data-fx-del]')) {
      const f = state.fixed.find(x => x.id === id);
      if (f && confirm(`¿Quitar "${f.name}" de tus gastos fijos?`)) {
        state.fixed = state.fixed.filter(x => x.id !== id);
        if (f.key) state.fixedIgnored.push(f.key);   // para que no vuelva a sugerirse
        save(); renderFixed();
      }
    }
  });
  $('#fxSave').addEventListener('click', () => {
    const name = $('#fxName').value.trim(), amount = digits($('#fxAmount').value), day = Math.min(31, Math.max(1, digits($('#fxDay').value) || 1));
    const cuota = $('#fxIsCuota').checked;
    if (!name || !amount) { toast(cuota ? 'Escribe el nombre y el valor de cada cuota' : 'Escribe el nombre y el monto'); return; }
    const f = { id: 'fx_' + uid(), key: fixedKey(name), name, amount, day, cat: $('#fxCat').value,
      account: cuota || state.accounts.length > 1 ? $('#fxAcc').value : state.accounts[0].id, autoAdd: $('#fxAuto').checked, created: todayISO() };
    if (f.account === '__new' || !accById(f.account)) f.account = state.accounts[0].id;
    if (cuota) {
      const total = digits($('#fxTotalCuotas').value), now = Math.max(1, digits($('#fxCuotaNow').value) || 1);
      if (total < 2) { toast('Escribe en cuántas cuotas es la compra (2 o más)'); return; }
      if (now > total) { toast('La cuota de este mes no puede ser mayor que el total'); return; }
      Object.assign(f, { kind: 'cuotas', total, startMonth: shiftMonth(monthOf(todayISO()), -(now - 1)) });
    }
    state.fixed.push(f);
    ['#fxName', '#fxAmount', '#fxDay', '#fxTotalCuotas'].forEach(id => { $(id).value = ''; });
    $('#fxCuotaNow').value = '1'; $('#fxAuto').checked = false; $('#fxIsCuota').checked = false;
    $('#fxAddWrap').open = false;
    save(); autoAddFixed(); renderFixed(); toast(cuota ? `💳 ${name} en ${f.total} cuotas agregado` : `🔁 ${name} agregado`);
  });

  // ---- 3) Metas de ahorro ----
  $('#glSave').addEventListener('click', () => {
    const name = $('#glName').value.trim(), target = digits($('#glTarget').value);
    if (!name) { toast('Escribe el nombre del ahorro'); return; }
    state.goals.push({ id: 'gl_' + uid(), name, emoji: $('#glEmoji').value.trim() || '🎯', target, deadline: $('#glDeadline').value || null, moves: [], created: todayISO() });
    ['#glName', '#glTarget', '#glDeadline'].forEach(id => { $(id).value = ''; }); $('#glEmoji').value = '🎯';
    $('#glAddWrap').open = false;
    const g = state.goals[state.goals.length - 1];
    glOpen = target ? g.id : null;   // abre de inmediato las opciones de cuotas
    save(); renderGoals(); toast(`Ahorro "${name}" creado`);
  });
  $('#glPresets').addEventListener('click', e => {
    const b = e.target.closest('[data-preset]'); if (!b) return;
    $('#glName').value = b.dataset.preset; $('#glEmoji').value = b.dataset.emoji;
    $('#glTarget').value = +b.dataset.target ? money(+b.dataset.target) : '';
    $('#glTarget').focus();
  });
  // Plan de ahorro: % del sueldo
  $('#svPlan').addEventListener('input', e => { if (e.target.id === 'svRange') updateSvSlider(+e.target.value); });
  $('#svPlan').addEventListener('change', e => {
    if (e.target.id === 'svGoal' && e.target.value === '__new') { /* se crea "Ahorro general" al ahorrar */ }
  });
  $('#svPlan').addEventListener('click', e => {
    const pb = e.target.closest('[data-sv-pct]');
    if (pb) { updateSvSlider(+pb.dataset.svPct); $('#svRange').value = pb.dataset.svPct; return; }
    const plan = savingsPlan(); if (!plan) return;
    const amount = round1000(plan.inc * svPct / 100);
    if (e.target.closest('#svSavePlan')) {
      state.savePlan = { pct: svPct / 100 }; save(); renderGoals(); renderTools();
      toast(`Tu plan: ahorrar el ${svPct}% (${money(amount)}) cada mes`);
    } else if (e.target.closest('#svSendNow')) {
      if (!amount) return;
      askConfirm({ title: `¿Ahorrar ${money(amount)}?`, text: `Es el ${svPct}% de tu sueldo. Se descuenta de tu disponible de este mes y se suma a tus ahorros.`, ok: 'Sí, ahorrar',
        onOk: () => {
          const g = sendToSavings(amount, $('#svGoal').value, `Ahorro ${svPct}% del sueldo`);
          renderGoals(); render(); toast(`${money(amount)} enviados a ${g.name}`);
        } });
    }
  });
  $('#glList').addEventListener('click', e => {
    const item = e.target.closest('[data-goal]'); if (!item) return;
    const g = state.goals.find(x => x.id === item.dataset.goal); if (!g) return;
    if (e.target.closest('[data-goal-plans]')) { glOpen = glOpen === g.id ? null : g.id; renderGoals(); return; }
    const pick = e.target.closest('[data-goal-pick]');
    if (pick) {
      g.monthly = +pick.dataset.goalPick; save(); glOpen = null; renderGoals(); renderTools();
      toast(`Plan para ${g.name}: ${money(g.monthly)} al mes`); return;
    }
    if (e.target.closest('[data-goal-add]') || e.target.closest('[data-goal-sub]')) {
      const add = !!e.target.closest('[data-goal-add]');
      const v = digits(prompt(add ? `¿Cuánto abonas a "${g.name}"?` : `¿Cuánto sacas de "${g.name}"?`, add && g.monthly ? String(g.monthly) : '') || '');
      if (!v) return;
      const amount = add ? v : -Math.min(v, goalSaved(g));
      g.moves.push({ date: todayISO(), amount });
      save(); renderGoals();
      if (add && g.target && goalSaved(g) >= g.target) toast(`¡Lograste tu ahorro "${g.name}"!`);
      else toast(add ? `+${money(v)} a ${g.name}` : `−${money(-amount)} de ${g.name}`);
    } else if (e.target.closest('[data-goal-del]')) {
      if (confirm(`¿Eliminar el ahorro "${g.name}"?${goalTxns(g).length ? ` Sus ${goalTxns(g).length} movimientos de ahorro volverán a contar como gastos.` : ''}`)) {
        state.txns.forEach(t => { if (t.goalId === g.id) delete t.goalId; });
        state.goals = state.goals.filter(x => x.id !== g.id); save(); renderGoals();
      }
    }
  });

  // ---- 7) Deudas ----
  let debtDir = 'in';
  $$('#dbDir button').forEach(b => b.addEventListener('click', () => {
    debtDir = b.dataset.dir; $$('#dbDir button').forEach(x => x.classList.toggle('active', x === b));
  }));
  $('#dbSave').addEventListener('click', () => {
    const person = $('#dbPerson').value.trim(), amount = digits($('#dbAmount').value);
    if (!person || !amount) { toast('Escribe quién y el monto'); return; }
    state.debts.push({ id: 'db_' + uid(), dir: debtDir, person, amount, note: $('#dbNote').value.trim(), date: todayISO(), paid: null });
    ['#dbPerson', '#dbAmount', '#dbNote'].forEach(id => { $(id).value = ''; });
    save(); renderDebts(); toast(debtDir === 'in' ? `🫴 ${person} te debe ${money(amount)}` : `🫳 Le debes ${money(amount)} a ${person}`);
  });
  const debtClick = e => {
    const item = e.target.closest('[data-debt]'); if (!item) return;
    const d = state.debts.find(x => x.id === item.dataset.debt); if (!d) return;
    if (e.target.closest('[data-debt-remind]')) remindDebt(d);
    else if (e.target.closest('[data-debt-paid]')) { d.paid = todayISO(); save(); renderDebts(); toast('✓ Deuda marcada como pagada'); }
    else if (e.target.closest('[data-debt-del]')) { state.debts = state.debts.filter(x => x.id !== d.id); save(); renderDebts(); }
  };
  $('#dbList').addEventListener('click', debtClick);
  $('#dbPaid').addEventListener('click', debtClick);

  // Sugerir a Lukas
  document.addEventListener('click', e => { if (e.target.closest('[data-open-suggest]')) openSuggest(); });
  $('#sugList').addEventListener('change', updateSuggestCount);
  $('#sugToggle').addEventListener('click', () => {
    const boxes = $$('#sugList input');
    const all = boxes.every(b => b.checked);
    boxes.forEach(b => { b.checked = !all; });
    $('#sugToggle').textContent = all ? 'Marcar todo' : 'Desmarcar todo';
    updateSuggestCount();
  });
  $('#sugCancel').addEventListener('click', () => $('#suggestDialog').close());
  $('#sugSend').addEventListener('click', sendSuggest);
  // Organizar gastos
  document.addEventListener('click', e => { if (e.target.closest('[data-open-organize]')) openOrganize(); });
  $('#orgClose').addEventListener('click', () => $('#organizeDialog').close());
  $('#orgList').addEventListener('click', e => {
    const item = e.target.closest('.org-item'); if (!item) return;
    if (e.target.closest('[data-one-by-one]')) {
      // Abre el detalle de "Otros gastos" en Análisis, para clasificarlos uno a uno
      $('#organizeDialog').close();
      const latest = state.txns.filter(t => t.type === 'gasto' && t.cat === otrosId()).map(t => t.date).sort().pop();
      if (latest) currentMonth = monthOf(latest);
      donutSel = otrosId();
      showView('analisis');
      setTimeout(() => $('#donut').scrollIntoView({ block: 'start', behavior: 'smooth' }), 100);
      return;
    }
    const skip = e.target.closest('[data-skip]');
    if (skip) { orgSkipped.add(item.dataset.key); item.classList.add('done'); setTimeout(renderOrganize, 250); return; }
    const b = e.target.closest('[data-cat]');
    if (b) organizeAssign(item.dataset.key, b.dataset.cat);
  });
  // Inicio → tocar una categoría abre su detalle en Análisis
  $('#catBars').addEventListener('click', e => {
    const row = e.target.closest('[data-cat]'); if (!row) return;
    donutSel = row.dataset.cat;
    showView('analisis');
    setTimeout(() => $('#donut').scrollIntoView({ block: 'start', behavior: 'smooth' }), 100);
  });
  // Gráfico de porcentajes: tocar una categoría (sección o fila) la destaca; tocarla de nuevo vuelve al total.
  // Tocar un gasto del detalle lo abre para editarlo.
  $('#donut').addEventListener('click', e => {
    const tx = e.target.closest('[data-txn]');
    if (tx) { openTxn(tx.dataset.txn); return; }
    if (e.target.closest('[data-open-organize]')) return;
    const t = e.target.closest('[data-cat]');
    donutSel = t && t.dataset.cat !== donutSel ? t.dataset.cat : null;
    renderAnalisis();
  });

  // Nombre o alias
  const saveProfile = () => {
    const name = $('#profileName').value.replace(/\s+/g, ' ').trim().slice(0, 20).trim();
    state.profileName = name;
    save(); render();
    $('#profileName').blur();
    toast(name ? `¡Listo, ${name}!` : 'Volviste a "Lukas"');
  };
  $('#saveProfile').addEventListener('click', saveProfile);
  $('#profileName').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); saveProfile(); } });
  // Tarjeta de importar en Inicio: usa el mismo selector de archivo que Ajustes
  $('#importPromoBtn').addEventListener('click', () => $('#importFile').click());
  $('#importPromoClose').addEventListener('click', () => {
    try { localStorage.setItem(IMPORT_PROMO_KEY, '1'); } catch {}
    $('#importPromo').hidden = true;
    toast('Puedes importar cuando quieras desde Ajustes');
  });

  // La billetera lleva a Inicio, en el mes actual
  $('#homeBtn').addEventListener('click', () => {
    dayFilter = null;
    currentMonth = monthOf(todayISO());
    showView('inicio');
  });
  $('#brand').addEventListener('click', () => {
    showView('ajustes');
    setTimeout(() => { $('#profileCard').scrollIntoView({ block: 'center' }); $('#profileName').focus(); }, 150);
  });
  // Detalle de "Disponible del mes"
  $('#availDialog').addEventListener('click', e => {
    const tx = e.target.closest('[data-txn]');
    if (tx) { openTxn(tx.dataset.txn); return; }
    const head = e.target.closest('[data-av]');
    if (head) { availOpen = availOpen === head.dataset.av ? null : head.dataset.av; renderAvailable(); return; }
    if (e.target.closest('#avAdjust')) { adjustAvailable(); return; }
    if (e.target.closest('#avAdjClear')) { delete (state.availAdjust || {})[currentMonth]; save(); renderAvailable(); render(); toast('Ajuste quitado'); }
  });
  $('#incomeCard').addEventListener('click', e => {
    if (!e.target.closest('[data-add-income]')) { if ($('#incomeCard').classList.contains('tappable')) openAvailable(); return; }
    openSalary();
  });
  // Tocar el monto gastado del mes → Movimientos, solo gastos
  const goMovs = () => {
    filterType = 'gasto';
    $$('#typeChips .chip').forEach(x => x.classList.toggle('active', x.dataset.type === 'gasto'));
    showView('movs');
  };
  $('#hero').addEventListener('click', goMovs);
  $('#hero').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goMovs(); } });
  // Sueldo
  $$('#slHas button').forEach(b => b.addEventListener('click', () => { slHas = b.dataset.has === '1'; updateSalaryForm(); }));
  $('#slAmount').addEventListener('input', e => { const n = digits(e.target.value); e.target.value = n ? money(n) : ''; });
  $('#slSave').addEventListener('click', saveSalary);
  $('#slCancel').addEventListener('click', () => $('#salaryDialog').close());
  // Tutorial
  $('#tourNext').addEventListener('click', () => {
    if (tourIdx === TOUR.length - 1) { closeTour(); return; }
    tourCollect(); tourIdx++; renderTour();
  });
  $('#tourSkip').addEventListener('click', closeTour);
  $('#replayTour').addEventListener('click', () => {
    try { localStorage.removeItem(COACH_KEY); } catch {}
    showView('inicio'); openTour();
  });
  const pickerStep = n => {
    if (pickerMode === 'months') pickerYear += n;
    else { pickerMonth = shiftMonth(pickerMonth, n); pickerYear = +pickerMonth.slice(0, 4); }
    renderMonthPicker();
  };
  $('#ypPrev').addEventListener('click', () => pickerStep(-1));
  $('#ypNext').addEventListener('click', () => pickerStep(1));
  // Tocar el título en la vista de días vuelve a los meses
  $('#ypYear').addEventListener('click', () => { if (pickerMode === 'days') { pickerMode = 'months'; renderMonthPicker(); } });
  $('#monthGrid').addEventListener('click', e => {
    const mb = e.target.closest('[data-month]');
    if (mb) { pickerMonth = mb.dataset.month; pickerMode = 'days'; renderMonthPicker(); return; }
    const db = e.target.closest('[data-day]');
    if (db) {
      dayFilter = db.dataset.day; currentMonth = monthOf(dayFilter);
      $('#monthDialog').close(); showView('movs');
    }
  });
  $('#ypToday').addEventListener('click', () => { dayFilter = null; currentMonth = monthOf(todayISO()); $('#monthDialog').close(); render(); });
  $('#ypClose').addEventListener('click', () => {
    if (pickerMode === 'days') { dayFilter = null; currentMonth = pickerMonth; render(); }
    $('#monthDialog').close();
  });
  $('#txnList').addEventListener('click', e => { if (e.target.closest('[data-clear-day]')) { dayFilter = null; render(); } });
  document.addEventListener('click', e => { if (e.target.closest('[data-open-install]')) openInstall(); });
  $('#browserChips').addEventListener('click', e => {
    const b = e.target.closest('[data-browser]'); if (!b) return;
    installTab = b.dataset.browser; renderInstallSteps();
  });
  $('#installClose').addEventListener('click', () => $('#installDialog').close());
  $('#installNow').addEventListener('click', async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    const { outcome } = await deferredInstall.userChoice.catch(() => ({}));
    deferredInstall = null;
    $('#installNow').hidden = true;
    if (outcome === 'accepted') $('#installDialog').close();
  });
  $('#copyLink').addEventListener('click', async () => {
    const url = new URL('./', location.href).href;   // funciona también en subcarpetas (GitHub Pages)
    try { await navigator.clipboard.writeText(url); toast('Enlace copiado: ' + url.replace(/^https?:\/\//, '')); }
    catch { prompt('Copia este enlace:', url); }
  });
  $('#installPromoClose').addEventListener('click', () => {
    try { localStorage.setItem(PROMO_KEY, '1'); } catch {}
    $('#installPromo').hidden = true;
    toast('Puedes ver la guía en Ajustes');
  });
  $('#checkUpdate').addEventListener('click', () => checkForUpdate(true));
  $('#bannerUpdate').addEventListener('click', applyUpdate);
  $('#updateStatus').addEventListener('click', e => { if (e.target.closest('[data-apply-update]')) applyUpdate(); });
  $('#updateCard').addEventListener('click', e => { if (e.target.closest('[data-apply-update]')) applyUpdate(); });
  $('#autoUpdate').addEventListener('change', e => setAutoUpdate(e.target.checked));
  $('#newsClose').addEventListener('click', () => $('#newsDialog').close());
  $$('#themeSeg button').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.theme)));
  darkQuery.addEventListener?.('change', () => applyTheme(getTheme()));

  $$('.tab').forEach(t => t.addEventListener('click', () => showView(t.dataset.view)));
  $$('[data-goto]').forEach(b => b.addEventListener('click', () => showView(b.dataset.goto)));
  updateGreeting();
  setInterval(updateGreeting, 60000);   // cambia solo si la app queda abierta
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateGreeting(); });
  // Flechas: avanzan por día si hay un día elegido, si no por mes
  const step = n => {
    if (dayFilter) { dayFilter = shiftDay(dayFilter, n); currentMonth = monthOf(dayFilter); }
    else currentMonth = shiftMonth(currentMonth, n);
    render();
  };
  $('#prevMonth').addEventListener('click', () => step(-1));
  $('#nextMonth').addEventListener('click', () => step(1));
  $('#fab').addEventListener('click', () => openTxn(null));

  // Movimientos
  $('#search').addEventListener('input', renderMovs);
  $('#filterCat').addEventListener('change', renderMovs);
  $$('#typeChips .chip').forEach(c => c.addEventListener('click', () => {
    filterType = c.dataset.type;
    $$('#typeChips .chip').forEach(x => x.classList.toggle('active', x === c));
    renderMovs();
  }));
  $('#txnList').addEventListener('click', e => { const b = e.target.closest('.txn'); if (b) openTxn(b.dataset.id); });

  // Diálogo movimiento
  $('#txnForm').addEventListener('submit', saveTxn);
  $('#txnCancel').addEventListener('click', () => $('#txnDialog').close());
  $('#txnDelete').addEventListener('click', () => {
    if (!confirm('¿Eliminar este movimiento?')) return;
    state.txns = state.txns.filter(t => t.id !== editing);
    save(); $('#txnDialog').close(); render(); if ($('#availDialog').open) renderAvailable(); toast('Movimiento eliminado');
  });
  $$('#txnType button').forEach(b => b.addEventListener('click', () => { txnType = b.dataset.type; fillCatGrid(); }));
  $('#txnCats').addEventListener('click', e => {
    const b = e.target.closest('button[data-cat]'); if (!b) return;
    txnCat = b.dataset.cat;
    $$('#txnCats button').forEach(x => x.classList.toggle('active', x === b));
    updateLearn();
  });
  $('#txnDesc').addEventListener('input', updateLearn);
  $('#qtyMinus').addEventListener('click', () => setQty(getQty() - 1));
  $('#qtyPlus').addEventListener('click', () => setQty(getQty() + 1));
  $('#txnQty').addEventListener('input', updateQty);
  $('#txnQty').addEventListener('blur', () => setQty(getQty()));
  $('#txnQty').addEventListener('focus', e => e.target.select());
  $('#qtyQuick').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) setQty(+b.dataset.q); });
  $('#txnAmount').addEventListener('input', updateQty);
  $('#txnLearnKw').addEventListener('input', e => { e.target.dataset.touched = '1'; $('#txnLearn').checked = true; });
  const moneyInput = el => el.addEventListener('input', () => {
    const n = digits(el.value);
    el.value = n ? money(n) : '';
  });
  moneyInput($('#txnAmount')); moneyInput($('#catBudget')); moneyInput($('#monthlyBudget'));

  // Ajustes
  $('#saveBudget').addEventListener('click', () => { state.monthlyBudget = digits($('#monthlyBudget').value); save(); toast('Presupuesto guardado'); render(); });
  $('#addCat').addEventListener('click', () => openCat(null));
  $('#catList').addEventListener('click', e => { const it = e.target.closest('[data-cat]'); if (it) openCat(it.dataset.cat); });
  $('#catForm').addEventListener('submit', saveCat);
  $('#catCancel').addEventListener('click', () => $('#catDialog').close());
  $('#catDelete').addEventListener('click', deleteCat);
  $$('#catType button').forEach(b => b.addEventListener('click', () => {
    catType = b.dataset.type;
    $$('#catType button').forEach(x => x.classList.toggle('active', x === b));
  }));
  $('#addRule').addEventListener('click', () => {
    const kw = $('#ruleKw').value;
    if (!norm(kw)) { toast('Escribe una palabra'); return; }
    const n = addRule(kw, $('#ruleCat').value, confirm('¿Aplicar también a los movimientos que ya tienes?'));
    $('#ruleKw').value = '';
    save(); render(); toast(n ? `Regla guardada · ${n} movimientos recategorizados` : 'Regla guardada');
  });
  $('#ruleList').addEventListener('click', e => {
    const b = e.target.closest('[data-rule]'); if (!b) return;
    state.rules = state.rules.filter(r => r.kw !== b.dataset.rule);
    save(); render(); toast(`Regla «${b.dataset.rule}» eliminada`);
  });

  // Importar
  $('#importFile').addEventListener('change', e => { const files = [...e.target.files]; e.target.value = ''; startImports(files); });
  ['#mapDate', '#mapDesc', '#mapCargo', '#mapAbono', '#mapMonto', '#mapTipo', '#importInvert', '#importIncome'].forEach(id => $(id).addEventListener('change', updateImportPreview));
  $('#importPreview').addEventListener('change', e => { if (e.target.id === 'skipBig') { skipBig = e.target.checked; updateImportPreview(); } });
  // Al cerrar la ventana de importar (importando, omitiendo, tocando fuera o con "atrás") sigue con la próxima cartola.
  // Se llama desde varios lugares porque no todos los navegadores avisan igual cuando se cierra.
  const imp = $('#importDialog');
  imp.addEventListener('close', endImportStep);
  imp.addEventListener('cancel', () => setTimeout(endImportStep, 0));
  imp.addEventListener('click', e => { if (e.target === imp) setTimeout(endImportStep, 0); });
  $('#importHistory').addEventListener('click', e => { const b = e.target.closest('[data-del-import]'); if (b) deleteImport(b.dataset.delImport); });
  // Ventana de confirmación
  $('#cfCancel').addEventListener('click', () => { confirmAction = null; $('#confirmDialog').close(); });
  $('#cfOk').addEventListener('click', () => { const fn = confirmAction; confirmAction = null; $('#confirmDialog').close(); if (fn) fn(); });
  $('#importForm').addEventListener('submit', doImport);
  $('#importCancel').addEventListener('click', () => { $('#importDialog').close(); endImportStep(); });

  // Respaldo
  $('#exportJson').addEventListener('click', () => download(`lukas-respaldo-${todayISO()}.json`, JSON.stringify(state, null, 1), 'application/json'));
  $('#restoreFile').addEventListener('change', async e => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    try {
      const s = JSON.parse(await f.text());
      if (!s || !Array.isArray(s.txns) || !Array.isArray(s.cats)) throw new Error('formato inválido');
      if (!confirm(`¿Reemplazar tus datos actuales por el respaldo (${s.txns.length} movimientos)?`)) return;
      state = { ...freshState(), ...s };
      save(); render(); toast('Respaldo restaurado');
    } catch (err) { toast('Respaldo no válido: ' + err.message); }
  });
  $('#exportCsv').addEventListener('click', () => {
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Monto'].join(';')]
      .concat([...state.txns].sort((a, b) => a.date.localeCompare(b.date))
        .map(t => [t.date, t.type, q(catById(t.cat).name), q(t.desc), t.type === 'gasto' ? -t.amount : t.amount].join(';')));
    download(`lukas-movimientos-${todayISO()}.csv`, '﻿' + lines.join('\r\n'), 'text/csv');
  });
  $('#wipe').addEventListener('click', () => {
    if (!confirm('¿Borrar TODOS tus movimientos, categorías y reglas? Esto no se puede deshacer.')) return;
    state = freshState(); save(); render(); toast('Datos borrados');
  });

  // Cerrar diálogos tocando fuera
  $$('dialog').forEach(d => d.addEventListener('click', e => {
    if (e.target !== d) return;
    d.close();
    if (['fixedDialog', 'goalsDialog', 'debtsDialog', 'organizeDialog'].includes(d.id)) render();   // refresca los resúmenes de Inicio
  }));
  // Bloquear el desplazamiento de la página de atrás mientras hay una ventana abierta
  const syncModal = () => document.documentElement.classList.toggle('modal-open', $$('dialog').some(d => d.open) || !$('#tour').hidden);
  // Al abrir una ventana por primera vez aparece su mini tutorial
  const mo = new MutationObserver(recs => { syncModal(); recs.forEach(r => { if (r.target.open) coach(r.target.id); }); });
  $$('dialog').forEach(d => {
    mo.observe(d, { attributes: true, attributeFilter: ['open'] });
    d.addEventListener('close', () => { syncModal(); d.scrollTop = 0; });
  });
}

/* ---------- Inicio de la app ---------- */
state = load();
bind();
autoAddFixed();   // gastos fijos marcados "anotar solo" cuyo día ya llegó
reconcileSalary(); autoAddSalary();   // sueldo del mes, sin duplicar el importado
applyTheme(getTheme());
updateInstallUI();
// Con las actualizaciones automáticas apagadas no se busca ni se avisa sola: solo con "Buscar actualizaciones"
writeSwConfig({ autoUpdate: isAutoUpdate() });
if (isAutoUpdate() && navigator.onLine !== false) setTimeout(() => checkForUpdate(false), 1500);
let startView = 'inicio';
try { startView = sessionStorage.getItem('mb:view') || 'inicio'; } catch {}
showView(['inicio', 'movs', 'analisis', 'ajustes'].includes(startView) ? startView : 'inicio');

// Pantalla de carga: se muestra al menos un instante y luego se desvanece.
// Lo que abre ventanas (novedades, avisos) espera a que termine.
const SPLASH_MIN_MS = 900;
function hideSplash() {
  const s = document.getElementById('splash');
  const after = () => {
    // Primera vez: tutorial de bienvenida (las novedades se marcan como vistas)
    if (!tourDone()) { try { localStorage.setItem(SEEN_KEY, APP_VERSION); } catch {} openTour(); }
    else { showNewsIfUpdated(); coach('view-' + currentView); }
    if (!storageOk) toast('⚠️ El almacenamiento no está disponible; los datos no se guardarán');
  };
  if (!s || s.classList.contains('hide')) { after(); return; }
  setTimeout(() => {
    s.classList.add('hide');
    setTimeout(() => { s.remove(); applyTheme(getTheme()); after(); }, 450);
  }, Math.max(0, SPLASH_MIN_MS - performance.now()));
}
hideSplash();
// Quita el "?v=…" que deja el botón Actualizar en la dirección
try { if (new URL(location.href).searchParams.has('v')) history.replaceState(null, '', location.pathname + location.hash); } catch {}

if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
