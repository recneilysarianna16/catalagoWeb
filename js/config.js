const CONFIG_TIENDA = {
  nombreTienda: 'Ari Fashion',
  logoUrl: '',                  // Enlace de tu logo (o súbelo desde #admin -> Subir logo)
  heroTitulo: 'Descubre tu estilo único',
  eslogan: 'Básicos esenciales y accesorios con estilo contemporáneo. Calidad y comodidad en cada prenda.',
  whatsapp: '584168580493',     // Tu WhatsApp internacional sin '+' ni espacios
  instagram: 'Ari_Fashion',   // Pega tu enlace completo (https://instagram.com/...) o tu usuario sin '@'
  tasaBCV: 46.50,               // Tasa de respaldo si falla la API o si desactivas la automática
  tasaBCVAutomatica: true,      // true = actualiza sola cada día desde DolarApi BCV | false = manual
  colorPrincipal: '#3F0820',    // Deep Plum (acento de marca); Lilac #C9BBD8 y Velvet Green #52AE4C en UI

  // Ocultar acceso al panel de administrador en la tienda pública:
  // false = Oculto para clientes (solo entras escribiendo #admin al final de la URL)
  // true  = Muestra un botón discreto en el pie de página
  mostrarAccesoAdminEnFooter: false,

  // Información comercial para el pie de página
  etiquetasValor: ['Detal y Mayor', 'Envíos Nacionales'],
  ubicaciones: ['Barquisimeto,Edo Lara '],
  horario: 'Lun a Sáb · 9:00 AM – 6:30 PM',
  desarrolladoPor: 'Ari Code', // Pon tu nombre o agencia (o '' para ocultarlo)

  // Preguntas frecuentes (FAQ)
  faqs: [
    {
      pregunta: '¿Cómo realizo un pedido?',
      respuesta: 'Agrega las prendas y tallas que desees al carrito, pulsa "Ver pedido", completa tu nombre y método de pago, y envíanos el resumen directo por WhatsApp.'
    },
    {
      pregunta: '¿Qué métodos de pago aceptan?',
      respuesta: 'Aceptamos Pago Móvil (tasa BCV del día), divisas en efectivo, Zelle y punto de venta en tienda física.'
    },
    {
      pregunta: '¿Hacen envíos o delivery?',
      respuesta: 'Sí, contamos con delivery en la ciudad y envíos nacionales por MRW o Zoom cobro a destino.'
    }
  ],

  // Pega aquí tus credenciales de Supabase (Data API -> URL y API Keys -> Publishable key).
  // Si los dejas vacíos (''), la tienda funciona en Modo Demo Local.
  supabaseUrl: 'https://naduljqaxdruarxirblm.supabase.co',
  supabaseAnonKey: 'sb_publishable_7EawtpUb-uRwB40ZfeRvUw_zXhwNFFn',

  // Productos de ejemplo (se muestran en Modo Demo si Supabase no está configurado aún)
  productos: [
    {
      id: 1,
      nombre: 'Franela Oversize Essential',
      categoria: 'Camisas',
      precioUSD: 18.00,
      oferta: true,
      descripcion: 'Algodón peinado 100% de alto gramaje, corte relajado y cuello acanalado.',
      tallas: ['S', 'M', 'L', 'XL'],
      imagen: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#dfd6e8"/><path d="M135 70 L170 55 Q200 72 230 55 L265 70 L305 115 L275 142 L255 122 L255 245 L145 245 L145 122 L125 142 L95 115 Z" fill="#3F0820" stroke="#2c0516" stroke-width="4" stroke-linejoin="round"/><path d="M170 55 Q200 82 230 55" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.5"/></svg>')
    },
    {
      id: 2,
      nombre: 'Camisa Lino Manga Corta',
      categoria: 'Camisas',
      precioUSD: 26.50,
      oferta: false,
      descripcion: 'Tejido fresco de lino y algodón ideal para clima cálido, botones de coco.',
      tallas: ['S', 'M', 'L'],
      imagen: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f8fafc"/><path d="M140 65 L175 52 L200 78 L225 52 L260 65 L300 112 L272 138 L252 118 L252 248 L148 248 L148 118 L128 138 L100 112 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="4" stroke-linejoin="round"/><line x1="200" y1="78" x2="200" y2="248" stroke="#94a3b8" stroke-width="3"/><circle cx="200" cy="112" r="3" fill="#475569"/><circle cx="200" cy="145" r="3" fill="#475569"/><circle cx="200" cy="178" r="3" fill="#475569"/><circle cx="200" cy="211" r="3" fill="#475569"/></svg>')
    },
    {
      id: 3,
      nombre: 'Jean Straight Vintage',
      categoria: 'Pantalones',
      precioUSD: 38.00,
      oferta: true,
      descripcion: 'Denim rígido de 12 oz con lavado clásico y tiro medio cómodo.',
      tallas: ['28', '30', '32', '34'],
      imagen: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#dfd6e8"/><path d="M145 50 L255 50 L265 255 L212 255 L200 135 L188 255 L135 255 Z" fill="#1e3a8a" stroke="#172554" stroke-width="4" stroke-linejoin="round"/><line x1="145" y1="72" x2="255" y2="72" stroke="#93c5fd" stroke-width="2" stroke-dasharray="5,4"/><line x1="200" y1="50" x2="200" y2="105" stroke="#93c5fd" stroke-width="2"/></svg>')
    },
    {
      id: 4,
      nombre: 'Pantalón Cargo Chino',
      categoria: 'Pantalones',
      precioUSD: 34.00,
      oferta: false,
      descripcion: 'Gabardina elástica con bolsillos laterales discretos y ajuste moderno.',
      tallas: ['28', '30', '32', '34'],
      imagen: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f8fafc"/><path d="M145 50 L255 50 L262 255 L212 255 L200 132 L188 255 L138 255 Z" fill="#a8a29e" stroke="#57534e" stroke-width="4" stroke-linejoin="round"/><rect x="132" y="135" width="22" height="36" rx="3" fill="#78716c"/><rect x="246" y="135" width="22" height="36" rx="3" fill="#78716c"/></svg>')
    },
    {
      id: 5,
      nombre: 'Gorra Minimalist Twill',
      categoria: 'Accesorios',
      precioUSD: 14.00,
      oferta: true,
      descripcion: 'Sarga de algodón lavada con visera curva y hebilla metálica ajustable.',
      tallas: ['Única'],
      imagen: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#dfd6e8"/><path d="M115 175 C115 105 265 105 265 175 Z" fill="#3F0820"/><path d="M115 175 Q225 190 315 198 Q235 215 115 190 Z" fill="#5b1433"/><circle cx="190" cy="118" r="5" fill="#C9BBD8"/></svg>')
    },
    {
      id: 6,
      nombre: 'Bolso Tote Canvas',
      categoria: 'Accesorios',
      precioUSD: 22.00,
      oferta: false,
      descripcion: 'Lona resistente de 14 oz con bolsillo interno para llaves y teléfono.',
      tallas: [],
      imagen: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f8fafc"/><path d="M160 115 C160 60 240 60 240 115" fill="none" stroke="#78350f" stroke-width="8" stroke-linecap="round"/><rect x="125" y="115" width="150" height="135" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="4"/><line x1="125" y1="145" x2="275" y2="145" stroke="#d97706" stroke-width="2" opacity="0.5"/></svg>')
    }
  ]
};

