import type { Locale } from "@/lib/i18n/config";
import type { Project } from "./types";

/**
 * Translated listing copy. English lives in projects.ts; anything missing
 * here falls back to it. Project and company names stay in English.
 */
type Copy = {
  summary: string;
  description: string;
  story: string;
  propertyType: string;
  updates: Record<string, { title: string; body: string }>;
  developer: { headquarters: string; focus: string; bio: string; vision: string };
};

const places: Record<Exclude<Locale, "en">, Record<string, string>> = {
  ar: {
    Dubai: "دبي",
    "Abu Dhabi": "أبوظبي",
    Sharjah: "الشارقة",
    "Dubai Marina": "دبي مارينا",
    "Al Reem Island": "جزيرة الريم",
    "Dubai Hills Estate": "دبي هيلز إستيت",
    "Yas Island": "جزيرة ياس",
    Aljada: "الجادة",
  },
  es: { Dubai: "Dubái", "Abu Dhabi": "Abu Dabi", "Al Reem Island": "Isla Al Reem", "Yas Island": "Isla Yas" },
  fr: { Dubai: "Dubaï", "Abu Dhabi": "Abou Dabi", Sharjah: "Charjah", "Al Reem Island": "Île d'Al Reem", "Yas Island": "Île de Yas" },
};

