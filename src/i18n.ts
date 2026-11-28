export type Locale = "en" | "es";

export const localePaths: Record<Locale, string> = {
	en: "/",
	es: "/es/",
};

export const copy = {
	en: {
		meta: {
			title: "Tierra Viva Cacao Co. Premium cacao from a living system.",
			description:
				"Premium Nacional fino de aroma cacao from Manabí, Ecuador. Farmer Field School, syntropic agroforestry, adaptive fermentation and batch-code traceability.",
		},
		skip: "Skip to content",
		nav: {
			logo: "Tierra Viva, Regenerative Cacao at Origin",
			label: "Main navigation",
			menu: "Menu",
			language: "Language",
			links: [
				["#origin", "Origin"],
				["#process", "Process"],
				["#cacao", "Cacao"],
				["#traceability", "Traceability"],
				["#contact", "Contact"],
			],
			request: "Request batch information",
		},
		hero: {
			eyebrow: "Manabí, Ecuador · Farmer Field School",
			title: "Premium cacao, grown in a living system",
			subtitle: "Nacional genetics, syntropic agroforestry and adaptive fermentation.",
			cta: "See how we work",
			video: "Video: harvest, fermentation and drying at Tierra Viva",
			pause: "Pause video",
			play: "Play video",
		},
		credentials: {
			label: "Cacao credentials",
			items: [
				["Origin", "Manabí, Ecuador"],
				["Genetics", "Nacional, fino de aroma"],
				["Growing system", "Syntropic agroforestry"],
				["Post-harvest", "Adaptive fermentation"],
			],
		},
		value: [
			{
				title: "Everything starts with the farmer",
				body: "Through the Farmer Field School, farmers in Manabí learn to build resilient syntropic agroforestry systems that regenerate soil and reduce dependence on outside chemical inputs.",
			},
			{
				title: "Centralized post-harvest, adapted to each batch",
				body: "We pool the cacao from these plots so there is enough volume for a proper fermentation. Each batch is read and handled on its own terms.",
			},
		],
		manifesto: {
			opening:
				"Everything begins with helping farmers: teaching the system, protecting the soil, and making sure the work behind every pod is recognized.",
			phrase: "Premium from a living system",
			body: "Our cacao comes from Farmer Field School plots: syntropic agroforestry systems that regenerate soil, support biodiversity and care for the people and water around them.",
			close: "Premium starts in the land and continues through every stage of care.",
		},
		school: {
			title: "Before the company, a school in the field",
			intro:
				"Tierra Viva grew out of the Farmer Field School, a training program where small farmers in Manabí learn to grow cacao inside a mixed forest that rebuilds the soil instead of wearing it out.",
			timelineLabel: "How the program grew",
			timeline: [
				["2016", "After the earthquake", "Relief work after the earthquake revealed land worn down by cattle and agrochemicals, few local opportunities and young people leaving the countryside."],
				["2017", "A base farm", "Los Arboleros, a once-degraded farm in Manabí, became the field base. The growing methods were tested there until 2024."],
				["2025", "The first Field School", "25 farmers in five local hubs planted plots of 30 by 30 meters: fine-flavor cacao alongside fruit, timber and fast-growing trees that feed the soil."],
				["2026", "A network led by farmers", "85 more farmers joined. Ten from the first group became promoters who organize community work days, monitor plots and mentor their neighbors."],
				["Today", "Tierra Viva", "The cacao from these plots needed a fair route to market. Tierra Viva gathers it, ferments it with care and pays a premium for it."],
			],
			statsLabel: "The program in numbers",
			stats: [
				["125+", "farmers trained"],
				["40+", "rural communities"],
				["25,000+", "trees planted"],
				["93%", "of cacao trees surviving in the monitored sample"],
			],
			partners:
				"The Farmer Field School is run by Building Carbon and the Regeneration Field Institute, with Los Arboleros Farm, Rotary and EkoRural.",
			source: "Program figures from Building Carbon",
			groupAlt: "Farmers from the Field School gathered on a plot in Manabí.",
			aerialAlt: "Aerial view of young agroforestry plots in Manabí.",
		},
		origin: {
			alt: "Cacao trees under native shade on the Tierra Viva farm in Manabí.",
			carouselAlts: [
				"A farmer harvesting a ripe cacao pod under the canopy in Manabí.",
				"Freshly harvested cacao pods in yellow, orange and red on the forest floor.",
				"A farmer explaining his plot to a Farmer Field School group.",
			],
			carouselLabel: "Origin story images",
			previous: "Previous image",
			next: "Next image",
			title: "Created to recognize the work behind every pod",
			body1:
				"Farmers in the program grow cacao with real care, but one small plot rarely has the volume for a proper fermentation. Sold on its own, it goes to a collection center at the standard price, and that care goes unpaid.",
			body2:
				"Tierra Viva was created to change that. We gather the cacao, centralize the post-harvest work and pay a premium for what each farmer has built: Nacional genetics, regenerated soil, biodiversity, water and care for the people who work the land.",
			pending: "Farmer Field School · Syntropic agroforestry · Manabí",
		},
		flower: {
			alt: "Cacao flowers growing straight from the bark of the trunk.",
			caption: "of flowers become pods",
			body1:
				"A cacao flower measures only a few millimeters. Its pollination depends on tiny midges that thrive only in living soils and balanced ecosystems. A single tree can produce hundreds of flowers. Fewer than 5% become pods.",
			body2:
				"Cacao productivity starts before harvest, in the micro-life of the forest floor. At Tierra Viva, we work from the root through regenerative agroforestry and functional biodiversity.",
			kicker: "Quality is cultivated.",
		},
		process: {
			title: "From living soil to batch code",
			steps: [
				{
					title: "Farmer Field School",
					body: "Farmers in Manabí learn syntropic agroforestry: resilient plots that regenerate soil and reduce dependence on outside chemical inputs.",
					alt: "Two farmers planting cacao seedlings in a new agroforestry plot.",
				},
				{
					title: "Cacao arrives fresh, in its pulp",
					body: "Cacao from the program reaches our collection center fresh, still wrapped in its pulp (en baba). Pooling it gives each fermentation the volume it needs to reach the right temperature.",
					alt: "Hands holding fresh cacao beans over a fermentation box.",
				},
				{
					title: "Adaptive fermentation",
					body: "Each batch ferments in wooden boxes for about five and a half days. We check it daily and adjust the turning to what it needs, working with the microorganisms that come from the soil.",
					alt: "Cacao beans being turned with a shovel during fermentation.",
				},
				{
					title: "Protected sun drying",
					body: "The beans dry in the sun inside UV-protected solar dryers, known locally as marquesinas. Slow, sheltered drying keeps the quality built in every earlier stage.",
					alt: "A team member inside the solar dryer holding a cacao pod.",
				},
				{
					title: "Batch code and traceability",
					body: "The code is assigned during fermentation and stays with the cacao through drying, quality control and shipping. It names the plots of origin, the days the batch was turned and the cut test it passed.",
					alt: "Two team members checking a batch of cacao.",
				},
			],
		},
		product: {
			eyebrow: "The cacao",
			title: "Premium Nacional, fino de aroma",
			mock: "Commercial specifications are defined by batch.",
			headline: [
				["Nacional", "Genetics"],
				["Premium", "Paid at origin"],
				["Syntropic", "Growing system"],
				["Batch code", "Traceability"],
			],
			sensoryLabel: "Value",
			sensory: "Genetics, living soils, farmer recognition and a careful post-harvest process.",
			open: "What sits behind the batch",
			close: "Hide details",
			groups: [
				{
					title: "Growing and post-harvest",
					rows: [
						["Variety", "Nacional, fino de aroma"],
						["Growing system", "Syntropic agroforestry"],
						["Training", "Farmer Field School"],
						["Fermentation", "Wooden boxes, about 5.5 days, adjusted by batch"],
					],
				},
				{
					title: "Quality and recognition",
					rows: [
						["Origin", "Manabí, Ecuador"],
						["Arrival", "Fresh, in its pulp (en baba)"],
						["Drying", "Sun-dried in UV-protected solar dryers"],
						["Recognition", "Premium paid at origin"],
					],
				},
				{
					title: "Living system",
					rows: [
						["Soil", "Regenerated while reducing dependence on outside chemical inputs"],
						["Biodiversity", "Habitat for insects, birds and mammals"],
						["Water", "Cultivation that cares for water"],
						["People", "Care for the people who work it"],
					],
				},
			],
		},
		traceability: {
			eyebrow: "Traceability",
			title: "Every batch carries its own record",
			body1:
				"A batch code is assigned at fermentation and stays with the beans through drying, quality control and shipping. Given the code, we can name the plots the pods came from, the days the batch was turned, and the cut test it passed.",
			body2: "For a maker, that is the difference between a story about origin and a record of it.",
			mock: "Example batch code",
			parts: [
				["TV", "Tierra Viva"],
				["MAN", "Manabí"],
				["2026", "Harvest year"],
				["014", "Batch"],
			],
		},
		allies: {
			title: "The growers",
			items: [
				{
					name: "Finca La Herradura",
					place: "Río Grande, Chone",
					body: "Eight hectares under mixed canopy, worked by the Zambrano family since 1998. Joined the centralized fermentation programme in its first season.",
				},
				{
					name: "Asociación San Lorenzo",
					place: "Canuto, Manabí",
					body: "Fourteen smallholders pooling harvest into shared collection days, which is what makes a single fermentation protocol possible across small plots.",
				},
				{
					name: "Finca El Aromo",
					place: "Tosagua, Manabí",
					body: "A recovery plot: old commodity-clone cacao being grafted back to Nacional, with shade species planted between rows.",
				},
			],
			certLabel: "Certifications in process",
			certs: ["Organic", "Rainforest Alliance", "Export registry", "Laboratory analysis"],
		},
		cta: {
			eyebrow: "Premium begins in the field",
			title: "Get to know Tierra Viva cacao",
			subtitle: "Ask about the origin, post-harvest process and traceability behind each batch.",
			button: "Request batch information",
		},
		contact: {
			eyebrow: "Who we work with",
			audiences: ["Fine chocolate brands", "Craft chocolate makers", "Importers and traders"],
		},
		footer: {
			back: "Tierra Viva Cacao Co., back to top",
			line: "Cacao that carries its own record, from Manabí to your factory.",
			contact: "Get in touch",
			page: "On this page",
			where: "Where we are",
			origin: "Origin",
			process: "Process",
			cacao: "The cacao",
			traceability: "Traceability",
			coast: "Pacific coast of Ecuador",
			harvest: "Harvest: March to July, October to December",
		},
		modal: {
			close: "Close",
			eyebrow: "Request batch information",
			title: "Tell us what you want to know",
			intro:
				"Volume and timing are enough to start. We come back with the current batch details and availability.",
			name: "Name",
			company: "Company",
			country: "Country",
			email: "Email",
			volume: "Estimated volume",
			volumePlaceholder: "Tonnes per year",
			help: "Approximate is fine. It sets which lots we quote.",
			message: "Message",
			submit: "Request information",
			required: "This one is required.",
			invalidEmail: "Check the email address.",
			demo: "Demo form. Sending is wired up once the real inbox exists.",
		},
	},
	es: {
		meta: {
			title: "Tierra Viva Cacao Co. Cacao premium desde un sistema vivo.",
			description:
				"Cacao premium Nacional fino de aroma de Manabí, Ecuador. Farmer Field School, agroforestería sintrópica, fermentación adaptativa y trazabilidad por código de lote.",
		},
		skip: "Ir al contenido",
		nav: {
			logo: "Tierra Viva, cacao regenerativo desde el origen",
			label: "Navegación principal",
			menu: "Menú",
			language: "Idioma",
			links: [
				["#origin", "Origen"],
				["#process", "Proceso"],
				["#cacao", "Cacao"],
				["#traceability", "Trazabilidad"],
				["#contact", "Contacto"],
			],
			request: "Solicitar información del lote",
		},
		hero: {
			eyebrow: "Manabí, Ecuador · Farmer Field School",
			title: "Cacao premium, cultivado en un sistema vivo",
			subtitle: "Genética Nacional, agroforestería sintrópica y fermentación adaptativa.",
			cta: "Conoce cómo trabajamos",
			video: "Video: cosecha, fermentación y secado en Tierra Viva",
			pause: "Pausar video",
			play: "Reproducir video",
		},
		credentials: {
			label: "Credenciales del cacao",
			items: [
				["Origen", "Manabí, Ecuador"],
				["Genética", "Nacional, fino de aroma"],
				["Sistema de cultivo", "Agroforestería sintrópica"],
				["Poscosecha", "Fermentación adaptativa"],
			],
		},
		value: [
			{
				title: "Todo nace de ayudar a los agricultores",
				body: "En el Farmer Field School, agricultores de Manabí aprenden agroforestería sintrópica: sistemas más resilientes que regeneran el suelo y reducen la dependencia de insumos químicos externos.",
			},
			{
				title: "Poscosecha centralizada, adaptada a cada lote",
				body: "Reunimos el cacao de estas parcelas para tener el volumen que exige una buena fermentación. Cada lote se observa y se trabaja según lo que necesita.",
			},
		],
		manifesto: {
			opening:
				"Todo nace de ayudar a los agricultores: enseñar el sistema, cuidar el suelo y reconocer el trabajo detrás de cada mazorca.",
			phrase: "Premium desde un sistema vivo",
			body: "Nuestro cacao viene de las parcelas del Farmer Field School: sistemas de agroforestería sintrópica que regeneran el suelo, sostienen la biodiversidad y cuidan el agua y a las personas.",
			close: "El premium empieza en la tierra y continúa en cada etapa del cuidado.",
		},
		school: {
			title: "Antes de la empresa, una escuela en el campo",
			intro:
				"Tierra Viva nace del Farmer Field School, una escuela de campo donde pequeños agricultores de Manabí aprenden a cultivar cacao dentro de un bosque diverso que reconstruye el suelo en lugar de agotarlo.",
			timelineLabel: "Cómo creció el programa",
			timeline: [
				["2016", "Después del terremoto", "El trabajo de ayuda tras el terremoto mostró tierras desgastadas por la ganadería y los agroquímicos, pocas oportunidades y jóvenes que dejaban el campo."],
				["2017", "Una finca base", "Los Arboleros, una finca de Manabí que estuvo degradada, se convirtió en la base de campo. Allí se probaron los métodos de cultivo hasta 2024."],
				["2025", "La primera Escuela de Campo", "25 agricultores en cinco núcleos sembraron parcelas de 30 por 30 metros: cacao fino de aroma junto a frutales, maderables y árboles de rápido crecimiento que alimentan el suelo."],
				["2026", "Una red liderada por agricultores", "Se sumaron 85 agricultores más. Diez del primer grupo se convirtieron en promotores que convocan mingas, monitorean parcelas y acompañan a sus vecinos."],
				["Hoy", "Tierra Viva", "El cacao de estas parcelas necesitaba un camino justo al mercado. Tierra Viva lo reúne, lo fermenta con cuidado y paga un premium por él."],
			],
			statsLabel: "El programa en cifras",
			stats: [
				["125+", "agricultores formados"],
				["40+", "comunidades rurales"],
				["25.000+", "árboles sembrados"],
				["93%", "de supervivencia de los cacaos en la muestra monitoreada"],
			],
			partners:
				"El Farmer Field School lo llevan adelante Building Carbon y el Regeneration Field Institute, junto a la finca Los Arboleros, Rotary y EkoRural.",
			source: "Cifras del programa según Building Carbon",
			groupAlt: "Agricultores de la Escuela de Campo reunidos en una parcela de Manabí.",
			aerialAlt: "Vista aérea de parcelas agroforestales jóvenes en Manabí.",
		},
		origin: {
			alt: "Árboles de cacao bajo sombra nativa en la finca Tierra Viva, en Manabí.",
			carouselAlts: [
				"Un agricultor cosecha una mazorca madura bajo el dosel en Manabí.",
				"Mazorcas recién cosechadas, amarillas, naranjas y rojas, sobre el suelo del bosque.",
				"Un agricultor explica su parcela a un grupo del Farmer Field School.",
			],
			carouselLabel: "Imágenes de nuestra historia",
			previous: "Imagen anterior",
			next: "Imagen siguiente",
			title: "Creada para reconocer el trabajo detrás de cada mazorca",
			body1:
				"Los agricultores del programa cultivan su cacao con mucho cuidado, pero una parcela pequeña casi nunca alcanza el volumen para una buena fermentación. Vendido por separado, termina en un centro de acopio al precio de siempre, y ese cuidado no se paga.",
			body2:
				"Tierra Viva nació para cambiar eso. Reunimos el cacao, centralizamos la poscosecha y pagamos un premium por lo que cada agricultor ha construido: genética Nacional, suelo regenerado, biodiversidad, agua y cuidado de quienes trabajan la tierra.",
			pending: "Farmer Field School · Agroforestería sintrópica · Manabí",
		},
		flower: {
			alt: "Flores de cacao que brotan directamente de la corteza del tronco.",
			caption: "de las flores se convierten en mazorcas",
			body1:
				"Una flor de cacao mide apenas unos milímetros. Su polinización depende de pequeñas mosquitas que solo prosperan en suelos vivos y ecosistemas equilibrados. Un solo árbol puede producir cientos de flores. Menos del 5% llega a convertirse en mazorca.",
			body2:
				"El rendimiento del cacao empieza antes de la cosecha, en la microvida del suelo del bosque. En Tierra Viva, trabajamos desde la raíz mediante agroforestería regenerativa y biodiversidad funcional.",
			kicker: "La calidad se cultiva.",
		},
		process: {
			title: "Del suelo vivo al código de lote",
			steps: [
				{
					title: "Farmer Field School",
					body: "Agricultores de Manabí aprenden agroforestería sintrópica: parcelas resilientes que regeneran el suelo y reducen la dependencia de insumos químicos externos.",
					alt: "Dos agricultores siembran plántulas de cacao en una parcela agroforestal nueva.",
				},
				{
					title: "El cacao llega en baba",
					body: "El cacao del programa llega fresco, en baba, a nuestro centro de acopio. Al reunirlo, cada fermentación tiene el volumen que necesita para alcanzar la temperatura adecuada.",
					alt: "Manos que sostienen granos de cacao fresco sobre un cajón de fermentación.",
				},
				{
					title: "Fermentación adaptativa",
					body: "Cada lote fermenta en cajones de madera durante unos cinco días y medio. Lo revisamos a diario y ajustamos los volteos según lo que necesita, acompañando a los microorganismos que vienen del suelo.",
					alt: "Granos de cacao volteados con una pala durante la fermentación.",
				},
				{
					title: "Secado al sol protegido",
					body: "Los granos se secan al sol dentro de marquesinas con protección UV. Un secado lento y protegido conserva la calidad construida en cada etapa anterior.",
					alt: "Una integrante del equipo dentro de la marquesina sostiene una mazorca.",
				},
				{
					title: "Código de lote y trazabilidad",
					body: "El código se asigna durante la fermentación y acompaña al cacao durante el secado, el control de calidad y el envío. Permite identificar las parcelas de origen, los días de volteo y la prueba de corte aprobada.",
					alt: "Dos integrantes del equipo revisan un lote de cacao.",
				},
			],
		},
		product: {
			eyebrow: "El cacao",
			title: "Premium Nacional, fino de aroma",
			mock: "Las especificaciones comerciales se definen por lote.",
			headline: [
				["Nacional", "Genética"],
				["Premium", "Pagado en origen"],
				["Sintrópico", "Sistema de cultivo"],
				["Código de lote", "Trazabilidad"],
			],
			sensoryLabel: "Valor",
			sensory: "Genética, suelo vivo, reconocimiento al agricultor y una poscosecha cuidada.",
			open: "Qué hay detrás del lote",
			close: "Ocultar detalles",
			groups: [
				{
					title: "Cultivo y poscosecha",
					rows: [
						["Variedad", "Nacional, fino de aroma"],
						["Sistema de cultivo", "Agroforestería sintrópica"],
						["Formación", "Farmer Field School"],
						["Fermentación", "Cajones de madera, unos 5,5 días, ajustada por lote"],
					],
				},
				{
					title: "Calidad y reconocimiento",
					rows: [
						["Origen", "Manabí, Ecuador"],
						["Llegada", "Fresco, en baba"],
						["Secado", "Al sol en marquesinas con protección UV"],
						["Reconocimiento", "Premium pagado en origen"],
					],
				},
				{
					title: "Sistema vivo",
					rows: [
						["Suelo", "Regenerado al reducir la dependencia de insumos químicos externos"],
						["Biodiversidad", "Hogar para insectos, aves y mamíferos"],
						["Agua", "Un cultivo que cuida el agua"],
						["Personas", "Cuidado para quienes lo trabajan"],
					],
				},
			],
		},
		traceability: {
			eyebrow: "Trazabilidad",
			title: "Cada lote lleva su propio registro",
			body1:
				"El código de lote se asigna durante la fermentación y acompaña a los granos durante el secado, el control de calidad y el envío. A partir de ese código podemos identificar las parcelas de origen, los días de volteo del lote y la prueba de corte que aprobó.",
			body2:
				"Para un fabricante, esa es la diferencia entre contar una historia sobre el origen y tener un registro de él.",
			mock: "Código de lote de ejemplo",
			parts: [
				["TV", "Tierra Viva"],
				["MAN", "Manabí"],
				["2026", "Año de cosecha"],
				["014", "Lote"],
			],
		},
		allies: {
			title: "Los productores",
			items: [
				{
					name: "Finca La Herradura",
					place: "Río Grande, Chone",
					body: "Ocho hectáreas bajo dosel mixto, trabajadas por la familia Zambrano desde 1998. Se integró al programa de fermentación centralizada en su primera temporada.",
				},
				{
					name: "Asociación San Lorenzo",
					place: "Canuto, Manabí",
					body: "Catorce pequeños productores reúnen su cosecha en jornadas compartidas. Así es posible aplicar un solo protocolo de fermentación en parcelas pequeñas.",
				},
				{
					name: "Finca El Aromo",
					place: "Tosagua, Manabí",
					body: "Una parcela en recuperación: el cacao de clones comerciales antiguos se reinjerta con Nacional y se plantan especies de sombra entre las hileras.",
				},
			],
			certLabel: "Certificaciones en proceso",
			certs: ["Orgánico", "Rainforest Alliance", "Registro de exportación", "Análisis de laboratorio"],
		},
		cta: {
			eyebrow: "El premium comienza en la tierra",
			title: "Conoce el cacao de Tierra Viva",
			subtitle: "Consulta el origen, la poscosecha y la trazabilidad detrás de cada lote.",
			button: "Solicitar información del lote",
		},
		contact: {
			eyebrow: "Con quién trabajamos",
			audiences: ["Marcas de chocolate fino", "Productores de chocolate artesanal", "Importadores y comercializadores"],
		},
		footer: {
			back: "Tierra Viva Cacao Co., volver arriba",
			line: "Cacao con un registro propio, desde Manabí hasta tu fábrica.",
			contact: "Hablemos",
			page: "En esta página",
			where: "Dónde estamos",
			origin: "Origen",
			process: "Proceso",
			cacao: "El cacao",
			traceability: "Trazabilidad",
			coast: "Costa del Pacífico de Ecuador",
			harvest: "Cosecha: marzo a julio, octubre a diciembre",
		},
		modal: {
			close: "Cerrar",
			eyebrow: "Solicitar información del lote",
			title: "Cuéntanos qué quieres conocer",
			intro:
				"El volumen y el momento de compra bastan para comenzar. Te responderemos con los detalles y la disponibilidad del lote actual.",
			name: "Nombre",
			company: "Empresa",
			country: "País",
			email: "Correo electrónico",
			volume: "Volumen estimado",
			volumePlaceholder: "Toneladas por año",
			help: "Un aproximado es suficiente. Nos permite saber qué lotes cotizar.",
			message: "Mensaje",
			submit: "Solicitar información",
			required: "Este campo es obligatorio.",
			invalidEmail: "Revisa la dirección de correo.",
			demo: "Formulario de demostración. El envío se activará cuando exista el buzón definitivo.",
		},
	},
} as const;
