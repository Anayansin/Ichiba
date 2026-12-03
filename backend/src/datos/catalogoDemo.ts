// Catálogo de demostración que el administrador puede cargar en la cuenta
// de un vendedor. Las fotos están en public/uploads con el prefijo "cat-"
// y la clave de cada artículo (cat-<clave>.jpg). Son fotos de dominio
// público o CC0 tomadas de Openverse.

export type ProductoDemo = {
  clave: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria:
    | "Artesanias"
    | "Ropa"
    | "Hogar"
    | "Electrodomesticos"
    | "Coleccionables"
    | "Otros";
  condicion: "nuevo" | "usado-como-nuevo" | "usado-buen-estado" | "usado-aceptable";
  metodoEntrega: "domicilio" | "tienda" | "punto-encuentro";
  busqueda: string;
};

export type PromocionalDemo = {
  clave: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria:
    | "autos-y-vehiculos"
    | "casas-y-propiedades"
    | "terrenos-y-lotes"
    | "joyas-y-relojes"
    | "muebles-y-arte"
    | "servicios"
    | "otros";
  condicionUso: "nuevo" | "usado-como-nuevo" | "usado-buen-estado" | "usado-aceptable";
  coberturaEnvio: string;
  busqueda: string;
};

export const PRODUCTOS_DEMO: ProductoDemo[] = [
  // Artesanías
  { clave: "gallo-madera", nombre: "Gallo de madera tallado a mano", descripcion: "Figura de gallo tallada en madera y pintada a mano. Mide 30 cm de alto.", precio: 850, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "wooden carved animal" },
  { clave: "rebozo", nombre: "Rebozo de algodón tejido en telar", descripcion: "Rebozo tradicional tejido en telar de cintura, con flecos anudados a mano.", precio: 1200, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "woven shawl" },
  { clave: "jarra-barro", nombre: "Jarra de barro bruñido de Tonalá", descripcion: "Jarra de barro bruñido con decoración de flores, ideal para agua fresca.", precio: 420, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "punto-encuentro", busqueda: "clay jug pottery" },
  { clave: "canasta-palma", nombre: "Canasta de palma para el mercado", descripcion: "Canasta tejida con palma natural y asas reforzadas. Aguanta hasta 8 kg.", precio: 260, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "tienda", busqueda: "woven palm basket" },
  { clave: "muneca-trapo", nombre: "Muñeca de trapo otomí tradicional", descripcion: "Muñeca de trapo hecha a mano con listones de colores. Mide 30 cm.", precio: 180, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "rag doll" },
  { clave: "plato-talavera", nombre: "Plato de talavera pintado a mano", descripcion: "Plato decorativo de talavera poblana de 30 cm, con base para colgar.", precio: 650, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "talavera plate" },
  { clave: "hamaca", nombre: "Hamaca yucateca de hilo de algodón", descripcion: "Hamaca matrimonial tejida a mano en Yucatán, soporta hasta 150 kg.", precio: 1450, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "hammock" },
  { clave: "vela-cera", nombre: "Vela artesanal de cera de abeja", descripcion: "Vela de cera de abeja pura con mecha de algodón. Dura unas 40 horas.", precio: 150, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "tienda", busqueda: "candle" },
  { clave: "aretes-chaquira", nombre: "Aretes de chaquira huichola", descripcion: "Aretes tejidos con chaquira por artesanos wixárika, con gancho de plata.", precio: 320, categoria: "Artesanias", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "beaded earrings" },

  // Ropa
  { clave: "sudadera-gris", nombre: "Sudadera con capucha gris jaspeado", descripcion: "Sudadera de algodón afelpado talla M, con bolsa canguro y cordones.", precio: 480, categoria: "Ropa", condicion: "usado-como-nuevo", metodoEntrega: "punto-encuentro", busqueda: "grey hoodie" },
  { clave: "vestido-lino", nombre: "Vestido de lino blanco de verano", descripcion: "Vestido largo de lino talla CH, fresco y ligero para días calurosos.", precio: 690, categoria: "Ropa", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "white linen dress" },
  { clave: "tenis-lona", nombre: "Tenis de lona blancos talla 25", descripcion: "Tenis de lona clásicos con suela de goma, usados dos veces.", precio: 550, categoria: "Ropa", condicion: "usado-como-nuevo", metodoEntrega: "punto-encuentro", busqueda: "white canvas sneakers" },
  { clave: "sombrero-palma", nombre: "Sombrero de palma estilo vaquero", descripcion: "Sombrero vaquero de palma tejida con cinta de piel, talla única.", precio: 380, categoria: "Ropa", condicion: "nuevo", metodoEntrega: "tienda", busqueda: "straw cowboy hat" },
  { clave: "camisa-franela", nombre: "Camisa de cuadros de franela roja", descripcion: "Camisa de franela de manga larga talla G, suave y abrigadora.", precio: 420, categoria: "Ropa", condicion: "usado-buen-estado", metodoEntrega: "domicilio", busqueda: "plaid shirt" },
  { clave: "bolsa-tote", nombre: "Bolsa tote de manta estampada", descripcion: "Bolsa de manta resistente con estampado floral y bolsillo interior.", precio: 220, categoria: "Ropa", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "tote bag" },
  { clave: "bufanda-lana", nombre: "Bufanda de lana tejida a mano", descripcion: "Bufanda de lana color mostaza de 1.8 m, tejida a mano con punto grueso.", precio: 350, categoria: "Ropa", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "knitted wool scarf" },
  { clave: "gorra-beisbol", nombre: "Gorra de béisbol azul marino", descripcion: "Gorra de algodón con ajuste trasero de hebilla, sin logotipos.", precio: 190, categoria: "Ropa", condicion: "nuevo", metodoEntrega: "punto-encuentro", busqueda: "baseball cap" },

  // Hogar
  { clave: "platos-ceramica", nombre: "Juego de 4 platos de cerámica", descripcion: "Cuatro platos planos de cerámica esmaltada, aptos para microondas.", precio: 540, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "ceramic plates" },
  { clave: "maceta-suculenta", nombre: "Maceta de barro con suculenta", descripcion: "Maceta de barro de 15 cm con suculenta echeveria lista para regalar.", precio: 160, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "tienda", busqueda: "succulent pot" },
  { clave: "reloj-pared", nombre: "Reloj de pared de madera natural", descripcion: "Reloj silencioso de 35 cm con carátula de madera y manecillas negras.", precio: 620, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "wooden wall clock" },
  { clave: "cobija-borrega", nombre: "Cobija de borrega matrimonial", descripcion: "Cobija de borrega gruesa y suave, medida matrimonial, color gris.", precio: 590, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "folded blanket" },
  { clave: "toallas-algodon", nombre: "Juego de toallas de algodón", descripcion: "Dos toallas de baño y dos de mano de algodón egipcio color arena.", precio: 480, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "cotton towels" },
  { clave: "cucharas-madera", nombre: "Juego de cucharas de madera", descripcion: "Seis cucharas y palas de madera de olivo para cocinar sin rayar sartenes.", precio: 280, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "tienda", busqueda: "wooden kitchen utensils" },
  { clave: "cuadro-paisaje", nombre: "Cuadro decorativo de paisaje", descripcion: "Impresión en lienzo de paisaje de montaña de 60 x 40 cm con bastidor.", precio: 750, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "landscape painting" },
  { clave: "lampara-ratan", nombre: "Lámpara colgante de ratán", descripcion: "Lámpara colgante de ratán natural de 40 cm, incluye cable y socket.", precio: 890, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "wicker lamp" },
  { clave: "tapete-yute", nombre: "Tapete de yute redondo de 1 m", descripcion: "Tapete redondo de yute trenzado a mano, ideal para sala o recámara.", precio: 980, categoria: "Hogar", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "rug" },

  // Electrodomésticos
  { clave: "microondas", nombre: "Horno de microondas de 0.7 pies", descripcion: "Microondas de 700 W con 10 niveles de potencia y plato giratorio.", precio: 1650, categoria: "Electrodomesticos", condicion: "usado-buen-estado", metodoEntrega: "punto-encuentro", busqueda: "microwave oven" },
  { clave: "plancha-vapor", nombre: "Plancha de vapor antiadherente", descripcion: "Plancha de vapor de 1200 W con suela antiadherente y función de rocío.", precio: 520, categoria: "Electrodomesticos", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "steam iron" },
  { clave: "batidora-mano", nombre: "Batidora de mano de 5 velocidades", descripcion: "Batidora de mano con dos pares de aspas y botón turbo, poco uso.", precio: 650, categoria: "Electrodomesticos", condicion: "usado-como-nuevo", metodoEntrega: "domicilio", busqueda: "kitchen mixer" },
  { clave: "arrocera", nombre: "Arrocera eléctrica de 10 tazas", descripcion: "Arrocera con tapa de vidrio, función para mantener caliente y vaporera.", precio: 650, categoria: "Electrodomesticos", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "rice cooker" },
  { clave: "aspiradora-vertical", nombre: "Aspiradora vertical sin bolsa", descripcion: "Aspiradora vertical de 600 W con filtro HEPA y depósito lavable.", precio: 1650, categoria: "Electrodomesticos", condicion: "usado-como-nuevo", metodoEntrega: "punto-encuentro", busqueda: "vacuum cleaner" },
  { clave: "ventilador-mesa", nombre: "Ventilador de mesa con oscilación", descripcion: "Ventilador de mesa de 3 velocidades con oscilación y rejilla desmontable.", precio: 620, categoria: "Electrodomesticos", condicion: "usado-buen-estado", metodoEntrega: "domicilio", busqueda: "electric fan" },
  { clave: "hervidor", nombre: "Hervidor eléctrico cuello de ganso", descripcion: "Hervidor eléctrico de 1 litro con pico de precisión para café de goteo.", precio: 890, categoria: "Electrodomesticos", condicion: "nuevo", metodoEntrega: "tienda", busqueda: "kettle" },
  { clave: "secadora-cabello", nombre: "Secadora de cabello iónica", descripcion: "Secadora de 1800 W con tecnología iónica, dos velocidades y difusor.", precio: 690, categoria: "Electrodomesticos", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "hairdryer" },

  // Coleccionables
  { clave: "monedas-plata", nombre: "Juego de monedas antiguas de plata", descripcion: "Cinco monedas mexicanas de plata de los años 50 en estuche protector.", precio: 3200, categoria: "Coleccionables", condicion: "usado-buen-estado", metodoEntrega: "punto-encuentro", busqueda: "old silver coins" },
  { clave: "robot-hojalata", nombre: "Robot de hojalata de colección", descripcion: "Robot de juguete de hojalata estilo años 60, con mecanismo de cuerda.", precio: 950, categoria: "Coleccionables", condicion: "nuevo", metodoEntrega: "domicilio", busqueda: "toy robot" },
  { clave: "album-estampillas", nombre: "Álbum de estampillas postales", descripcion: "Álbum con más de 300 estampillas de distintos países y décadas.", precio: 1800, categoria: "Coleccionables", condicion: "usado-buen-estado", metodoEntrega: "domicilio", busqueda: "stamp collection" },
  { clave: "tractor-escala", nombre: "Tractor de metal a escala 1:32", descripcion: "Tractor de juguete de metal con llantas de goma y detalles pintados.", precio: 480, categoria: "Coleccionables", condicion: "usado-como-nuevo", metodoEntrega: "domicilio", busqueda: "toy car" },
  { clave: "control-retro", nombre: "Control para videojuegos retro", descripcion: "Control alámbrico estilo retro compatible con PC, probado y funcionando.", precio: 450, categoria: "Coleccionables", condicion: "usado-buen-estado", metodoEntrega: "punto-encuentro", busqueda: "video game controller" },
  { clave: "comic-antiguo", nombre: "Cómic antiguo en buen estado", descripcion: "Historieta de los años 70 conservada en funda protectora.", precio: 700, categoria: "Coleccionables", condicion: "usado-buen-estado", metodoEntrega: "domicilio", busqueda: "vintage comic book" },
  { clave: "radio-bulbos", nombre: "Radio de bulbos de los años 50", descripcion: "Radio de bulbos con gabinete de madera, restaurado y funcionando.", precio: 3900, categoria: "Coleccionables", condicion: "usado-aceptable", metodoEntrega: "punto-encuentro", busqueda: "vintage tube radio" },
  { clave: "tarjetas-beisbol", nombre: "Tarjetas de béisbol de colección", descripcion: "Lote de 50 tarjetas de béisbol de los años 90 en micas protectoras.", precio: 850, categoria: "Coleccionables", condicion: "usado-buen-estado", metodoEntrega: "domicilio", busqueda: "baseball cards" },

  // Otros
  { clave: "patineta", nombre: "Patineta de maple de 31 pulgadas", descripcion: "Patineta completa con tabla de maple, ruedas de 52 mm y baleros nuevos.", precio: 1150, categoria: "Otros", condicion: "usado-como-nuevo", metodoEntrega: "punto-encuentro", busqueda: "skateboard" },
  { clave: "libro-cocina", nombre: "Libro de cocina mexicana ilustrado", descripcion: "Libro de pasta dura con más de 120 recetas tradicionales y fotografías.", precio: 390, categoria: "Otros", condicion: "usado-como-nuevo", metodoEntrega: "domicilio", busqueda: "cookbook" },
  { clave: "tienda-campana", nombre: "Tienda de campaña para 4 personas", descripcion: "Tienda impermeable con doble techo y bolsa de transporte, usada una vez.", precio: 1700, categoria: "Otros", condicion: "usado-como-nuevo", metodoEntrega: "domicilio", busqueda: "tent camping" },
  { clave: "raqueta-tenis", nombre: "Raqueta de tenis de grafito", descripcion: "Raqueta de grafito de 300 g con funda, encordado reciente.", precio: 1300, categoria: "Otros", condicion: "usado-buen-estado", metodoEntrega: "punto-encuentro", busqueda: "tennis racket" },
  { clave: "juego-mesa", nombre: "Juego de mesa de estrategia", descripcion: "Juego de mesa para 2 a 5 jugadores, completo y con instructivo en español.", precio: 820, categoria: "Otros", condicion: "usado-como-nuevo", metodoEntrega: "domicilio", busqueda: "board game" },
  { clave: "molino-cafe", nombre: "Molino de café manual antiguo", descripcion: "Molino de café de madera con manivela de hierro, funciona perfectamente.", precio: 780, categoria: "Otros", condicion: "nuevo", metodoEntrega: "tienda", busqueda: "coffee grinder" },
  { clave: "teclado-musical", nombre: "Teclado musical de 61 teclas", descripcion: "Teclado electrónico con 100 ritmos, atril y eliminador incluidos.", precio: 2300, categoria: "Otros", condicion: "usado-buen-estado", metodoEntrega: "domicilio", busqueda: "electronic keyboard piano" },
  { clave: "mancuernas", nombre: "Mancuernas ajustables de 10 kg", descripcion: "Par de mancuernas con discos intercambiables y barra con seguro.", precio: 1250, categoria: "Otros", condicion: "usado-buen-estado", metodoEntrega: "punto-encuentro", busqueda: "dumbbells" },
];