const copy: Record<Exclude<Locale, "en">, Record<string, Copy>> = {
  es: {
    "proj-marina": {
      summary: "48 apartamentos de alquiler a largo plazo, a dos calles de Dubai Marina.",
      description:
        "Un edificio residencial comprado en obra gris y terminado para alquiler a largo plazo. Los ingresos se modelan a partir del alquiler tras la entrega.",
      story:
        "El edificio está a dos calles del paseo de la Marina, así que el modelo asume alquiler a largo plazo y no turismo de estancias cortas. La financiación de muestra cubre el acabado pendiente: cocinas, baños y zonas comunes. El título se verificó con los registros del Departamento de Tierras y no había cargas sobre la parcela en ese expediente. Nada de esto es una previsión de alquiler, ocupación o precio de venta futuro. Si una financiación real no llegara a tiempo, el producto está diseñado para devolver el dinero retenido en lugar de gastarlo.",
      propertyType: "Edificio residencial",
      updates: {
        "u-marina-1": {
          title: "Contrato de acabados firmado",
          body: "El contratista de cocinas y baños está confirmado. Las obras empiezan tras la siguiente fase de financiación.",
        },
        "u-marina-2": {
          title: "Revisión del título completada",
          body: "Los registros del Departamento de Tierras coinciden con el expediente del vendedor. No hay cargas sobre la parcela.",
        },
      },
      developer: {
        headquarters: "Dubái",
        focus: "Apartamentos de gama media para alquiler a largo plazo",
        bio: "Promotor residencial de Dubái que compra edificios en obra gris y los termina para familias que alquilan durante años, no semanas. El equipo se encarga de acabados, alquiler y gestión del edificio.",
        vision: "Viviendas que siguen alquiladas porque la gente quiere vivir en ellas. Construimos primero para el inquilino, y los números llegan después.",
      },
    },
    "proj-reem": {
      summary: "Una planta de oficinas Grado A ocupadas en la isla Al Reem.",
      description:
        "La financiación refinancia una planta ya ocupada en lugar de abrir una obra. Los principales riesgos modelados son la vacancia y el alquiler, no los retrasos de construcción.",
      story:
        "Tres inquilinos ocupan la mayor parte de la planta y el contrato más corto del expediente tiene 22 meses restantes. La ilustración asume que esos contratos continúan y que las revisiones de renta se mantienen en una banda estrecha. La vacancia, la salida de un inquilino o un mercado de oficinas más débil en Abu Dabi moverían el resultado en sentido contrario. ChesState aún no tiene licencia para aceptar este dinero.",
      propertyType: "Oficinas",
      updates: {
        "u-reem-1": {
          title: "Contratos de alquiler revisados",
          body: "Tres inquilinos cubren el 91% de la planta. El contrato más corto tiene 22 meses restantes.",
        },
      },
      developer: {
        headquarters: "Abu Dabi",
        focus: "Oficinas Grado A con contratos corporativos largos",
        bio: "Especialista en oficinas de Abu Dabi que compra plantas ocupadas, mantiene a los inquilinos y mejora el espacio a su alrededor.",
        vision: "Una oficina es un servicio, no un cascarón. Un inquilino que renueva vale más que cualquier reforma.",
      },
    },
    "proj-hills": {
      summary: "Cuatro villas familiares en una parcela de Dubai Hills Estate.",
      description:
        "La financiación cubre la construcción y los acabados pendientes, no el terreno. Pensado como inversión a largo plazo con alquileres familiares de dos años.",
      story:
        "Cuatro villas familiares comparten una parcela en Dubai Hills Estate. En la muestra, el terreno ya está adquirido y el dinero iría a estructura, acabados y los primeros alquileres. La obra puede retrasarse, un contratista puede costar más de lo previsto y el mercado familiar puede enfriarse antes de alquilar las villas.",
      propertyType: "Villa",
      updates: {
        "u-hills-1": {
          title: "Inspección estructural programada",
          body: "El ingeniero visita la obra la primera semana de octubre. Las fotos se publicarán tras la aprobación.",
        },
      },
      developer: {
        headquarters: "Dubái",
        focus: "Pequeños conjuntos de villas familiares",
        bio: "Constructor boutique de villas en Dubai Hills Estate y Arabian Ranches. Construye pocas casas a la vez y las mantiene como alquileres familiares a largo plazo.",
        vision: "Menos casas, bien construidas. Una familia que se queda cinco años es la mejor reseña que puede tener una villa.",
      },
    },
    "proj-yas": {
      summary: "Suites con servicios en el frente marítimo de la isla Yas.",
      description:
        "Los ingresos se modelan con estancias cortas, no con contratos anuales, así que se moverían con el turismo. Se muestra como un perfil de riesgo distinto, no como una promesa.",
      story:
        "Las suites dan a Yas Harbour. En el modelo, los ingresos provienen de estancias cortas, así que suben y bajan con el turismo, los eventos y el operador del edificio. Un borrador de acuerdo con un operador forma parte de la muestra y no está firmado. Un buen año en el gráfico no es un año con el que se pueda contar.",
      propertyType: "Hostelería",
      updates: {
        "u-yas-1": {
          title: "Términos con el operador acordados",
          body: "El operador hotelero aceptó el borrador. El acuerdo no se firma hasta que cierre la financiación.",
        },
      },
      developer: {
        headquarters: "Abu Dabi",
        focus: "Suites con servicios y hostelería frente al mar",
        bio: "Promotor hotelero del frente marítimo de Abu Dabi. Construye suites con servicios y se asocia con operadores consolidados para gestionarlas.",
        vision: "Llevar a la gente al agua y darle un motivo para volver. La buena hostelería empieza con la vista y termina con el servicio.",
      },
    },
    "proj-aljada": {
      summary: "Locales comerciales a pie de calle junto al parque lineal de Aljada, en Sharjah.",
      description:
        "Tiendas a pie de calle a lo largo de un parque lineal. La muestra asume el paso de vecinos del barrio, no un centro comercial de destino.",
      story:
        "Los locales están en la planta baja del paseo ajardinado de Aljada, en Sharjah. La ilustración depende de que el parque siga concurrido y de que los contratos de los locales se firmen tras la financiación. Un tramo tranquilo del paseo o un inquilino que nunca abre cambiarían el panorama. No es una tienda real, ni una financiación completada, ni una oferta.",
      propertyType: "Comercio",
      updates: {
        "u-aljada-1": {
          title: "Objetivo alcanzado",
          body: "La financiación cerró en el objetivo. Ya se puede solicitar el pago a la cuenta del proyecto.",
        },
      },
      developer: {
        headquarters: "Sharjah",
        focus: "Comercio de barrio junto a parques y paseos",
        bio: "Promotor de Sharjah especializado en locales a pie de calle en nuevas comunidades: cafeterías, farmacias y tiendas de uso diario.",
        vision: "Comercio al que se llega caminando. La mejor tienda es la que está de camino a casa.",
      },
    },
  },
  fr: {
    "proj-marina": {
      summary: "48 appartements en location longue durée, à deux rues de Dubai Marina.",
      description:
        "Un immeuble résidentiel acheté au stade du gros œuvre et aménagé pour la location longue durée. Les revenus sont modélisés à partir des loyers après la livraison.",
      story:
        "L'immeuble se trouve à deux rues de la promenade de la Marina : le modèle suppose donc une location longue durée plutôt que du tourisme de courte durée. La levée d'exemple couvre les finitions restantes : cuisines, salles de bain et parties communes. Le titre a été vérifié auprès du Land Department, sans aucune charge sur la parcelle dans ce dossier. Rien de tout cela n'est une prévision de loyer, d'occupation ou de prix de revente. Si une vraie levée manquait son échéance, le produit est conçu pour restituer les fonds plutôt que de les dépenser.",
      propertyType: "Immeuble résidentiel",
      updates: {
        "u-marina-1": {
          title: "Contrat de finitions signé",
          body: "L'entreprise pour les cuisines et salles de bain est retenue. Les travaux démarrent après la prochaine étape de financement.",
        },
        "u-marina-2": {
          title: "Vérification du titre terminée",
          body: "Les registres du Land Department correspondent au dossier du vendeur. Aucune charge ne pèse sur la parcelle.",
        },
      },
      developer: {
        headquarters: "Dubaï",
        focus: "Appartements milieu de gamme pour la location longue durée",
        bio: "Promoteur résidentiel de Dubaï qui achète des immeubles au stade du gros œuvre et les termine pour des familles qui louent pendant des années. L'équipe gère les finitions, la location et la gestion de l'immeuble.",
        vision: "Des logements qui restent loués parce que les gens veulent y vivre. Nous construisons d'abord pour le locataire, les chiffres suivent.",
      },
    },
    "proj-reem": {
      summary: "Un plateau de bureaux Grade A occupés sur l'île d'Al Reem.",
      description:
        "La levée refinance un plateau déjà occupé au lieu d'ouvrir un chantier. Les principaux risques modélisés sont la vacance et les loyers, pas les retards de construction.",
      story:
        "Trois locataires occupent l'essentiel du plateau, et le bail le plus court du dossier court encore 22 mois. L'illustration suppose que ces baux se poursuivent et que les révisions de loyer restent dans une fourchette étroite. Une vacance, le départ d'un locataire ou un marché de bureaux plus faible à Abou Dabi feraient évoluer le résultat dans l'autre sens. ChesState n'est pas encore autorisée à recevoir ces fonds.",
      propertyType: "Bureaux",
      updates: {
        "u-reem-1": {
          title: "Baux examinés",
          body: "Trois locataires couvrent 91 % du plateau. Le bail le plus court court encore 22 mois.",
        },
      },
      developer: {
        headquarters: "Abou Dabi",
        focus: "Bureaux Grade A avec de longs baux d'entreprise",
        bio: "Spécialiste des bureaux à Abou Dabi qui achète des plateaux occupés, garde les locataires et améliore les espaces autour d'eux.",
        vision: "Un bureau est un service, pas une coque vide. Un locataire qui renouvelle vaut plus que n'importe quelle rénovation.",
      },
    },
    "proj-hills": {
      summary: "Quatre villas familiales sur une parcelle de Dubai Hills Estate.",
      description:
        "La levée couvre la construction et les finitions restantes, pas le terrain. Conçu pour une détention longue avec des locations familiales de deux ans.",
      story:
        "Quatre villas familiales partagent une parcelle à Dubai Hills Estate. Dans l'exemple, le terrain est déjà acquis et les fonds iraient à la structure, aux finitions et aux premières locations. Le chantier peut prendre du retard, un entrepreneur peut coûter plus que prévu et le marché familial peut ralentir avant la mise en location.",
      propertyType: "Villa",
      updates: {
        "u-hills-1": {
          title: "Inspection de la structure planifiée",
          body: "L'ingénieur passe la première semaine d'octobre. Les photos seront publiées après validation.",
        },
      },
      developer: {
        headquarters: "Dubaï",
        focus: "Petits ensembles de villas familiales",
        bio: "Constructeur de villas haut de gamme à Dubai Hills Estate et Arabian Ranches. Il construit quelques maisons à la fois et les conserve en location familiale longue durée.",
        vision: "Moins de maisons, mieux construites. Une famille qui reste cinq ans est le meilleur avis qu'une villa puisse recevoir.",
      },
    },
    "proj-yas": {
      summary: "Suites avec services sur le front de mer de l'île de Yas.",
      description:
        "Les revenus sont modélisés sur des séjours courts, pas des baux annuels : ils suivraient donc le tourisme. Présenté comme un profil de risque différent, pas comme une promesse.",
      story:
        "Les suites donnent sur Yas Harbour. Dans le modèle, les revenus viennent de séjours courts : ils montent et descendent avec le tourisme, les événements et l'exploitant de l'immeuble. Un projet d'accord avec un exploitant fait partie de l'exemple et n'est pas signé. Une bonne année sur le graphique n'est pas une année sur laquelle compter.",
      propertyType: "Hôtellerie",
      updates: {
        "u-yas-1": {
          title: "Conditions de l'exploitant acceptées",
          body: "L'exploitant hôtelier a accepté le projet de conditions. L'accord n'est signé qu'à la clôture de la levée.",
        },
      },
      developer: {
        headquarters: "Abou Dabi",
        focus: "Suites avec services et hôtellerie en front de mer",
        bio: "Promoteur hôtelier du front de mer d'Abou Dabi. Il construit des suites avec services et s'associe à des exploitants reconnus pour les gérer.",
        vision: "Amener les gens au bord de l'eau et leur donner une raison de revenir. La bonne hôtellerie commence par la vue et se termine par le service.",
      },
    },
    "proj-aljada": {
      summary: "Commerces en rez-de-chaussée le long du parc linéaire d'Aljada, à Charjah.",
      description:
        "Des boutiques en rez-de-chaussée le long d'un parc linéaire. L'exemple suppose un passage de quartier, pas un centre commercial de destination.",
      story:
        "Les commerces se trouvent au rez-de-chaussée de la promenade-jardin d'Aljada, à Charjah. L'illustration dépend de la fréquentation du parc et de la signature des baux après la levée. Une portion calme de la promenade ou un locataire qui n'ouvre jamais changeraient le tableau. Ce n'est ni un commerce réel, ni une levée terminée, ni une offre.",
      propertyType: "Commerce",
      updates: {
        "u-aljada-1": {
          title: "Objectif atteint",
          body: "La levée a clôturé à l'objectif. Le versement sur le compte du projet peut maintenant être demandé.",
        },
      },
      developer: {
        headquarters: "Charjah",
        focus: "Commerces de proximité le long des parcs et promenades",
        bio: "Promoteur de Charjah spécialisé dans les commerces de rez-de-chaussée des nouveaux quartiers : cafés, pharmacies et commerces du quotidien.",
        vision: "Des commerces où l'on va à pied. La meilleure boutique est celle qui se trouve sur le chemin du retour.",
      },
    },
  },
  ar: {
    "proj-marina": {
      summary: "48 شقة للإيجار طويل الأمد، على بعد شارعين من دبي مارينا.",
      description:
        "مبنى سكني اشتُري في مرحلة الهيكل وجرى تشطيبه للإيجار طويل الأمد. يُحتسب الدخل في النموذج من الإيجار بعد التسليم.",
      story:
        "يقع المبنى على بعد شارعين من ممشى المارينا، لذلك يفترض النموذج إيجاراً طويل الأمد لا سياحة قصيرة. يغطي التمويل التجريبي أعمال التشطيب المتبقية: المطابخ والحمامات والطوابق المشتركة. جرى التحقق من سند الملكية في سجلات دائرة الأراضي، ولم يكن على قطعة الأرض أي رهن في ذلك الملف. لا يُعد أي من ذلك توقعاً للإيجار أو الإشغال أو سعر البيع مستقبلاً. وإذا فات تمويل حقيقي موعده، صُمّم المنتج لإعادة الأموال المحتجزة بدلاً من صرفها.",
      propertyType: "مبنى سكني",
      updates: {
        "u-marina-1": {
          title: "توقيع عقد التشطيبات",
          body: "تم تثبيت مقاول المطابخ والحمامات. تبدأ الأعمال بعد مرحلة التمويل التالية.",
        },
        "u-marina-2": {
          title: "اكتمال التحقق من الملكية",
          body: "سجلات دائرة الأراضي تطابق ملف البائع. لا توجد أي رهون على قطعة الأرض.",
        },
      },
      developer: {
        headquarters: "دبي",
        focus: "شقق متوسطة الفئة مصممة للإيجار طويل الأمد",
        bio: "مطوّر سكني في دبي يشتري المباني في مرحلة الهيكل ويُكملها لعائلات تستأجر لسنوات لا لأسابيع. يتولى الفريق التشطيب والتأجير وإدارة المبنى معاً.",
        vision: "منازل تبقى مؤجرة لأن الناس يريدون العيش فيها. نبني للمستأجر أولاً، والأرقام تأتي بعد ذلك.",
      },
    },
    "proj-reem": {
      summary: "طابق مكاتب من الفئة A مؤجَّر بالكامل تقريباً في جزيرة الريم.",
      description:
        "يعيد هذا التمويل تمويل طابق مشغول بدلاً من فتح موقع بناء. أبرز المخاطر في النموذج هي الشغور والإيجار، لا تأخر البناء.",
      story:
        "يشغل ثلاثة مستأجرين معظم الطابق، وأقصر عقد متبقٍ في الملف التجريبي مدته 22 شهراً. يفترض النموذج استمرار هذه العقود وبقاء مراجعات الإيجار ضمن نطاق ضيق. الشغور أو مغادرة مستأجر أو تراجع سوق المكاتب في أبوظبي قد يغيّر النتيجة في الاتجاه المعاكس. ChesState غير مرخصة بعد لقبول هذه الأموال.",
      propertyType: "مكاتب",
      updates: {
        "u-reem-1": {
          title: "مراجعة ملف عقود الإيجار",
          body: "يغطي ثلاثة مستأجرين 91% من الطابق. أقصر عقد متبقٍ مدته 22 شهراً.",
        },
      },
      developer: {
        headquarters: "أبوظبي",
        focus: "مكاتب من الفئة A بعقود شركات طويلة",
        bio: "متخصص في المكاتب في أبوظبي يشتري طوابق مشغولة، ويحافظ على المستأجرين، ويطوّر المساحات من حولهم.",
        vision: "المكتب خدمة وليس مجرد هيكل. المستأجر الذي يجدد عقده أثمن من أي تجديد.",
      },
    },
    "proj-hills": {
      summary: "أربع فلل عائلية على قطعة أرض واحدة في دبي هيلز إستيت.",
      description:
        "يغطي التمويل أعمال البناء والتشطيب المتبقية، لا الأرض. مصمم للاحتفاظ طويل الأمد مع عقود إيجار عائلية لمدة عامين.",
      story:
        "تتشارك أربع فلل عائلية قطعة أرض واحدة في دبي هيلز إستيت. في هذا المثال، الأرض مملوكة بالفعل، وتذهب الأموال إلى الهيكل والتشطيبات وأول عقود الإيجار. قد يتأخر البناء، وقد تزيد تكلفة المقاول عن الملف، وقد يتباطأ سوق العائلات قبل تأجير الفلل.",
      propertyType: "فيلا",
      updates: {
        "u-hills-1": {
          title: "حجز موعد فحص الهيكل",
          body: "يزور المهندس الموقع في الأسبوع الأول من أكتوبر. ستُنشر الصور بعد الاعتماد.",
        },
      },
      developer: {
        headquarters: "دبي",
        focus: "مجمعات صغيرة من الفلل العائلية",
        bio: "مطوّر فلل بوتيكي في دبي هيلز إستيت والمرابع العربية. يبني عدداً قليلاً من المنازل في كل مرة ويحتفظ بها كإيجارات عائلية طويلة الأمد.",
        vision: "منازل أقل، مبنية بإتقان. العائلة التي تبقى خمس سنوات هي أفضل شهادة لأي فيلا.",
      },
    },
    "proj-yas": {
      summary: "أجنحة فندقية مخدومة على واجهة جزيرة ياس البحرية.",
      description:
        "يُحتسب الدخل من الإقامات القصيرة لا العقود السنوية، لذا يتحرك مع السياحة. معروض هنا كنمط مخاطر مختلف، لا كوعد.",
      story:
        "تطل الأجنحة على ميناء ياس. في النموذج، يأتي الدخل من الإقامات القصيرة، فيرتفع وينخفض مع السياحة والفعاليات والجهة المشغّلة للمبنى. مسودة الاتفاق مع المشغّل جزء من المثال ولم تُوقَّع. السنة الجيدة في الرسم البياني ليست سنة يمكن الاعتماد عليها.",
      propertyType: "ضيافة",
      updates: {
        "u-yas-1": {
          title: "الاتفاق على شروط المشغّل",
          body: "وافق مشغّل الضيافة على مسودة الشروط. لا يُوقَّع الاتفاق إلا بعد إغلاق التمويل.",
        },
      },
      developer: {
        headquarters: "أبوظبي",
        focus: "أجنحة مخدومة وضيافة على الواجهة البحرية",
        bio: "مطوّر ضيافة على الواجهة البحرية في أبوظبي. يبني أجنحة مخدومة ويتعاون مع مشغّلين راسخين لإدارتها.",
        vision: "قرّب الناس من الماء وامنحهم سبباً للعودة. الضيافة الجيدة تبدأ بالإطلالة وتنتهي بالخدمة.",
      },
    },
    "proj-aljada": {
      summary: "محلات تجزئة في الطابق الأرضي على طول الحديقة الطولية في الجادة بالشارقة.",
      description:
        "محلات في الطابق الأرضي على طول حديقة طولية. يفترض المثال حركة مارّة من الحي، لا مركز تسوق مقصوداً.",
      story:
        "تقع المحلات في الطابق الأرضي من ممشى الحديقة في الجادة بالشارقة. يعتمد المثال على بقاء الحديقة مزدحمة وعلى توقيع عقود المحلات بعد التمويل. جزء هادئ من الممشى أو مستأجر لا يفتح أبداً قد يغيّر الصورة. هذه ليست محلات حقيقية، ولا تمويلاً مكتملاً، ولا عرضاً.",
      propertyType: "تجزئة",
      updates: {
        "u-aljada-1": {
          title: "تم بلوغ الهدف",
          body: "أُغلق التمويل عند الهدف. يمكن الآن طلب الصرف إلى حساب المشروع.",
        },
      },
      developer: {
        headquarters: "الشارقة",
        focus: "تجزئة الأحياء على طول الحدائق والممرات",
        bio: "مطوّر في الشارقة متخصص في محلات الطابق الأرضي في المجتمعات الجديدة: مقاهٍ وصيدليات ومتاجر احتياجات يومية.",
        vision: "تجزئة يصل إليها الناس سيراً. أفضل متجر هو الذي يقع في طريقك إلى البيت.",
      },
    },
  },
};

export function placeName(name: string, locale: Locale) {
  if (locale === "en") return name;
  return places[locale][name] ?? name;
}

export function localizeProject(project: Project, locale: Locale): Project {
  if (locale === "en") return project;
  const c = copy[locale][project.id];
  if (!c) return project;
  return {
    ...project,
    summary: c.summary,
    description: c.description,
    story: c.story,
    propertyType: c.propertyType,
    city: placeName(project.city, locale),
    neighborhood: placeName(project.neighborhood, locale),
    updates: project.updates.map((update) => ({
      ...update,
      ...(c.updates[update.id] ?? {}),
    })),
    developer: { ...project.developer, ...c.developer },
  };
}