const FALLBACK_IMAGE = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
  '<rect width="400" height="300" fill="#dfd6e8"/>' +
  '<g fill="none" stroke="#675274" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
  '<rect x="145" y="95" width="110" height="90" rx="10"/>' +
  '<circle cx="178" cy="126" r="9"/>' +
  '<path d="M145 170 L180 140 L210 165 L230 148 L255 170"/>' +
  '</g>' +
  '<text x="200" y="218" text-anchor="middle" fill="#3F0820" font-family="sans-serif" font-size="14" font-weight="600">Imagen no disponible</text>' +
  '</svg>'
);

const STORAGE_CART_KEY = 'catalogo_whatsapp_carrito_v1';
const STORAGE_DEMO_PRODUCTS_KEY = 'catalogo_demo_productos_v2';
const STORAGE_DEMO_BCV_KEY = 'catalogo_demo_bcv_v1';
const STORAGE_DEMO_LOGO_KEY = 'catalogo_demo_logo_v1';
const STORAGE_DEMO_ORDERS_KEY = 'catalogo_demo_pedidos_v1';
const STORAGE_OFFLINE_CACHE_KEY = 'catalogo_offline_cache_v1';
const STORAGE_OFFLINE_QUEUE_KEY = 'catalogo_cola_pedidos_v1';
const STORAGE_ORDER_SEQ_KEY = 'catalogo_ultimo_pedido_v1';
const PAGE_SIZE = 24;

let supabaseClient = null;
const isSupabaseConfigured = Boolean(
  CONFIG_TIENDA.supabaseUrl &&
  CONFIG_TIENDA.supabaseAnonKey &&
  CONFIG_TIENDA.supabaseUrl.startsWith('http') &&
  window.supabase
);

if (isSupabaseConfigured) {
  supabaseClient = window.supabase.createClient(
    CONFIG_TIENDA.supabaseUrl,
    CONFIG_TIENDA.supabaseAnonKey
  );
}

const state = {
  products: [],
  categories: [],
  categoryCounts: {},
  offerProducts: [],
  totalProductsCount: 0,
  currentPage: 1,
  pageCache: {},
  isLoadingProducts: false,
  tasaBCV: Number(CONFIG_TIENDA.tasaBCV) || 0,
  logoUrl: CONFIG_TIENDA.logoUrl || '',
  searchQuery: '',
  activeCategory: 'Todos',
  selectedVariants: {},
  cart: [],
  adminUser: null,
  confirmDeleteId: null,
  orders: [],
  ordersFilter: 'Todos',
  activeAdminTab: 'products',
  lastOrderTimestamp: 0,
  isOfflineMode: false,
  offlineProducts: [],
  isUploadingImage: false,
  isSavingProduct: false,
  formImages: [],
  activeImageIndex: {},
  galleryProduct: null,
  galleryIndex: 0,
  sizePickerProductId: null,
  sizePickerBtn: null,
  adminProducts: [],
  adminSearchQuery: '',
  isLoadingAdminProducts: false,
  showAllCategoryCards: false
};