export const PROMOCIONALES_DEMO: PromocionalDemo[] = [
  { clave: "promo-suv", nombre: "Camioneta SUV 2019 automática", descripcion: "SUV con 68,000 km, servicios de agencia, rines de aluminio y cámara.", precio: 289000, categoria: "autos-y-vehiculos", condicionUso: "usado-buen-estado", coberturaEnvio: "Guadalajara y zona metropolitana", busqueda: "suv car" },
  { clave: "promo-moto", nombre: "Motocicleta de trabajo 150 cc", descripcion: "Moto de trabajo con 12,000 km, papeles en regla y casco incluido.", precio: 32500, categoria: "autos-y-vehiculos", condicionUso: "usado-buen-estado", coberturaEnvio: "Entrega en Zapopan o Tlaquepaque", busqueda: "motorcycle" },
  { clave: "promo-hatchback", nombre: "Hatchback 2018 un solo dueño", descripcion: "Auto compacto estándar con aire acondicionado y factura original.", precio: 158000, categoria: "autos-y-vehiculos", condicionUso: "usado-buen-estado", coberturaEnvio: "Guadalajara, Jalisco", busqueda: "hatchback car" },
  { clave: "promo-departamento", nombre: "Departamento de 2 recámaras", descripcion: "Departamento de 75 m² con balcón, cajón de estacionamiento y elevador.", precio: 1850000, categoria: "casas-y-propiedades", condicionUso: "usado-como-nuevo", coberturaEnvio: "Ubicado en Guadalajara centro", busqueda: "apartment interior" },
  { clave: "promo-casa-jardin", nombre: "Casa de un piso con jardín", descripcion: "Casa de 3 recámaras y 2 baños con jardín amplio y cochera para dos autos.", precio: 2450000, categoria: "casas-y-propiedades", condicionUso: "usado-buen-estado", coberturaEnvio: "Ubicada en Tlajomulco, Jalisco", busqueda: "house exterior" },
  { clave: "promo-lote", nombre: "Lote residencial de 160 m²", descripcion: "Lote plano en fraccionamiento con servicios, vigilancia y escrituras.", precio: 640000, categoria: "terrenos-y-lotes", condicionUso: "nuevo", coberturaEnvio: "Ubicado en Zapopan, Jalisco", busqueda: "vacant land" },
  { clave: "promo-terreno-agricola", nombre: "Terreno agrícola con pozo", descripcion: "Terreno de 1 hectárea con pozo de agua y acceso por camino pavimentado.", precio: 980000, categoria: "terrenos-y-lotes", condicionUso: "nuevo", coberturaEnvio: "Ubicado en Tala, Jalisco", busqueda: "farmland field" },
  { clave: "promo-anillo-oro", nombre: "Anillo de oro de 14 quilates", descripcion: "Anillo de oro amarillo de 14 k talla 7 con certificado de autenticidad.", precio: 12800, categoria: "joyas-y-relojes", condicionUso: "nuevo", coberturaEnvio: "Envío asegurado a todo México", busqueda: "gold ring" },
  { clave: "promo-collar-turquesa", nombre: "Collar de plata con turquesa", descripcion: "Collar de plata .925 con turquesa natural, hecho a mano en Taxco.", precio: 7400, categoria: "joyas-y-relojes", condicionUso: "nuevo", coberturaEnvio: "Envío asegurado a todo México", busqueda: "turquoise silver necklace" },
  { clave: "promo-comedor", nombre: "Comedor de madera para 6 personas", descripcion: "Comedor de parota maciza con seis sillas tapizadas, poco uso.", precio: 18500, categoria: "muebles-y-arte", condicionUso: "usado-como-nuevo", coberturaEnvio: "Entrega gratis en Guadalajara", busqueda: "wooden dining table" },
  { clave: "promo-oleo", nombre: "Pintura al óleo de paisaje", descripcion: "Óleo original sobre lienzo de 80 x 60 cm, firmado por el autor.", precio: 9800, categoria: "muebles-y-arte", condicionUso: "nuevo", coberturaEnvio: "Envío embalado a todo México", busqueda: "oil painting landscape" },
  { clave: "promo-recamara", nombre: "Recámara matrimonial completa", descripcion: "Cama, dos burós y cómoda de madera de pino, en muy buen estado.", precio: 24000, categoria: "muebles-y-arte", condicionUso: "usado-buen-estado", coberturaEnvio: "Entrega en Guadalajara y Zapopan", busqueda: "bedroom" },
  { clave: "promo-mudanzas", nombre: "Mudanzas locales con camión", descripcion: "Servicio de mudanza con camión de 3.5 t, dos cargadores y emplayado.", precio: 6500, categoria: "servicios", condicionUso: "nuevo", coberturaEnvio: "Zona metropolitana de Guadalajara", busqueda: "moving boxes" },
  { clave: "promo-clases-musica", nombre: "Clases de música a domicilio", descripcion: "Paquete de 20 clases de guitarra o piano para todas las edades.", precio: 5200, categoria: "servicios", condicionUso: "nuevo", coberturaEnvio: "Guadalajara, Zapopan y Tlaquepaque", busqueda: "guitar lesson" },
  { clave: "promo-kayak", nombre: "Kayak de pesca con remos", descripcion: "Kayak de polietileno para una persona con dos remos y portacañas.", precio: 14500, categoria: "otros", condicionUso: "usado-como-nuevo", coberturaEnvio: "Entrega en Chapala o Guadalajara", busqueda: "kayak" },
];
