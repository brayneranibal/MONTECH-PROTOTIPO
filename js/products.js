/**
 * CONFIGURACIÓN Y CATÁLOGO DE MONTECH (PERÚ - SOLES S/)
 * ------------------------------------------------------------------
 * Edita este archivo para actualizar tu número de WhatsApp, precios,
 * stock, dirección o agregar nuevos productos sin tocar el diseño.
 */

const STORE_CONFIG = {
  brandName: "Montech",
  country: "Perú",
  // Número en formato internacional sin "+" ni espacios (Perú inicia con 51)
  whatsappNumber: "51913611791",
  email: "ventas@montech.pe",
  phoneDisplay: "+51 913 611 791",
  address: "Av. Gonzales Prada, Juliaca — Envíos a Puno y todo el Perú",
  hours: "Lun - Sáb: 9:00 AM - 7:00 PM",
  currencySymbol: "S/ ",
  // Cambia a false si prefieres mostrar "Consultar precio" en lugar del monto
  showPrices: true
};

const PRODUCTS = [
  {
    id: "starlink-gen3",
    name: "Starlink Kit Estándar (Gen 3)",
    brand: "Starlink",
    category: "starlink",
    categoryLabel: "Kits Starlink",
    badge: "Más vendido",
    featuredOrder: 1,
    price: 1890,
    oldPrice: 2050,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/starlink-kit.jpg",
    shortDesc: "Internet satelital de alta velocidad con Wi-Fi 6 de última generación y base integrada.",
    specs: [
      "Router Gen 3 con tecnología Wi-Fi 6 Tri-banda",
      "2 puertos Ethernet LAN integrados",
      "Resistencia climática IP67 (lluvia, polvo y altura)",
      "Incluye antena, router, fuente de poder y cable de 15 m"
    ]
  },
  {
    id: "starlink-mini",
    name: "Starlink Mini Kit Portátil",
    brand: "Starlink",
    category: "starlink",
    categoryLabel: "Kits Starlink",
    badge: "Portátil",
    featuredOrder: 2,
    price: 1450,
    oldPrice: null,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/starlink-mini.jpg",
    shortDesc: "Diseño ultracompacto con router Wi-Fi integrado, pensado para viajes, campo y movilidad.",
    specs: [
      "Cabe en una mochila (peso ultraligero ~1.1 kg)",
      "Router Wi-Fi integrado directamente en la antena",
      "Bajo consumo eléctrico (25W - 40W promedio)",
      "Instalación lista en menos de 5 minutos"
    ]
  },
  {
    id: "combo-starlink-forza",
    name: "Combo Starlink Gen 3 + UPS Forza 750VA",
    brand: "Montech Pack",
    category: "combos",
    categoryLabel: "Combos Montech",
    badge: "Ahorra S/ 95",
    featuredOrder: 3,
    price: 2090,
    oldPrice: 2185,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/starlink-kit.jpg",
    shortDesc: "El pack completo: internet satelital de alta velocidad protegido contra apagones y picos eléctricos.",
    specs: [
      "Incluye 1x Starlink Kit Estándar (Gen 3)",
      "Incluye 1x UPS Interactivo Forza NT-751 (750VA)",
      "Protege la fuente de poder de Starlink ante cortes y bajones",
      "Asesoría gratuita de instalación por Montech"
    ]
  },
  {
    id: "forza-nt-751",
    name: "UPS Interactivo Forza NT-751 (750VA)",
    brand: "Forza",
    category: "ups",
    categoryLabel: "UPS Forza",
    badge: "Ideal Starlink",
    featuredOrder: 4,
    price: 295,
    oldPrice: 330,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/forza-ups-compact.jpg",
    shortDesc: "Respaldo de batería + estabilizador integrado para que no pierdas señal durante cortes de luz.",
    specs: [
      "Capacidad de 750VA / 375W con regulación automática AVR",
      "6 tomacorrientes con respaldo de batería y supresión",
      "Mantiene un kit Starlink encendido durante apagones",
      "Ideal para hogar, teletrabajo y routers"
    ]
  },
  {
    id: "forza-sl-1002",
    name: "UPS Forza SL-1002UL (1000VA con LCD)",
    brand: "Forza",
    category: "ups",
    categoryLabel: "UPS Forza",
    badge: "Con pantalla LCD",
    featuredOrder: 5,
    price: 485,
    oldPrice: null,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/forza-ups.jpg",
    shortDesc: "Pantalla LCD en tiempo real para monitorear voltaje, carga y batería en oficinas y hogares.",
    specs: [
      "Capacidad de 1000VA / 600W",
      "Pantalla LCD intuitiva de voltaje de entrada/salida",
      "8 tomacorrientes y protección de línea RJ45/coaxial",
      "Puerto USB para monitoreo y apagado seguro de PC"
    ]
  },
  {
    id: "forza-fvr-1202",
    name: "Estabilizador Forza FVR-1202 (1200VA)",
    brand: "Forza",
    category: "estabilizadores",
    categoryLabel: "Estabilizadores Forza",
    badge: "Top Forza",
    featuredOrder: 6,
    price: 145,
    oldPrice: 165,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/forza-stabilizer.jpg",
    shortDesc: "Regulación automática de voltaje (AVR) con 8 tomas protegidas para hogar y oficina.",
    specs: [
      "Capacidad de 1200VA / 600W",
      "8 tomacorrientes con supresión de sobretensiones",
      "Temporizador de retardo configurable (2s / 10s / 30s)",
      "Indicadores LED de estado y protección térmica"
    ]
  },
  {
    id: "forza-fvr-2202",
    name: "Estabilizador Forza FVR-2202 (2200VA)",
    brand: "Forza",
    category: "estabilizadores",
    categoryLabel: "Estabilizadores Forza",
    badge: "Alta potencia",
    featuredOrder: 7,
    price: 235,
    oldPrice: null,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/forza-stabilizer.jpg",
    shortDesc: "Protección robusta contra bajas y picos de voltaje para estaciones de trabajo y equipos exigentes.",
    specs: [
      "Capacidad de 2200VA / 1100W",
      "8 tomas protegidas con regulador automático AVR",
      "Carcasa ignífuga de alta durabilidad",
      "Ideal para PCs gamer, servidores pequeños y audio/video"
    ]
  },
  {
    id: "starlink-wall-mount",
    name: "Soporte de Pared / Techo Starlink",
    brand: "Starlink",
    category: "accesorios",
    categoryLabel: "Accesorios Starlink",
    badge: "Original",
    featuredOrder: 8,
    price: 280,
    oldPrice: null,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/starlink-mount.jpg",
    shortDesc: "Anclaje metálico reforzado para fijación segura en pared exterior o borde de techo.",
    specs: [
      "Acero resistente a la corrosión y vientos fuertes",
      "Compatible con kits Starlink Estándar",
      "Incluye pernos, tacos y guía de montaje",
      "Fijación limpia para mejor línea de vista al cielo"
    ]
  },
  {
    id: "starlink-cable-45m",
    name: "Cable de Extensión Starlink 45 m",
    brand: "Starlink",
    category: "accesorios",
    categoryLabel: "Accesorios Starlink",
    badge: "Exterior",
    featuredOrder: 9,
    price: 420,
    oldPrice: null,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/starlink-cable.jpg",
    shortDesc: "Cable blindado para exteriores ideal para instalaciones donde el router está lejos del techo.",
    specs: [
      "Longitud total de 45 metros",
      "Recubrimiento resistente a rayos UV, lluvia y altura",
      "Conectores sellados Plug & Play sin empalmes",
      "Mantiene la velocidad máxima sin pérdida de señal"
    ]
  },
  {
    id: "starlink-ethernet",
    name: "Adaptador Ethernet Starlink",
    brand: "Starlink",
    category: "accesorios",
    categoryLabel: "Accesorios Starlink",
    badge: "Accesorio clave",
    featuredOrder: 10,
    price: 165,
    oldPrice: null,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/starlink-ethernet.jpg",
    shortDesc: "Agrega conexión cableada RJ45 Gigabit directa a switches, routers mesh o PCs.",
    specs: [
      "Puerto Ethernet RJ45 de hasta 1 Gbps",
      "Ideal para redes empresariales, cámaras o gaming",
      "Instalación directa en línea sin configuración extra",
      "Permite usar routers externos en modo Bypass"
    ]
  },
  {
    id: "starlink-pipe-adapter",
    name: "Adaptador de Mástil / Tubo Starlink",
    brand: "Starlink",
    category: "accesorios",
    categoryLabel: "Accesorios Starlink",
    badge: "Instalación",
    featuredOrder: 11,
    price: 210,
    oldPrice: null,
    stockStatus: "on_order",
    stockLabel: "A pedido (24-48h)",
    image: "assets/images/starlink-accessories.jpg",
    shortDesc: "Monta tu antena Starlink sobre cualquier tubo o mástil existente de forma firme.",
    specs: [
      "Ajustable a tubos de 31 mm hasta 63.5 mm de diámetro",
      "Cuerpo reforzado resistente a la intemperie",
      "Ideal para zonas con árboles u obstáculos bajos",
      "Fijación rápida con tornillería incluida"
    ]
  },
  {
    id: "forza-fsp-06",
    name: "Supresor de Picos Forza FSP-06 (6 Tomas)",
    brand: "Forza",
    category: "estabilizadores",
    categoryLabel: "Estabilizadores Forza",
    badge: "Esencial",
    featuredOrder: 12,
    price: 68,
    oldPrice: null,
    stockStatus: "in_stock",
    stockLabel: "En stock",
    image: "assets/images/forza-surge.jpg",
    shortDesc: "Regleta supresora de picos de 6 tomas con interruptor de sobrecarga para uso diario.",
    specs: [
      "6 tomacorrientes con conexión a tierra",
      "Supresión de picos de hasta 900 Joules",
      "Cable reforzado y diseño montable en pared",
      "Protección inmediata para cargadores, routers y monitores"
    ]
  }
];
