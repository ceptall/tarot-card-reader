/* Español 팩 — 자동 병합 파일 (원본: work/lang/es/*.json) */
window.CEP_PACKS = window.CEP_PACKS || {};
window.CEP_PACKS.es = {
 "meta": {
  "name": "Español",
  "label": "ES",
  "htmlLang": "es",
  "locale": "es-ES"
 },
 "ui": {
  "title": "Tarot y Cuatro Pilares — Tu fortuna de hoy",
  "desc": "Lee amor, dinero y trabajo con una tirada de tres cartas, y consulta tu carta de Cuatro Pilares, el equilibrio de los cinco elementos, tu carácter y el color de la suerte de hoy.",
  "ogTitle": "Tarot y Cuatro Pilares | Tu fortuna de hoy",
  "ogDesc": "Tres cartas para hoy y tu carta de saju para la energía del día.",
  "ogSite": "Tarot y Cuatro Pilares",
  "twTitle": "Tarot y Cuatro Pilares | Tu fortuna de hoy",
  "twDesc": "Tres cartas para hoy y tu carta de Cuatro Pilares para saber quién eres.",
  "brand": "Tarot y Saju",
  "brandSub": "mystic lab",
  "tabTarot": "🃏 Tarot de 3 cartas",
  "tabSaju": "🔮 Carta Saju",
  "tPill": "La tirada de tres cartas de hoy",
  "tH1": "Tres cartas hablan de <em>hoy</em>",
  "tLead": "Vacía la mente y gira las cartas. Mente, flujo y resultado: tres cartas leen el amor, el dinero y el trabajo de hoy.",
  "tBtn": "Sacar las cartas",
  "tBtnAgain": "Sacar otra vez",
  "tNote": "Se sacan tres cartas al azar de los 22 Arcanos Mayores. También pueden salir invertidas.",
  "tFoot1": "Tarot y Cuatro Pilares",
  "tFoot2": "Para disfrutar y reflexionar, no es base para decisiones importantes.",
  "sPill": "Cuatro Pilares · fortuna de hoy",
  "sH1": "Tu carta y <em>la energía de hoy</em>",
  "sLead": "Introduce tu fecha y hora de nacimiento para ver tus cuatro pilares (año, mes, día y hora), el equilibrio de los elementos, tu carácter y la fortuna de hoy.",
  "cal": "Calendario",
  "solar": "Solar",
  "lunar": "Lunar",
  "birth": "Fecha de nacimiento",
  "leap": "Es un mes bisiesto (un mes repetido del año bisiesto)",
  "gender": "Sexo",
  "male": "Hombre",
  "female": "Mujer",
  "genderHint": "Sirve para fijar la dirección de tus ciclos de 10 años.",
  "time": "Hora de nacimiento",
  "timeUnknown": "No la sé",
  "timeHint": "Si no sabes la hora, elige «No la sé». Se calcula sin el pilar de la hora.",
  "name": "Nombre (opcional)",
  "namePh": "ej. Lucky Kim",
  "sBtn": "Ver mi carta",
  "sFoot1": "La carta se calcula con lunar-javascript (biblioteca de calendario coreano): conversión solar-lunar y los cuatro pilares.",
  "sFoot2": "El resultado es para divertirse.",
  "ceptLine": "Del estilo de hoy a una idea para comer, fortunas y tests de personalidad: sigue en ceptall.co.kr.",
  "ceptHome": "Ir a ceptall",
  "ceptCoupang": "Ofertas de Coupang de hoy",
  "ceptChips": [
   "🍚 Qué comer hoy",
   "💘 Colección de tipos ideales",
   "🧠 Test MBTI",
   "⏱ Juego del sentido del tiempo"
  ],
  "toastCopyOk": "Enlace copiado",
  "toastCopyFail": "No se pudo copiar",
  "toastDateErr": "Revisa la fecha (también el mes bisiesto lunar)",
  "yearOpt": "{y}",
  "monthOpt": "{m}",
  "dayOpt": "{d}",
  "hourOpt": "{h}:00 – {h}:59",
  "ariaYear": "Año",
  "ariaMonth": "Mes",
  "ariaDay": "Día",
  "ariaHour": "Hora",
  "ariaTabList": "Tarot y saju",
  "ariaCept": "Más de ceptall",
  "ariaCeptChips": "Otros tests, fortunas y juegos",
  "ariaLang": "Idioma"
 },
 "tarot": {
  "pos": [
   {
    "k": "Mente",
    "d": "Lo que hay en mí ahora"
   },
   {
    "k": "Flujo",
    "d": "Lo que tengo delante"
   },
   {
    "k": "Resultado",
    "d": "Hacia dónde va"
   }
  ],
  "pos5": [
   {
    "k": "Mente",
    "d": "Lo que hay en mí ahora"
   },
   {
    "k": "Flujo",
    "d": "Lo que tengo delante"
   },
   {
    "k": "Resultado",
    "d": "Hacia dónde va"
   },
   {
    "k": "Obstáculo",
    "d": "el obstáculo"
   },
   {
    "k": "Consejo",
    "d": "el consejo oculto"
   }
  ],
  "domains": [
   {
    "k": "love",
    "n": "Amor",
    "ico": "💗"
   },
   {
    "k": "money",
    "n": "Dinero",
    "ico": "🪙"
   },
   {
    "k": "work",
    "n": "Trabajo · estudio",
    "ico": "📚"
   },
   {
    "k": "general",
    "n": "General",
    "ico": "✨"
   }
  ],
  "levels": [
   "Excelente",
   "Bueno",
   "Normal",
   "Cuidado",
   "Precaución"
  ],
  "orient": {
   "up": "al derecho",
   "rev": "inv."
  },
  "revShort": "inv.",
  "heading": {
   "reading": "La lectura de hoy",
   "balance": "Equilibrio de la fortuna",
   "cards": "Las tres cartas",
   "oneline": "Una línea para hoy"
  },
  "share": "Compartir resultado",
  "copy": "Copiar enlace",
  "shareTitle": "El tarot de hoy",
  "shareSajuTitle": "La fortuna de hoy",
  "shareSajuBtn": "Compartir la fortuna de hoy",
  "summary": {
   "high": "Hoy {best} está especialmente fuerte. Toma una cosa que hayas aplazado. Con {worst} puedes ir más despacio.",
   "mid": "Un día bastante equilibrado. Hay un pequeño logro en {best}, y {worst} queda a salvo si lo compruebas una vez más.",
   "low": "Hoy conviene bajar la velocidad. No te apresures, sobre todo con {worst}. Basta con no perder la pequeña oportunidad que da {best}."
  },
  "shortNames": {
   "love": "el amor",
   "money": "el dinero",
   "work": "el trabajo"
  },
  "shareLine": "{pos}: {name}{rev}",
  "shareTpl": "Tarot de hoy ({date})\n{cards}\nAmor {love} · Dinero {money} · Trabajo {work}\n{general}",
  "tarotDeepTitle": "Lectura profunda de tarot"
 },
 "saju": {
  "pos": {
   "년": "Año",
   "월": "Mes",
   "일": "Día",
   "시": "Hora"
  },
  "posUnit": "",
  "dayGan": {
   "甲": {
    "n": "Jia Madera (甲木)",
    "t": "Un árbol alto que crece recto",
    "d": "Cuando eliges una dirección, vas recto. Lideras, eres leal y la gente te sigue. No querer doblarte puede parecer terquedad."
   },
   "乙": {
    "n": "Yi Madera (乙木)",
    "t": "Una enredadera flexible",
    "d": "Sobrevives doblándote con suavidad. Conectas bien a las personas y lees el ambiente. Por dentro eres firme."
   },
   "丙": {
    "n": "Bing Fuego (丙火)",
    "t": "El sol del mediodía",
    "d": "Brillante y lleno de energía. Muestras lo que sientes, así que iluminas la sala. Tu ánimo varía, pero te recuperas rápido."
   },
   "丁": {
    "n": "Ding Fuego (丁火)",
    "t": "La llama de una vela",
    "d": "Un fuego tranquilo que arde mucho tiempo. Das el corazón a fondo a una persona y lees bien la atmósfera. Necesitas tiempo a solas para recargarte."
   },
   "戊": {
    "n": "Wu Tierra (戊土)",
    "t": "Una gran montaña",
    "d": "Sólido y fiable. No te tambaleas fácilmente y terminas lo que aceptas. Prefieres la estabilidad al cambio."
   },
   "己": {
    "n": "Ji Tierra (己土)",
    "t": "Tierra fértil",
    "d": "Tienes talento para cuidar y hacer crecer a la gente. Flexible y práctico, con un corazón que cuida mucho. Guardas lo que sientes."
   },
   "庚": {
    "n": "Geng Metal (庚金)",
    "t": "Una gran hoja",
    "d": "Decides rápido y empujas fuerte. No soportas lo que está mal y concluyes con limpieza. Tus palabras son directas y a veces se malinterpretan."
   },
   "辛": {
    "n": "Xin Metal (辛金)",
    "t": "Una joya",
    "d": "Delicado y exigente. Tienes un alto sentido estético y un gusto propio muy claro. Suave por fuera, orgulloso por dentro."
   },
   "壬": {
    "n": "Ren Agua (壬水)",
    "t": "Un gran río",
    "d": "Mente amplia y capacidad de aceptar. Te adaptas a cualquier lugar y absorbes conocimiento nuevo con rapidez."
   },
   "癸": {
    "n": "Gui Agua (癸水)",
    "t": "Lluvia fina",
    "d": "Tranquilo, delicado e intuitivo. Recuerdas las cosas pequeñas mucho tiempo y comprendes bien el corazón de la gente."
   }
  },
  "el": {
   "wood": {
    "n": "Madera",
    "hanja": "木",
    "full": "Madera (木)",
    "desc": "crecimiento · planificación"
   },
   "fire": {
    "n": "Fuego",
    "hanja": "火",
    "full": "Fuego (火)",
    "desc": "pasión · expresión"
   },
   "earth": {
    "n": "Tierra",
    "hanja": "土",
    "full": "Tierra (土)",
    "desc": "centro · estabilidad"
   },
   "metal": {
    "n": "Metal",
    "hanja": "金",
    "full": "Metal (金)",
    "desc": "decisión · orden"
   },
   "water": {
    "n": "Agua",
    "hanja": "水",
    "full": "Agua (水)",
    "desc": "sabiduría · flexibilidad"
   }
  },
  "zodiac": {
   "鼠": "Rata",
   "牛": "Buey",
   "虎": "Tigre",
   "兔": "Conejo",
   "龍": "Dragón",
   "龙": "Dragón",
   "蛇": "Serpiente",
   "馬": "Caballo",
   "马": "Caballo",
   "羊": "Cabra",
   "猴": "Mono",
   "雞": "Gallo",
   "鸡": "Gallo",
   "狗": "Perro",
   "豬": "Cerdo",
   "猪": "Cerdo"
  },
  "signs": {
   "白羊": "Aries",
   "金牛": "Tauro",
   "双子": "Géminis",
   "巨蟹": "Cáncer",
   "狮子": "Leo",
   "处女": "Virgo",
   "天秤": "Libra",
   "天蝎": "Escorpio",
   "射手": "Sagitario",
   "摩羯": "Capricornio",
   "水瓶": "Acuario",
   "双鱼": "Piscis"
  },
  "lucky": {
   "colors": [
    {
     "n": "Azul marino",
     "c": "#26314f"
    },
    {
     "n": "Burdeos",
     "c": "#7c2f3e"
    },
    {
     "n": "Verde bosque",
     "c": "#2f5d4a"
    },
    {
     "n": "Oro champán",
     "c": "#d9b878"
    },
    {
     "n": "Lavanda",
     "c": "#a98ad6"
    },
    {
     "n": "Coral",
     "c": "#e8765f"
    },
    {
     "n": "Marfil",
     "c": "#f3ead8"
    },
    {
     "n": "Azul cielo",
     "c": "#6f9ed4"
    },
    {
     "n": "Oliva",
     "c": "#7f8a4a"
    }
   ],
   "numbers": [
    1,
    3,
    5,
    7,
    9,
    11,
    17,
    21,
    27,
    33
   ],
   "directions": [
    "Este",
    "Oeste",
    "Sur",
    "Norte",
    "Sureste",
    "Noroeste"
   ],
   "times": [
    "7–9 h",
    "9–11 h",
    "12–13 h",
    "14–16 h",
    "18–20 h",
    "21–23 h"
   ]
  },
  "rel": {
   "saeng": "Energía que te sostiene",
   "same": "La misma energía",
   "seol": "Un día en que das energía",
   "geuk": "Un día que tú guías",
   "pae": "Energía que te presiona",
   "none": "Neutral"
  },
  "today": {
   "saeng": "Hoy entra una energía que te ayuda. Es buen día para empezar lo aplazado, y habrá alguien que te ayude con gusto si lo pides.",
   "same": "Tu propia energía sigue igual hoy. Sin forzar, todo avanza estable. Solo un paso más desde donde estás.",
   "seol": "Hoy das energía hacia fuera, así que estarás ocupado y cansado. Decide lo importante por la mañana y descansa pronto.",
   "geuk": "Hoy tú guías el flujo. Empujar funciona, pero cuida que tus palabras no se vuelvan duras.",
   "pae": "Hoy algo te presiona. Ordenar y revisar te sienta mejor que las grandes decisiones. Ahorrarte un comentario reduce la pérdida."
  },
  "res": {
   "chartTitle": "Cuatro Pilares",
   "chartHeadName": "{name} · {count}",
   "chartHeadPlain": "Tu carta · {count}",
   "count8": "ocho caracteres",
   "count6": "seis caracteres",
   "solarLine": "Solar {d}/{m}/{y}",
   "lunarLine": "Lunar {d}/{m}{leap}",
   "leapMark": " (mes bisiesto)",
   "zodiacLine": "Año chino: {z}",
   "signLine": "{s}",
   "pillarLine": "{pos} · {gan}{zhi}",
   "timeUnknown": "hora desconocida",
   "elementsTitle": "Equilibrio de los elementos",
   "elementsP": "{strong} ({strongDesc}) es fuerte y {weak} ({weakDesc}) es débil. {tail}",
   "elementsTailZero": "Rellenar {weak} a propósito devuelve el equilibrio.",
   "elementsTailSome": "Puedes compensar el elemento que falta con hábitos diarios.",
   "selfTitle": "Tronco del día · tu esencia",
   "todayTitle": "Hoy · {d}/{m}",
   "todayIljin": "Pilar de hoy {gz} ({el})",
   "todayScore": "Energía {score}",
   "love": "Amor",
   "money": "Dinero",
   "work": "Trabajo · estudio",
   "luckyTitle": "Puntos de suerte de hoy",
   "luckyColor": "Color de la suerte",
   "luckyNum": "Número de la suerte",
   "luckyDir": "Dirección de la suerte",
   "luckyTime": "Buenas horas",
   "shareNameTpl": "{name}: ",
   "shareTpl": "{name}La fortuna de hoy ({date})\nTronco del día {gan} · pilar de hoy {gz}\nEnergía {score} — {text}\nSuerte: {color} / {num} / {dir}"
  }
 },
 "pro": {
  "titleSaju": "Informe profundo de saju",
  "titleTarot": "Lectura profunda de tarot",
  "badge": "PRO",
  "tgNames": {
   "비견": "Par",
   "겁재": "Rival",
   "식신": "Producción",
   "상관": "Expresión",
   "편재": "Ganancia",
   "정재": "Sueldo",
   "편관": "Presión",
   "정관": "Carrera",
   "편인": "Intuición",
   "정인": "Apoyo"
  },
  "groups": {
   "비겁": "Yo",
   "식상": "Producción",
   "재성": "Riqueza",
   "관성": "Carrera",
   "인성": "Recurso"
  },
  "sibg": {
   "비겁": {
    "theme": "la energía que empuja con tu propia fuerza",
    "open": "Trabajar codo con codo con amigos y colegas se convierte en resultados, y lo que empiezas con tu nombre toma fuerza.",
    "care": "La competencia y el orgullo saltan fácil. Acuerden partes y roles al principio y habrá menos roces."
   },
   "식상": {
    "theme": "la energía que expresa y crea",
    "open": "Planificación, contenido, ventas: todo lo que pone tus ideas fuera va bien. Los intentos nuevos son bienvenidos.",
    "care": "Las palabras se adelantan, o empiezas muchas cosas y terminas pocas. Termina una antes de empezar otra."
   },
   "재성": {
    "theme": "la energía que recoge resultados reales",
    "open": "Acabas donde se mueve el dinero. Buen momento para ampliar ingresos o cerrar contratos y tratos.",
    "care": "La codicia crece junto con el gasto. Necesitas una regla: la mitad de lo que entra no se toca."
   },
   "관성": {
    "theme": "la energía que trae responsabilidad y posición",
    "open": "Tu posición evaluada y tu papel en una organización crecen. Favorable para ascensos, exámenes y trámites formales.",
    "care": "Aumentan la presión y la carga. No lo cargues todo; haz hábito de informar hacia arriba."
   },
   "인성": {
    "theme": "la energía que aprende y se llena",
    "open": "El estudio, los títulos, los documentos y la ayuda de la gente se vuelven fuerza. Buen momento para la base de tu oficio.",
    "care": "Crece el pensar y baja la acción. Fija primero la fecha límite de la decisión."
   }
  },
  "tgDo": {
   "재성": [
    "Crear un libro nuevo de ingresos y gastos",
    "Renegociar un contrato o un presupuesto"
   ],
   "관성": [
    "Concretar la preparación de título, evaluación o ascenso",
    "Escribir tu rol y presentarlo"
   ],
   "식상": [
    "Empezar un contenido o un plan nuevo",
    "Saca la propuesta de la que solo hablabas"
   ],
   "인성": [
    "Apartar tiempo y dinero para aprender",
    "Elegir una persona a la que pedir ayuda"
   ],
   "비겁": [
    "Tomar un proyecto con colegas",
    "Decir con claridad tu parte y tus límites"
   ]
  },
  "tgAvoid": {
   "재성": "gastos emocionales y avalar a alguien",
   "관성": "las horas extra que cargas solo",
   "식상": "promesas sin comprobar",
   "인성": "aplazar decisiones y preparar de más",
   "비겁": "peleas de orgullo y expandirse de más"
  },
  "stage": [
   "Una etapa en que el entorno forma la base de quién eres.",
   "Una etapa en que se arma el marco del aprendizaje y los vínculos.",
   "Una etapa para encontrar tu lugar y ampliar la mirada.",
   "Una etapa para acumular oficio y hacerte un nombre.",
   "Una etapa para recoger resultados y ampliar el tablero.",
   "Una etapa para conservar lo construido y formar a otros.",
   "Una etapa para aprender a soltar y a disfrutar.",
   "Una etapa en que la comodidad y la salud son la mayor riqueza."
  ],
  "lv": {
   "good": "Bueno",
   "mid": "Normal",
   "warn": "Cuidado",
   "low": "Precaución"
  },
  "nowLabel": "ahora",
  "tags": {
   "dayGan": "Tronco del día {gan} ({el})",
   "strength": "{label} {pct}%",
   "strengthLabel": {
    "strong": "Fuerte",
    "weak": "Débil",
    "balanced": "Equilibrado"
   },
   "yong": "Elemento clave {el}",
   "hui": "Elemento de apoyo {el}",
   "chong": "choque {a}–{b}",
   "hap": "armonía {a}–{b}",
   "dayun": "Ciclos {dir}{start}",
   "dayunStart": " desde los {age} años",
   "fwd": "hacia adelante",
   "back": "hacia atrás"
  },
  "yong": {
   "hit": "En este ciclo entra el elemento clave de tu carta, {el}, así que lo que estaba bloqueado empieza a abrirse.",
   "hui": "El elemento de apoyo, {el}, se suma y da fuerza a este ciclo.",
   "gi": "El elemento desfavorable, {el}, crece aquí, así que vigila que el mismo error no se repita en el mismo lugar.",
   "none": "El elemento clave, {el}, no entra directamente esta vez. Rellénalo con tonos {color} y la dirección {dir}."
  },
  "dayun": {
   "p1": "{y1}–{y2} (de {a1} a {a2} años) es un periodo de {theme}. {stage} {open}",
   "p2": "El tronco celestial se lee como {tg} ({grp}) y la rama terrestre como {ztg} ({zgrp}). {zcare} {care}{chong}",
   "chong": " En este ciclo {list} choca, así que esa área de la vida puede tambalearse una vez.",
   "start": "Tu primer ciclo de la suerte empieza hacia los {age} años, y la energía cambia cada diez años después.",
   "now": " Ahora estás en el ciclo {gz} ({y1}–{y2}).",
   "scoreNote": " Las puntuaciones son un índice de flujo calculado con los elementos clave y desfavorable de tu carta.",
   "toggleOpen": "Ver los ocho ciclos completos ▾",
   "toggleClose": "Ocultar la lectura de los ciclos ▴",
   "nowHead": "Ciclo actual · {y1}–{y2} ({gz})",
   "nextHead": "Ciclo siguiente · {y1}–{y2} ({gz})"
  },
  "year": {
   "p1": "{y} es un año {gz}. Frente al tronco del día {gan}, el tronco celestial es {tg} y la rama terrestre es {ztg}, y {theme} es el centro del año.",
   "p2": "{open}{zcare} {care}",
   "chong": " {list} de tu carta choca con él. El trabajo en esas áreas (relaciones, empleo, salud) puede tambalearse, así que deja los cambios grandes para después del choque.",
   "hap": " {list} forma una armonía, así que las cosas se abren a través de la gente. Acepta presentaciones y contactos.",
   "noRel": " Llega sin un choque especial, así que construir con calma es mejor que sacudir el flujo.",
   "doLabel": "Vale la pena hacerlo este año",
   "avoidLabel": "Evítalo este año",
   "avoidFoot": "Ten especial cuidado con {avoid}. Duerme las grandes decisiones."
  },
  "outcome": {
   "dayunGood": " Este ciclo te da fuerza en general, así que resuelve dentro la gran decisión que aplazaste.",
   "dayunMid": " Un ciclo estable si no te excedes.",
   "dayunLow": " Baja el ritmo y apóyate en proteger; puedes recortar la pérdida.",
   "yearGood": " El esfuerzo de este año queda como resultado.",
   "yearMid": " Un año tranquilo: mejor cerrar lo abierto que empezar cosas nuevas.",
   "yearLow": " Apóyate en proteger. Revisa otra vez los grandes gastos y las grandes decisiones."
  },
  "fields": {
   "money": {
    "title": "Riqueza",
    "head": {
     "high": "Una carta con fuerza para ganar y para conservar",
     "mid": "Puedes ganar, pero la gestión decide el resultado",
     "low": "Primero crea una estructura para que el dinero no se escape"
    },
    "p1": "El elemento de riqueza, {el}, es {pct}%, {level}. {body}",
    "level": {
     "high": "del lado fuerte de tu carta",
     "mid": "en la media",
     "low": "del lado débil"
    },
    "body": {
     "strong": "El tronco del día es sólido, así que retienes lo que ganas. Tienes energía para empujar cuando llega una oportunidad.",
     "weak": "El yo está del lado débil, así que el dinero se te escapa de las manos. Construir un sistema para retenerlo importa más que ganar más.",
     "balanced": "El tronco del día y el elemento de riqueza se parecen, así que la gestión decide hasta dónde llega."
    },
    "p2": "{outcome} El elemento de riqueza aquí es {el}. {remedy}",
    "outcome": {
     "high": "Cuando la riqueza está apoyada no cedes en una negociación y puedes sostener un precio cercano al tuyo. Vale la pena crear una ruta más que convierta tu talento en dinero.",
     "mid": "Varios ingresos pequeños son mucho más estables que perseguir una suma grande. Mantener el efectivo circulando es cómo esta carta conserva su riqueza.",
     "low": "Antes del tamaño del ingreso, tapa los agujeros por donde sale el dinero. Registra pagos, suscripciones y gastos de un mes y verás las fugas."
    },
    "act": {
     "high": "Este mes, anota tres fuentes de ingreso posibles y empieza a preparar una.",
     "low": "Esta semana, apunta todos los gastos fijos y cancela uno que no uses."
    }
   },
   "work": {
    "title": "Carrera y negocio",
    "head": {
     "high": "Una carta que gana fuerza en organizaciones y evaluaciones",
     "mid": "Te reconocen por tu oficio, pero la clave es expresarlo",
     "low": "Tus puntos fuertes despiertan cuando trabajas a tu manera"
    },
    "p1": "El elemento de carrera, {el}, es {pct}%. {body}",
    "body": {
     "none": "Con casi nada de elemento de carrera trabajas a tu manera y no dentro de un marco fijo. Que te reconozcan por el resultado mismo te va mejor que la evaluación organizativa.",
     "weak": "El yo está del lado débil, así que la responsabilidad y la evaluación pesan — pero eso también significa que ganas estabilidad dentro de una organización y sus sistemas.",
     "strong": "Tu propia fuerza es fuerte, así que tiendes a controlar tú el elemento de carrera. Tu juicio va antes que las instrucciones de arriba.",
     "balanced": "El elemento de carrera y el tronco del día están bien equilibrados, así que sostienes tu papel con estabilidad."
    },
    "p2": "{outcome} Para el trabajo, el elemento en el que apoyarte es {el}. {remedy}",
    "outcome": {
     "high": "Los procesos formales —ascenso, evaluación, contratos— te favorecen. Invierte en lo que deja nombre y registro (títulos, portafolio, proyectos oficiales) y los resultados llegan.",
     "mid": "Tu oficio basta, pero pierdes terreno al explicarlo. Resumir lo que hiciste con números y resultados cambia cómo te evalúan.",
     "low": "Produces resultados con tu método y no con un marco dado. Solo añade un paso en el que lo compartas una vez antes de decidir solo."
    },
    "act": {
     "high": "Antes de la próxima evaluación o propuesta, pon tus resultados en una página.",
     "low": "Elige una cosa que estés haciendo y déjala como trabajo terminado."
    }
   },
   "love": {
    "title": "Amor y gente",
    "head": {
     "high": "Un canal amplio para los vínculos",
     "mid": "Un poco más de expresión profundiza el vínculo",
     "low": "Gestionar la distancia importa"
    },
    "p1": "El elemento de pareja (riqueza para hombres, carrera para mujeres) es aquí {spouse}, el elemento {el}, un {pct}% de la carta. {level}",
    "level": {
     "high": "El elemento de vínculo es generoso, así que aprendes y te llenas a través de la gente.",
     "mid": "El elemento de vínculo es moderado, así que cuando das el primer paso la relación se abre y aprendes mucho dentro de ella.",
     "low": "El elemento de vínculo es escaso, así que si no das el primer paso cuesta que una relación empiece."
    },
    "p2": "{chong}{hap}{outcome}",
    "chong": "Tu carta tiene {list}, así que el punto de fricción en las relaciones es claro. Cuando llegue el conflicto, mira primero la frase que repites en lugar de intentar cambiar al otro. ",
    "hap": "{list} forman una armonía, así que los vínculos continúan a través de la gente. No evites presentaciones y reuniones. ",
    "hapNone": "No hay muchas armonías, así que construyes tú las relaciones. ",
    "outcome": {
     "high": "Es momento de no guardarte nada. Si sientes algo, muéstralo una vez más con palabras y hechos.",
     "mid": "Puede que ya esté enviando una señal. No la interpretes solo sin comprobar.",
     "low": "Baja el ritmo y pregunta una vez qué distancia quiere. Esa pregunta reduce el malentendido."
    },
    "act": {
     "high": "Esta semana, contacta con la persona que querías ver.",
     "low": "Practica poner tu sentimiento en una frase y decirla."
    }
   },
   "health": {
    "title": "Salud",
    "head": {
     "high": "Una carta con un equilibrio bastante bueno",
     "mid": "Donde uno sobra, otro falta",
     "low": "La energía se rellena con el ritmo diario"
    },
    "p1": "El elemento más fuerte es {strong} ({sp}%) y el más débil es {weak} ({wp}%). El lado fuerte carga {strongOrgan}, y el débil avisa primero por {weakOrgan}.",
    "p2": "{minZero}{maxOver}La salud depende más del ritmo que de lo que trajiste al nacer. {remedy} Sobre todo, no ignores las señales de fatiga de {strongOrgan}.",
    "minZero": "Con casi nada de {weakFull}, la función que gobierna se cansa fácil. ",
    "maxOver": "Con {strongFull} en exceso, las señales suelen aparecer primero como {excess}. ",
    "act": {
     "low": "«{habit}»: repite este hábito dos semanas.",
     "high": "Mantener la hora de dormir estable basta para estabilizar tu energía."
    }
   }
  },
  "organ": {
   "wood": "hígado y vesícula, ojos y músculos",
   "fire": "corazón y vasos, vista y sueño",
   "earth": "estómago y bazo, digestión y barrera de la piel",
   "metal": "pulmones e intestino grueso, piel y respiración",
   "water": "riñones y vejiga, zona lumbar y articulaciones"
  },
  "excess": {
   "wood": "tensión en ojos y músculos, irritabilidad e impaciencia",
   "fire": "calor en la cara, insomnio, palpitaciones",
   "earth": "digestión pesada y aumento de peso, cuerpo pesado",
   "metal": "sequedad, problemas de piel, tos seca",
   "water": "frío y hinchazón, orinar a menudo, lumbar fría"
  },
  "remedy": {
   "wood": {
    "color": "Verde bosque",
    "hex": "#2f5d4a",
    "dir": "Este",
    "nums": "3 · 8",
    "time": "5–9 h",
    "season": "Primavera",
    "food": "brotes · té verde · ácido",
    "place": "parque · bosque · librería · biblioteca",
    "item": "plantas · objetos de madera · ropa verde",
    "act": [
     "Abrir el día con 15 minutos de caminata al despertar (la madera crece por la mañana)",
     "Elegir algo nuevo que aprender y mantenerlo tres meses",
     "Poner una planta o una rama al lado izquierdo del escritorio"
    ],
    "avoid": "Manejar cosas afiladas de noche o apurar decisiones",
    "money": "Hacer crecer el dinero como un árbol te va bien. Fija una transferencia automática el mismo día de cada mes y ponla primero en activos que guardarás años.",
    "work": "Ampliar tu rol y moverte hacia aprender algo nuevo abre oportunidades. Planificación, formación y contenido te sientan bien.",
    "love": "Las relaciones que crecen despacio son más cómodas. Más que pedir seguridad, pasa más tiempo juntos.",
    "health": "El hígado y los músculos avisan primero. Estira, descansa la vista y espacia las copas."
   },
   "fire": {
    "color": "Rojo coral",
    "hex": "#e8765f",
    "dir": "Sur",
    "nums": "2 · 7",
    "time": "11–13 h",
    "season": "Verano",
    "food": "té caliente · fruta roja · amargo",
    "place": "ventana con sol · cafetería · campo de deporte",
    "item": "objetos rojos · luz · velas aromáticas",
    "act": [
     "Tomar diez minutos de sol por la mañana (el fuego vive con la luz)",
     "Ver y hablar con alguien que te gusta, aunque sea breve",
     "Encender una lámpara más en una esquina oscura"
    ],
    "avoid": "Pasar la noche frente a pantallas o soltar palabras alterado",
    "money": "Gastas en cuanto entra. Divide la cuenta para que el dinero de gastar y el de guardar estén separados físicamente.",
    "work": "Tienes fuerza delante de la gente, presentando y vendiendo. Deja reposar un día las palabras emocionales antes de enviarlas.",
    "love": "Expresas rápido y caliente, y también te enfrías rápido. Mantener la temperatura un poco cada día dura más.",
    "health": "El corazón y el sueño se cansan primero. Corta la cafeína tarde y las cenas nocturnas, y fija la hora de dormir."
   },
   "earth": {
    "color": "Beige ocre",
    "hex": "#c9a25e",
    "dir": "Centro (de la casa u oficina)",
    "nums": "5 · 10",
    "time": "13–15 h",
    "season": "Cambio de estación",
    "food": "calabaza · granos · raíces · dulce",
    "place": "lugares con tierra y piedra · barrios antiguos · mercados",
    "item": "cerámica · objetos color tierra · una esterilla gruesa",
    "act": [
     "Comer una vez al día sentado y sin prisa (la tierra empieza en la digestión)",
     "Vaciar un cajón desordenado",
     "Caminar 20 minutos con zapatos que te dejen sentir el suelo"
    ],
    "avoid": "Saltarte comidas o rumiar una preocupación a solas",
    "money": "Guardar activos como inmuebles o ahorros te va bien. Pero decides tarde cuando llega la oportunidad, así que fija por escrito tus reglas de compra y venta.",
    "work": "Tu fuerza es terminar lo que aceptas. Mejora lo que ya haces en lugar de empezar cosas nuevas y crecen los resultados.",
    "love": "Expresas el cariño cuidando. Pregunta una vez si quiere cuidado o tiempo juntos.",
    "health": "El estómago y la digestión avisan primero. Comer a horas regulares y dejar la cena tardía ya cambia mucho."
   },
   "metal": {
    "color": "Blanco plata",
    "hex": "#dfe3ee",
    "dir": "Oeste",
    "nums": "4 · 9",
    "time": "17–19 h",
    "season": "Otoño",
    "food": "pera · rábano · raíz de campanilla · picante suave",
    "place": "oficina ordenada · galería · grandes almacenes",
    "item": "objetos metálicos · reloj · camisa blanca",
    "act": [
     "Crear una rutina de 10 minutos de orden al final del día (el metal se aclara al vaciar)",
     "Deshacerte hoy de tres cosas que no usas",
     "Respirar exhalando largo durante cinco minutos"
    ],
    "avoid": "Cortar a la gente con palabras, concluir cosas de noche",
    "money": "Decides rápido y también fijas las pérdidas rápido. Fijar stop-loss y objetivos en números te deja beneficio.",
    "work": "Brillas fijando estándares y ordenando. Con la gente, suaviza una capa la entrega y cambian los resultados.",
    "love": "Eres breve, y eso se malinterpreta fácil. Hablar a menudo y con cariño, aunque sea poco, protege la relación.",
    "health": "Los pulmones y la piel se debilitan fácil. Prioriza humedad interior, ventilación y dormir suficiente."
   },
   "water": {
    "color": "Azul marino",
    "hex": "#26314f",
    "dir": "Norte",
    "nums": "1 · 6",
    "time": "21–23 h",
    "season": "Invierno",
    "food": "algas · judía negra · marisco · sal suave",
    "place": "junto al agua · sala de lectura · habitación tranquila",
    "item": "cristal · espejos · objetos negros",
    "act": [
     "Diez minutos antes de dormir, escribe el día y suéltalo",
     "Bebe agua a menudo y visita una vez al día un lugar con sonido de agua",
     "Crea la regla de dormir un día las decisiones"
    ],
    "avoid": "Acumular pensamientos y decidir por impulso de noche",
    "money": "El dinero que entra desde varios sitios te va bien. Pero si no tapas las fugas el total baja. Revisa primero suscripciones y pagos pequeños.",
    "work": "Eres fuerte reuniendo información y leyendo el flujo. Empiezas tarde, así que pon la fecha límite primero en el calendario.",
    "love": "Tu sentimiento es profundo pero tu expresión llega tarde. Ponerlo en palabras reduce el malentendido.",
    "health": "Los riñones y la zona lumbar se cansan primero. Cuida el agua, los estiramientos de espalda y el exceso de trabajo de noche."
   }
  },
  "chart": {
   "titleName": "La carta de {name} y su elemento clave",
   "titlePlain": "Tu carta y tu elemento clave",
   "lead": "El tronco del día es {gan} ({el}), el centro de esta carta. La energía que te sostiene es un {support}%, {phrase}, así que {body} Por eso el elemento clave es {yong} y el elemento de apoyo es {hui}.",
   "phrase": {
    "strong": "generoso (carta fuerte)",
    "weak": "escaso (carta débil)",
    "balanced": "cercano al equilibrio"
   },
   "body": {
    "strong": "obtienes resultados gastando fuerza hacia fuera —trabajo, dinero, expresión— y soltar te sirve más que añadir.",
    "weak": "necesitas llenar primero tu propia fuerza —aprendizaje, gente, descanso— y luego el trabajo y las relaciones se estabilizan.",
    "balanced": "cambiar dónde la gastas según la situación mantiene el equilibrio."
   },
   "unknown": "hora desconocida",
   "noHour": "sin pilar de hora"
  },
  "balance": {
   "title": "Equilibrio de los elementos",
   "p": "El elemento más fuerte es {strong} ({sp}%) y el más débil es {weak} ({wp}%). {gi} Compensar {weakFull} junto con el elemento de apoyo ayuda, y los remedios de abajo están elegidos en torno al elemento clave {yongFull}.",
   "giDayGan": "El mismo {gi} del tronco del día está en exceso, así que la energía solo circula hacia dentro. Vigila el patrón de cuidarte mientras la necesidad real queda sin atender.",
   "giStrong": "El {gi} desfavorable está muy asentado, así que en los años en que entra tienden a repetirse los mismos errores.",
   "giOk": "El elemento fuerte no es excesivo, así que los hábitos diarios pueden devolver bien el equilibrio."
  },
  "dayunSec": {
   "title": "Ciclos de 10 años",
   "head": "El arco mayor"
  },
  "yearSec": {
   "title": "Fortuna anual · {y1} / {y2}"
  },
  "fieldSec": {
   "title": "Detalle por área",
   "meter": "Índice de energía",
   "point": "energía"
  },
  "remedySec": {
   "title": "Remedios · reforzar {el}",
   "head": "Cómo reforzar {el}",
   "intro": "Esta carta está más cómoda cuando entra la energía de {el}. Los puntos de abajo son solo cosas que puedes empezar hoy.",
   "avoidTip": "{avoid} dispersa más tu energía. Sobre todo los días en que {gi} es fuerte (ver fortuna anual), aplázalo una vez más.",
   "labels": {
    "color": "Color de la suerte",
    "dir": "Dirección de la suerte",
    "nums": "Números de la suerte",
    "time": "Buenas horas",
    "season": "Estación de esta energía",
    "food": "Comida",
    "place": "Espacio · objetos"
   }
  },
  "fineprintSaju": "El informe profundo se construye con la carta calculada con lunar-javascript y un resumen del elemento clave según el método eokbu (apoyar y suprimir). La misma fecha de nacimiento puede dar distinta dirección y punto de partida de los ciclos según la hora y el sexo. El resultado es para disfrutar y reflexionar, no es base para decisiones médicas, de inversión o legales.",
  "tarotDeep": {
   "sub": "Tres cartas hablaron del flujo de hoy; dos más revelan <b>qué lo bloquea</b> y <b>hacia dónde moverte</b>. Las dos extra se sacaron nuevas para no repetir las tres primeras.",
   "summaryHead": "Lectura general",
   "obstTag": "obstáculo central",
   "adviceTag": "consejo oculto",
   "obstMain": "<b>{name}{rev} — el obstáculo central.</b> {text} Que esta carta aparezca como {posD} significa que el bloqueo no está fuera, sino en {root}.",
   "rootRev": "un sentimiento aún sin ordenar",
   "rootUp": "la manera en que te aferras",
   "advMain": "<b>{name}{rev} — consejo oculto.</b> {text} Si superpones esta carta a la conclusión de las tres ({last}), {advice}",
   "advRev": "dar un paso atrás ahora es la respuesta, más que empujar.",
   "advUp": "moverte primero, aunque sea poco, es la respuesta.",
   "overall": {
    "high": "La energía general es buena. Los buenos flujos hacen fácil saltarse una comprobación, así que mira una vez antes de decidir.",
    "mid": "Un día bastante equilibrado. Dedícalo a estabilizar lo que haces más que a grandes cambios.",
    "low": "Hoy compensa bajar el ritmo. Aplaza las decisiones importantes y dedica el tiempo a ordenar y revisar."
   },
   "ratioTitle": "Al derecho e invertidas, y las palabras clave",
   "ratioPos": "{n} al derecho",
   "ratioRev": "{n} en posición invertida",
   "ratioTotal": "{n} en total",
   "ratioText": [
    "Solo {n} invertida. Las cartas miran en su mayoría hacia adelante, lo que dice que no hace falta cambiar mucho de dirección. Tampoco es del todo cómodo, así que comprueba lo que haga falta y muévete.",
    "Tres al derecho, dos invertidas: mitad fluye, mitad se atasca. Pon el peso en el lado que fluye y no decidas hoy en el que se atasca. Sobre todo, frena un compás en el área que señalan las invertidas.",
    "Tres están invertidas. Ahora hay más que parar y comprobar que empujar. Reduce los objetivos de hoy y dedica el tiempo a terminar lo que ya está abierto.",
    "Con {n} invertidas, la mayoría están dadas la vuelta. Las cartas apuntan a ordenar y soltar más que a empezar algo nuevo. Aplazar las decisiones a mañana es suficiente."
   ],
   "kwRepeat": "Las palabras clave de esta lectura son <b>{top}</b>. En especial <b>{rep}</b> aparece en más de una carta. Cuanto más se repite una palabra, más es el centro de tu situación.",
   "kwScatter": "Las palabras clave de esta lectura son <b>{top}</b>. Están dispersas en lugar de repetirse. Es un día para llevar varias cosas en paralelo más que centrarte en una.",
   "balanceTitle": "Equilibrio con las cinco cartas",
   "balanceNote": "Recalculado con las dos cartas extra: los números reflejan ya lo que te bloquea, no solo las tres primeras.",
   "combiTitle": "Combinaciones de cartas",
   "combiHead": "La {roleA}, {a}, y la {roleB}, {b}: {orient}",
   "combiOrientBoth": "las dos al derecho.",
   "combiOrientBothRev": "las dos invertidas.",
   "combiOrientMixed": "una al derecho y otra invertida.",
   "combiAdviceBoth": "Conclusión y consejo apuntan al mismo lado. Eso dice que el camino es correcto, así que no corrijas de más; añade una acción pequeña.",
   "combiAdviceBothRev": "Conclusión y consejo están dadas la vuelta. Más que forzar el resultado, ordenar el tablero una vez y volver a plantearlo es más rápido.",
   "combiAdviceARev": "La conclusión está bloqueada mientras la carta de consejo tiene la puerta abierta. No agarres el resultado; haz primero la acción pequeña que señala el consejo.",
   "combiAdviceAUp": "La conclusión está abierta pero el consejo no tiene fuerza detrás. No dejes ahí un buen flujo; conviértelo en un paso concreto para que el resultado quede.",
   "combiObstBoth": "Mente y obstáculo miran al mismo lado. Por eso es fácil empujar sin parar, y fácil pasar de largo del obstáculo. Fija hoy una sola cosa que comprobar.",
   "combiObstBothRev": "La duda de dentro y el obstáculo real vienen de la misma raíz. En lugar de buscar la causa fuera, atiende lo único que estás aplazando y las dos cartas se sueltan.",
   "combiObstARev": "La mente ya está cansada mientras el obstáculo aún tiene margen. Recupera la energía primero y luego tócalo, y el resultado cambia.",
   "combiObstAUp": "La mente está llena mientras el obstáculo te agarra el pie. No empujes solo con voluntad; dedica tiempo primero a quitar un bloqueo.",
   "combiBridge": "La carta del medio, {name}, es el puente entre las dos parejas. {text}",
   "roleMind": "carta de la mente",
   "roleObst": "carta del obstáculo",
   "roleResult": "carta del resultado",
   "roleAdvice": "carta del consejo",
   "stepsTitle": "Qué hacer",
   "step1Title": "Ahora mismo: un paso de {name}",
   "step1Body": "{text} Una cosa hoy: elige una tarea que encaje con «{kw}» y pon un temporizador de diez minutos.",
   "step2Title": "Esta semana: quitar el bloqueo",
   "step2Body": "{text} La carta del obstáculo es {name}, así que dedica el tiempo de esta semana primero a quitar lo que señala. Reducirlo basta; no hace falta resolverlo.",
   "step3Title": "Relaciones: empieza por {name}",
   "step3Body": "{text} Recortar hoy una conversación de suposiciones ya cambia las cosas.",
   "step4Title": "Dinero y trabajo: el resultado de {name}",
   "step4Body": "{money} {work} Vuelve a mirar los grandes gastos y las grandes propuestas hacia {when}.",
   "step5Title": "Evita: apurarte en {field}",
   "step5Body": "Índice en {field}: {score}. Hoy no empieces nada nuevo ahí; solo continúa lo que ya está en marcha.",
   "timingTip": "El momento de hoy es <b>{when}</b> y el lugar es <b>{where}</b>. Resuelve en esa franja la llamada y el ajuste pendientes.",
   "onelineTitle": "Una línea para hoy",
   "onelineTpl": "{name} — «{text}»",
   "gLove": "💗 Amor",
   "gMoney": "🪙 Dinero",
   "gWork": "📚 Trabajo · estudio",
   "gGeneral": "✨ General",
   "fieldLove": "el amor y las relaciones",
   "fieldMoney": "el dinero",
   "fieldWork": "el trabajo y el estudio",
   "fineprint": "La lectura profunda combina las palabras clave, la orientación y las puntuaciones de área de las cinco cartas. La misma carta se lee distinto según las que la acompañan; el resultado es para disfrutar y reflexionar."
  },
  "lock": {
   "sajuTitle": "Abrir el informe completo de saju",
   "tarotTitle": "Dos cartas más y qué hacer",
   "sajuDesc": "La carta gratuita muestra tus ocho caracteres y la energía de hoy. El informe profundo mira los próximos 80 años y da respuestas por área.",
   "tarotDesc": "Dos cartas más se suman a las tres que sacaste para leer qué te bloquea y el consejo oculto. Las cartas se calculan de verdad y el consejo sale de las cartas sacadas.",
   "featSaju": [
    "<b>Ciclos de 10 años</b>: el tallo y la rama de cada década, un índice de flujo y la lectura del ciclo actual",
    "<b>Fortuna anual {y1} · {y2}</b>: qué hacer y qué evitar este año y el siguiente",
    "<b>Detalle por área</b>: riqueza · carrera y negocio · amor y gente · salud",
    "<b>Remedios personales</b>: color, dirección, números y consejos prácticos desde tu elemento clave"
   ],
   "featTarot": [
    "<b>Dos cartas más</b>: el obstáculo central y el consejo oculto",
    "<b>Lectura de cinco cartas</b>: cómo se relacionan entre ellas",
    "<b>Al derecho e invertidas, y palabras clave</b>: el centro de esta lectura",
    "<b>Qué hacer</b>: acciones reales para hoy y esta semana"
   ],
   "expired": "El periodo de acceso ({days} días) ha terminado y el informe vuelve a estar bloqueado. Introduce una clave nueva para abrirlo.",
   "cta": "Abrir el informe completo · {price}",
   "keyBtn": "Introducir clave",
   "keyBtnOnly": "Introducir una clave para abrir",
   "lockfootSale": "Es un pase de {days} días. Una compra abre los informes profundos de tarot y saju; introduce la clave que emite Polar y queda guardada en este navegador {days} días.",
   "lockfootOnly": "Con una clave puedes abrir los informes profundos. Al introducirla queda guardada en este navegador {days} días.",
   "previewTagSaju": "🔒 El informe profundo se abre tras comprobar una clave",
   "previewTagTarot": "🔒 Las dos cartas extra y el consejo se abren tras comprobar una clave",
   "kindSaju": "informe profundo de saju",
   "kindTarot": "lectura profunda de tarot"
  },
  "openbar": {
   "preview": "Modo de previsualización — abierto sin una compra real",
   "off": "Cerrar",
   "on": "Informe profundo abierto · clave {code}{until}",
   "until": " · hasta {date}",
   "change": "Cambiar clave"
  },
  "sheet": {
   "titlePay": "Abrir el informe profundo",
   "titleKey": "Introducir una clave",
   "descPay": "Incluido el {kind}, una compra abre los informes profundos de tarot y saju durante {days} días. Al terminar el pago en el checkout de Polar se emite una clave por correo y en el portal de cliente de Polar; introdúcela abajo y queda guardada en este navegador.",
   "descKey": "Si tienes una clave, pégala tal cual. Cuando se verifique, el informe se desbloquea y la clave se guarda en este navegador {days} días.",
   "boxNote": "{priceNote}<br>El pago se realiza en el checkout seguro de Polar (Polar Software, Inc.) y los datos de la tarjeta no se guardan en este sitio.",
   "payBtn": "Abrir el checkout de Polar · {price}",
   "payNoLink": "Tienda Polar aún no conectada",
   "noLinkNotice": "El enlace de pago aún no está conectado. Si tienes una clave, introdúcela abajo.",
   "label": "Clave de licencia",
   "placeholder": "ej. TAROT-1C285B2D-6CE6-4BC7-B8BE-ADB6A7E304DA",
   "activate": "Comprobar la clave y abrir",
   "activating": "Comprobando la clave…",
   "portal": "Buscar mi clave en el portal de cliente de Polar",
   "fine": "· Las claves se comprueban con la API pública de License Key para clientes de Polar; no hay token de autenticación en la página. El registro verificado se guarda solo en este navegador.<br>· Si no ves la clave, está también en el correo de pago y en el portal de cliente de Polar.",
   "closeAria": "Cerrar",
   "dialogAria": "Abrir el informe profundo"
  },
  "verify": {
   "empty": "Introduce tu clave de licencia.",
   "notReady": "Polar aún no está conectado. Cuando se configure el Organization ID, las claves se podrán comprobar al momento.",
   "expired": "Esta clave ha caducado o se ha desactivado. Revisa su estado en el portal de cliente de Polar o compra un pase nuevo.",
   "ok": "Clave verificada. El informe profundo está abierto.",
   "limit": "Esta clave ha llegado a su límite de uso. Revisa los usos restantes en el portal de cliente de Polar.",
   "orgBad": "El ajuste de Polar (Organization ID) no es válido. El operador debe revisar organizationId en assets/pro-config.js.",
   "format": "El formato de la clave no parece correcto. Copia el código del correo de pago exactamente y pégalo otra vez.",
   "net": "No se pudo conectar con Polar. Revisa la conexión e inténtalo de nuevo.",
   "server": "Polar no responde. Inténtalo de nuevo en un momento.",
   "notFound": "No se pudo verificar esta clave. Pega el código tal como aparece en el correo de pago o en el portal de cliente de Polar.",
   "generic": "No se pudo verificar la clave. Inténtalo de nuevo en un momento."
  },
  "toast": {
   "previewOn": "Modo de previsualización activo · no se guarda nada",
   "noLink": "La tienda Polar aún no está conectada",
   "opened": "Clave verificada · el informe profundo está abierto",
   "checking": "Comprobando la clave de tu compra…",
   "returned": "Has vuelto de Polar. Pega la clave del correo de pago o del portal de cliente de Polar y se abre el informe profundo.",
   "noLinkSheet": "La tienda Polar aún no está conectada. Cuando se configure el Checkout Link, este botón abrirá el checkout de Polar. Por ahora puedes ver las pantallas profundas en previsualización."
  },
  "priceNote": "Pase de 30 días · informes profundos de tarot y saju",
  "productName": "Informe profundo de Tarot y Saju",
  "yearCard": "{y} · {gz}",
  "dayunCard": "{y1}–{y2} · ciclo {gz} · {lv} {score}",
  "yearHead": "{y} · {gz} · {tg} · {lv} {score}",
  "yearTag": "{lv} {score}",
  "posZhi": "{pos} · {zhi}",
  "chongListSep": ", ",
  "ageRange": "{a}–{b} años",
  "tarotDeep2": {
   "cardTitle": "Lectura profunda carta por carta",
   "cardSub": "Tus cinco cartas leídas con su posición y su dirección.",
   "posMind": "Dónde está tu corazón ahora",
   "posFlow": "El flujo que viene",
   "posLast": "A dónde lleva",
   "posObst": "Obstáculo central",
   "posAdv": "Consejo oculto",
   "revHint": "Lectura invertida — {hint}",
   "timingLine": "Momento — {timing}",
   "fieldTitle": "Lectura detallada por área",
   "fieldSub": "Amor, dinero, trabajo y salud leídos por separado.",
   "fLove": "Amor y relaciones",
   "fMoney": "Dinero",
   "fWork": "Trabajo · estudio",
   "fHealth": "Salud",
   "fieldLead": "La carta que más pesa es {name}{rev} — {text}",
   "fieldObst": "La carta obstáculo ({name}) dice esto aquí: {text}",
   "fieldAdv": "Lo que ofrece la carta consejo ({name}): {text}",
   "fieldAct": "Acción de hoy — {act}",
   "fieldAvoidLow": "Esta es tu área más débil. No empieces nada nuevo; sigue solo lo que ya está en marcha.",
   "fieldAvoidGen": "Evita — {avoid}",
   "fieldMeter": "Índice de energía",
   "periodTitle": "Flujo por momentos",
   "periodSub": "Ahora → en 2 semanas → en un mes",
   "periodNow": "Ahora",
   "periodSoon": "En 2 semanas",
   "periodMonth": "En un mes",
   "periodSoonBody": "{general} Pista de momento: {timing}.",
   "periodMonthBody": "{general} Intenta cerrarlo hacia {timing}.",
   "avoidTitle": "Decisiones a evitar y puntos de suerte",
   "avoidWorst": "Tu área más débil es {field} ({score}). Ahí no empieces nada nuevo; mantén solo lo que ya avanza.",
   "avoidObst": "Lo que bloquea la carta obstáculo — {text}",
   "avoidRev": "Lo que advierte {name} invertida — {hint}",
   "avoidRevNone": "No hay cartas invertidas, así que hay pocos obstáculos esta semana. Solo no te apresures.",
   "luckyTitle": "Puntos de suerte",
   "luckyCard": "Punto de suerte de la carta consejo {name} — {luck}",
   "luckyTime": "Momento {timing} · buena hora {when} · dirección {where}",
   "luckyAct": "Acción de suerte de hoy — {act}",
   "gHealth": "🌿 Salud"
  },
  "sajuDeep2": {
   "dayTitle": "Análisis a fondo del día maestro · {gan}",
   "daySub": "Tu fibra innata",
   "dayCoreLabel": "Naturaleza central",
   "dayShadowLabel": "Sombra",
   "dayWorkLabel": "En el trabajo",
   "dayLoveLabel": "En el amor",
   "dayStrength": "La energía de esta carta es {strength}. {lead}",
   "sibgTitle": "Tu carácter a través de los Diez Dioses",
   "sibgSub": "La disposición de tu energía innata",
   "sibgLead": "Al contar los Diez Dioses de tu carta, el más fuerte es {top}.",
   "sibgTop": "Energía más fuerte — {grp}",
   "sibgStrong": "Cuando sobra: {text}",
   "sibgLack": "Cuando falta: {text}",
   "sibgWork": "Dirección de trabajo: {text}",
   "tgLead": "Lectura en una línea de tus Diez Dioses destacados",
   "countUnit": "",
   "weakTitle": "Equilibrio de los cinco elementos — lo que falta",
   "weakLead": "Tu energía más débil es {el}, solo el {pct}%. {text}",
   "strengthTitle": "Guía de suerte a tu medida",
   "strengthSub": "Fuerte · equilibrada · débil",
   "strengthActs": "Prueba esto",
   "strengthAvoid": "Cuidado con — {avoid}",
   "yongDeepTitle": "Cómo usar tu elemento clave y el de cautela",
   "yongDeepLead": "La llave de tu carta es {yong}, el elemento que la ayuda es {hui} y el que hay que vigilar es {gi}.",
   "yongHit": "Elemento clave {yong} — añade más de él a tu día a día y lo trabado se abre.",
   "huiHit": "Elemento auxiliar {hui} — apoya al clave y suma fuerza en los momentos decisivos.",
   "giHit": "Elemento de cautela {gi} — los días en que se fortalece, deja las grandes decisiones y gastos para mañana.",
   "giManage": "Manejo de cautela — {avoid}",
   "yearSec3": "Flujo anual · {y1} / {y2} / {y3}"
  },
  "dayGanDeep": {
   "甲": {
    "title": "La fibra de un árbol alto que crece recto",
    "core": "Fijas una dirección y avanzas recto con impulso y lealtad. La gente te sigue.",
    "shadow": "No querer doblarte se ve como terquedad, y te cuesta parar aunque el rumbo esté mal.",
    "work": "Marcar el panorama grande y guiar a personas — planificación, gestión general, desarrollo de negocio, educación.",
    "love": "Tiendes a llevar la iniciativa; dura más cuando tu pareja puede marcar su ritmo."
   },
   "乙": {
    "title": "La fibra de una enredadera flexible",
    "core": "Sobrevives doblándote con suavidad. Tienes un don para conectar personas.",
    "shadow": "Fuerte por dentro pero blanda por fuera, te malinterpretan como indecisa.",
    "work": "Conectar y coordinar — ventas, consejería, planificación, servicio, mediación.",
    "love": "Para no agotarte adaptándote, di primero lo que quieres."
   },
   "丙": {
    "title": "La fibra del sol de mediodía",
    "core": "Luminosa y llena de energía; muestras lo que sientes e iluminas el lugar.",
    "shadow": "Los ánimos oscilan y, cuando la emoción manda, tus palabras se vuelven duras y cansan a los demás.",
    "work": "Ponerse delante de la gente — presentar, ventas, transmisión, marketing, docencia.",
    "love": "Tu expresión es muy cálida; cuida el ritmo del otro y dura."
   },
   "丁": {
    "title": "La fibra de una vela que arde largo y suave",
    "core": "Entregas el corazón a fondo a una persona y lees el ambiente con gran sensibilidad.",
    "shadow": "Necesitas tiempo a solas para recargar; sin él llega el agotamiento.",
    "work": "Crear atmósfera y concentración — diseño, contenido, consejería, investigación, educación.",
    "love": "Profundo y duradero; por eso di pronto lo que duele en vez de guardarlo."
   },
   "戊": {
    "title": "La fibra de una gran montaña",
    "core": "Firme y fiable. No te tambaleas fácil y terminas lo que asumes.",
    "shadow": "Preferir la estabilidad al cambio hace que decidas lento ante las oportunidades.",
    "work": "Proteger organizaciones y sistemas — operaciones, administración, inmobiliaria, contabilidad, función pública.",
    "love": "Cuidas en silencio aunque parezcas brusca. Decirlo en voz alta abre la relación."
   },
   "己": {
    "title": "La fibra de tierra fértil que cría personas",
    "core": "Talento para criar y cuidar personas, con flexibilidad y sentido práctico a la vez.",
    "shadow": "No muestras lo que sientes, así que los demás andan a ciegas.",
    "work": "Cuidar y cultivar — educación, RR. HH., consejería, cocina, bienestar, agricultura.",
    "love": "Tu cuidado es profundo. Practica también recibir."
   },
   "庚": {
    "title": "La fibra de una gran hoja que decide rápido",
    "core": "Decisiones rápidas y gran empuje. No toleras lo incorrecto y cierras con limpieza.",
    "shadow": "Palabras directas traen malentendidos y un corte duro deja heridas.",
    "work": "Donde se necesita decidir y empujar — ventas, legal, desarrollo, reestructuración, dirección de campo.",
    "love": "No das rodeos. Añade una línea de empatía antes de la conclusión y todo se suaviza."
   },
   "辛": {
    "title": "La fibra de una gema que brilla fino",
    "core": "Sentidos finos y exigencia estética alta. Tu gusto es claramente tuyo.",
    "shadow": "Blanda por fuera pero orgullosa por dentro, guardas las heridas mucho tiempo y te cuesta decirlas.",
    "work": "Tratar el acabado y la sensibilidad — diseño, edición, branding, finanzas, trabajo de precisión.",
    "love": "Exigente como eres de fina. Di la expectativa en voz alta y el daño se reduce."
   },
   "壬": {
    "title": "La fibra de un gran río",
    "core": "Mente amplia y generosa. Te adaptas a donde fluyes y absorbes rápido.",
    "shadow": "Seguir la corriente dispersa tus metas y tus límites pueden parecer difusos.",
    "work": "Tratar gente e información a lo ancho — comercio, planificación, medios, logística, diplomacia, negocio.",
    "love": "Tu abrazo es amplio, pero tu pareja se calma cuando también muestras tu corazón."
   },
   "癸": {
    "title": "La fibra de una llovizna silenciosa",
    "core": "Delicada y de intuición fina. Recuerdas mucho tiempo las cosas pequeñas y lees bien los corazones.",
    "shadow": "Demasiados pensamientos frenan la acción y te tragas el dolor.",
    "work": "Donde se necesitan observación y cuidado — investigación, consejería, planificación, educación, médico, contenido.",
    "love": "Lees primero el ánimo del otro. Asegúrate de decir también el tuyo."
   }
  },
  "sibgDeep": {
   "비겁": {
    "when": "Ganas fuerza empujando bajo tu propio nombre. Unir manos con iguales agranda el trabajo y no cedes ante la competencia.",
    "lack": "Se debilitan tu criterio y tu voz propia y te dejas arrastrar. Di claro lo tuyo y dónde está el límite.",
    "work": "Construir tu propia experiencia — emprender, profesiones, ventas, planificación: sitios con tu nombre encima."
   },
   "식상": {
    "when": "Las ganas de expresar y crear desbordan. Palabras, escritura, contenido y planificación dan fruto rápido.",
    "lack": "Los pensamientos no salen en palabras y te tragas la frustración. Practicar hablar y escribir es tu medicina.",
    "work": "Crear y expresar — contenido, diseño, ventas, educación, arte: donde el resultado se ve en palabras o manos."
   },
   "재성": {
    "when": "Gran sentido del dinero y de la realidad. Conviertes oportunidades en resultados y eres fuerte en tratos y contratos.",
    "lack": "El dinero no se acumula y los planes se dispersan sin agarre de la realidad. Hazte amiga de los números.",
    "work": "Manejar dinero y tratos — ventas, gestión, distribución, finanzas, MD: donde el resultado se ve en números."
   },
   "관성": {
    "when": "Ganas responsabilidad y posición. Creces rápido dentro de procedimientos formales y organizaciones.",
    "lack": "Quieres salir de reglas y deberes, y el terreno estable tiembla. Pon plazos para sostenerte.",
    "work": "Ganar poder dentro de sistemas — gerencia, empresa pública, función pública, finanzas, legal: cargos con rango y credenciales."
   },
   "인성": {
    "when": "El poder de aprender y llenarte es grande. Credenciales, documentos y ayuda de la gente son la base de tu habilidad.",
    "lack": "Pedir ayuda o aprender te resulta incómodo y te agotas haciendo todo sola. Pon estudio y descanso en la agenda.",
    "work": "Aprender y enseñar — educación, investigación, consejería, planificación, médico: donde las credenciales y la experiencia son tu arma."
   }
  },
  "tgLine": {
   "비견": "Criterio propio e independencia. Ganas fuerza en trabajos que empiezas con tu nombre.",
   "겁재": "Competencia y empuje. Agranda el tablero, pero vigila que el gasto crezca con él.",
   "식신": "Expresión tranquila y constancia. La suerte llega con el trabajo que produces sin pausa.",
   "상관": "Expresión ingeniosa y rebeldía. Si evitas que las palabras se adelanten, es un gran talento.",
   "편재": "Sentido para mover dinero grande y trato social. Cazas oportunidades en tratos y ventas.",
   "정재": "Sentido práctico para ahorrar con constancia. Ingreso estable y diligencia son tus armas.",
   "편관": "Carisma que vence la presión. Tu valía se ve en posiciones difíciles.",
   "정관": "Responsabilidad y honor. Construyes confianza en organizaciones y puestos.",
   "편인": "Intuición y foco intenso en el estudio. Talento para cavar hondo un solo pozo.",
   "정인": "Aprendizaje y protección. La ayuda de madre, maestro y organización es tu base."
  },
  "weak": {
   "wood": "Ojos y músculos tensos, fatiga visual, decisiones lentas",
   "fire": "Manos y pies fríos, poca motivación, expresión apagada",
   "earth": "Digestión débil, estómago inquieto, centro inestable",
   "metal": "Piel seca, decisiones dudosas, respiración superficial",
   "water": "Lumbares y rodillas frías, cabeza pesada, sueño ligero"
  },
  "strengthGuide": {
   "strong": {
    "title": "Carta fuerte — suerte restando",
    "lead": "Tu carta rebosa fuerza. La suerte se abre cuando la gastas hacia fuera y restas en vez de llenar.",
    "acts": [
     "Gasta energía hacia fuera con ejercicio y actividad",
     "Comparte tu fuerza con expresión, creación o donación",
     "Una vez al mes, revisa gastos y agenda para 'sacar cosas'"
    ],
    "avoid": "Exceso de trabajo que queme más energía y peleas de orgullo"
   },
   "balanced": {
    "title": "Carta equilibrada — suerte circulando parejo",
    "lead": "Una carta bien equilibrada. Llena un poco el lado que falta y el flujo durará.",
    "acts": [
     "Mantén estable tu ritmo diario",
     "Ten cerca el color, la comida y el espacio de tu elemento más débil",
     "Pon un plazo y decide dentro de él"
    ],
    "avoid": "Una vida desequilibrada y gastar todo en una sola cosa"
   },
   "weak": {
    "title": "Carta débil — suerte llenando",
    "lead": "Una carta delicada. La suerte sube cuando te llenas de aprendizaje, gente y descanso.",
    "acts": [
     "Pon primero sueño y descanso en la agenda",
     "Elige a una persona a la que puedas pedir ayuda",
     "Invierte con constancia en aprendizaje, credenciales y estudio"
    ],
    "avoid": "Cargarlo todo sola, expansión temeraria y exceso de trabajo"
   }
  }
 },
 "cards": {
  "fool": {
   "name": "El Loco",
   "kw": [
    "Nuevo comienzo",
    "Ligereza",
    "Aventura"
   ],
   "up": {
    "general": "Nada está decidido todavía, así que todo puede pasar. Un pequeño acto de valor abre la puerta a un gran cambio.",
    "love": "El cosquilleo se mueve primero. Puedes acercarte sin calcular.",
    "money": "Gasta ligero y planta una semilla para un ingreso nuevo.",
    "work": "Bueno para un proyecto nuevo o un primer intento. No esperes a la perfección.",
    "health": "El movimiento ligero es tu medicina hoy. Camina 10 minutos por una calle desconocida."
   },
   "rev": {
    "general": "Salir sin preparación te hace tropezar. Hoy puedes esperar un paso.",
    "love": "Un corazón acelerado puede hacerte perder a la otra persona. Baja un poco el ritmo.",
    "money": "Cuidado con las compras impulsivas. Deja el carrito para mañana.",
    "work": "Empezar sin plan significa rehacer el trabajo.",
    "health": "Un impulso sin preparación acaba en tirón. Empieza con calentamiento."
   },
   "advice": "No esperes a la perfección: da hoy el primer paso más pequeño.",
   "obstacle": "Precipitarse sin preparación",
   "hint": "Escribe el plan en tres líneas y muévete.",
   "timing": "en 3 días",
   "luck": "Amarillo · número 1 · un cuaderno nuevo"
  },
  "magician": {
   "name": "El Mago",
   "kw": [
    "Voluntad",
    "Talento",
    "Acción"
   ],
   "up": {
    "general": "Ya tienes los materiales. Palabras y acción pueden construir lo que deseas hoy.",
    "love": "Quien da el primer paso lleva ventaja. La expresión mueve la relación.",
    "money": "Las ideas se convierten en dinero hoy. Eres fuerte negociando y proponiendo.",
    "work": "La ejecución brilla. Empieza ahora la tarea aplazada y llegan los resultados.",
    "health": "Hoy la concentración es alta. Si trabajas mucho con las manos, suelta cuello y hombros."
   },
   "rev": {
    "general": "Prometer más de lo que puedes cuesta confianza. Promete solo lo que harás.",
    "love": "La honestidad funciona mejor que las palabras pulidas.",
    "money": "Revisa dos veces una oferta exagerada.",
    "work": "El exceso de confianza deja huecos. Empieza por revisar.",
    "health": "La confianza excesiva trae sobrecarga. Haz una cosa a la vez."
   },
   "advice": "Promete solo lo que puedes hacer y termina una cosa para demostrarlo.",
   "obstacle": "Un plan grandilocuente sin acción detrás",
   "hint": "Muestra un resultado en vez de solo afirmarlo.",
   "timing": "en 1–2 días",
   "luck": "Rojo · número 2 · lleva tu herramienta de siempre"
  },
  "priestess": {
   "name": "La Sacerdotisa",
   "kw": [
    "Intuición",
    "Secretos",
    "Espera"
   ],
   "up": {
    "general": "Hoy lo que sientes es más exacto que las palabras. La respuesta aparece cuando no te apresuras.",
    "love": "Hay un sentimiento que aún no has dicho. No presiones el silencio del otro.",
    "money": "Duerme las grandes decisiones. Muévete cuando tengas certeza.",
    "work": "Estás reuniendo información en silencio. Prepara más que mostrar.",
    "health": "El ritmo de sueño importa. Reduce la cafeína tarde y acuéstate temprano."
   },
   "rev": {
    "general": "Demasiados pensamientos nublan tu juicio. Confía en lo que tu cuerpo ya sabe.",
    "love": "¿Estás escribiendo una historia tú solo? Comprueba antes de creerla.",
    "money": "Puede haber condiciones ocultas. Lee el contrato otra vez.",
    "work": "No dejes pasar una instrucción vaga. Pregunta.",
    "health": "Tantos pensamientos pueden quitarte el sueño. Escribe 10 minutos antes de dormir."
   },
   "advice": "Deja reposar las grandes decisiones un día más; muévete cuando sientas certeza.",
   "obstacle": "Suposiciones que alimentas en silencio",
   "hint": "Pregunta directamente una vez para confirmar.",
   "timing": "en un mes",
   "luck": "Morado · número 3 · una librería o biblioteca tranquila"
  },
  "empress": {
   "name": "La Emperatriz",
   "kw": [
    "Abundancia",
    "Cuidado",
    "Sentidos"
   ],
   "up": {
    "general": "La energía está llena hoy. Comer, crear y compartir trae buena suerte.",
    "love": "La calidez llega tal cual al otro. No te contengas.",
    "money": "Lo que gastas vuelve. Gastar en ti está bien.",
    "work": "Tu papel cuidando al equipo brilla y llegan los resultados.",
    "health": "Comer y descansar bien es tu salud. Disfruta de productos de temporada."
   },
   "rev": {
    "general": "Cuidas a todos menos a ti. Hoy llénate primero.",
    "love": "Demasiado cuidado se vuelve carga. Mantén algo de distancia.",
    "money": "El gasto emocional crece. Cierra la cartera un momento.",
    "work": "No lo cargues todo solo. Compártelo para que dure.",
    "health": "Estás agotada de cuidar a otros. Hoy date de comer y dormir primero a ti."
   },
   "advice": "Cuanto cuidas a los demás, dale hoy a ti una buena comida.",
   "obstacle": "Cuidar de más y gasto emocional",
   "hint": "Mantén una distancia sana: di 'no' una vez al día.",
   "timing": "esta semana",
   "luck": "Verde · número 4 · una sola flor"
  },
  "emperor": {
   "name": "El Emperador",
   "kw": [
    "Orden",
    "Responsabilidad",
    "Protección"
   ],
   "up": {
    "general": "Pon un estándar y las cosas se aflojan. Hoy los planes y las reglas dan tranquilidad.",
    "love": "La firmeza es atractiva. Deja la terquedad a un lado un momento.",
    "money": "Buen día para ordenar gastos. Solo revisar los fijos ya vale la pena.",
    "work": "Es hora de decidir. No lo aplaces; una decisión ayuda.",
    "health": "Comidas y sueño regulares son tu medicina. Pon las horas y cúmplelas."
   },
   "rev": {
    "general": "Querer controlar aleja a la gente. Afloja la mano.",
    "love": "Sostener solo tu manera bloquea la conversación.",
    "money": "Expandirse con fuerza es riesgoso. Ahora proteger es ganancia.",
    "work": "Es probable la fricción con un superior. Suaviza el tono.",
    "health": "La tensión se acumula en hombros y cuello. Haz estiramientos para soltarla."
   },
   "advice": "Decide hoy una elección pospuesta y suelta el resto.",
   "obstacle": "Controlar y tener criterios rígidos",
   "hint": "Aparta un poco tu manera y escucha una vez al otro.",
   "timing": "en una semana",
   "luck": "Azul marino · número 5 · ordena la mesa y los papeles"
  },
  "hierophant": {
   "name": "El Hierofante",
   "kw": [
    "Consejo",
    "Tradición",
    "Aprendizaje"
   ],
   "up": {
    "general": "El consejo de alguien te fortalece hoy. Invertir en aprender es bueno.",
    "love": "El enfoque convencional funciona ahora. Dilo con claridad y sinceridad.",
    "money": "Los métodos probados son la respuesta. Aplaza los experimentos.",
    "work": "Un senior o mentor tiene la pista. Pregunta.",
    "health": "Los hábitos probados son la respuesta. Duerme y levántate a horas fijas."
   },
   "rev": {
    "general": "Las reglas rígidas agobian. Busca tu propia manera.",
    "love": "Tu ritmo importa más que el estándar de los demás.",
    "money": "Seguir a la multitud te cuesta dinero.",
    "work": "Recorta los trámites que solo guardan la forma.",
    "health": "Si la rutina te aprieta, cambia tu ruta de paseo."
   },
   "advice": "Pregunta hoy una vez a un mayor o mentor de confianza.",
   "obstacle": "Trámites vacíos y los criterios de otros",
   "hint": "Vuelve a fijar el criterio al ritmo de ustedes dos.",
   "timing": "en 2 semanas",
   "luck": "Azul celeste · número 6 · una biblioteca o aula"
  },
  "lovers": {
   "name": "Los Enamorados",
   "kw": [
    "Elección",
    "Vínculo",
    "Armonía"
   ],
   "up": {
    "general": "Llega un momento de entendimiento. Deja que el corazón elija.",
    "love": "Un vínculo se profundiza. Bueno para declararte o dar un paso.",
    "money": "Elegir juntos compensa. Hagan un plan compartido.",
    "work": "La colaboración va bien. Dos pueden ser más rápidos que uno.",
    "health": "Caminar juntos mejora el ánimo. Da un paseo de 20 minutos con alguien."
   },
   "rev": {
    "general": "Estás aplazando una elección. Aplazar también es elegir.",
    "love": "Sientes una diferencia de temperatura. Hace falta una charla honesta.",
    "money": "Los gastos compartidos causan malentendidos. Aclárenlo primero.",
    "work": "Los roles superpuestos crean fricción. Pongan límites.",
    "health": "La diferencia de temperatura en la relación se vuelve tensión corporal. Di una frase sincera."
   },
   "advice": "No pospongas la elección: di en voz alta hacia dónde va tu corazón.",
   "obstacle": "Indecisión y diferencia de temperatura",
   "hint": "Habla con sinceridad una vez y decide.",
   "timing": "en una semana",
   "luck": "Rosa · número 7 · un paseo con alguien que te gusta"
  },
  "chariot": {
   "name": "El Carro",
   "kw": [
    "Impulso",
    "Concentración",
    "Victoria"
   ],
   "up": {
    "general": "Hoy gana la velocidad. Sostén una meta y el camino se abre.",
    "love": "Dar el primer paso trae avance. No lo dejes desvanecer.",
    "money": "Lo que has empujado da fruto. No perderás en una negociación.",
    "work": "La concentración trae resultados. Termina una cosa hoy.",
    "health": "Buen día para hacer ejercicio. Muévete hasta sudar."
   },
   "rev": {
    "general": "Tu energía está dispersa. Reduce a una dirección y se libera.",
    "love": "Empujar cansa al otro. Ajusta el ritmo.",
    "money": "Demasiada velocidad invita errores. Comprueba una vez más.",
    "work": "La codicia te hace perder lo importante.",
    "health": "Si vas demasiado rápido, crece el riesgo de lesión. Baja la intensidad y añade descanso."
   },
   "advice": "Sujeta una sola meta y termina hoy una cosa sin falta.",
   "obstacle": "Esfuerzo disperso y prisa",
   "hint": "Deja una sola meta y pasa el resto a mañana.",
   "timing": "en 3 días",
   "luck": "Azul · número 8 · deporte o ejercicio"
  },
  "strength": {
   "name": "La Fuerza",
   "kw": [
    "Valor",
    "Paciencia",
    "Dominio"
   ],
   "up": {
    "general": "Puedes ganar sin empujar fuerte. La convicción serena es fuerza.",
    "love": "Dominar lo que sientes lo profundiza. Tragar la rabia compensa.",
    "money": "La gestión paciente es estable. Aguanta un poco más.",
    "work": "La constancia crea resultados. Hoy no flaquees.",
    "health": "La constancia brilla. Haz 10 minutos de estiramientos suaves cada día."
   },
   "rev": {
    "general": "La confianza tiembla. Logra primero un pequeño éxito.",
    "love": "Aguantar no es lo mismo que no sentir. Puedes decirlo con honestidad.",
    "money": "Tocar el dinero por ansiedad aumenta la pérdida.",
    "work": "No te presiones. Una cosa hoy.",
    "health": "La confianza tiembla. Duerme lo suficiente y cuida tu cuerpo."
   },
   "advice": "No empujes fuerte: aguanta una ronda más con suavidad.",
   "obstacle": "Aguantar sin expresar nunca",
   "hint": "Está bien decirlo claro. Nombra la emoción en vez de tragarla.",
   "timing": "en 2 semanas",
   "luck": "Rosa · número 9 · mascotas o jardín"
  },
  "hermit": {
   "name": "El Ermitaño",
   "kw": [
    "Reflexión",
    "Orden",
    "Soledad"
   ],
   "up": {
    "general": "El tiempo a solas es medicina. Ordenar en silencio trae la respuesta.",
    "love": "Retirarte para ordenar el corazón está bien. Eso no es evitar.",
    "money": "Es hora de revisar los gastos. Ordenar vale más que gastar nuevo.",
    "work": "Un día para concentrarte. El trabajo solo rinde más que las reuniones.",
    "health": "El tiempo a solas y en calma es recuperación. Apaga la luz temprano."
   },
   "rev": {
    "general": "Has estado solo demasiado tiempo. Hoy contacta con alguien.",
    "love": "Si cierras el corazón, el otro espera sin saber por qué.",
    "money": "No decidas solo. Búscalo una vez.",
    "work": "Preguntar a la persona correcta resuelve la mitad.",
    "health": "El aislamiento largo baja tu energía. Contacta con alguien."
   },
   "advice": "Da un paso atrás para ordenar y pregunta a quien sepa.",
   "obstacle": "Un corazón cerrado demasiado tiempo a solas",
   "hint": "Escribe a alguien hoy una vez y abre un poco el corazón.",
   "timing": "en un mes",
   "luck": "Gris pizarra · número 10 · un paseo o caminata tranquila"
  },
  "wheel": {
   "name": "La Rueda de la Fortuna",
   "kw": [
    "Giro",
    "Momento",
    "Azar"
   ],
   "up": {
    "general": "El flujo está girando. Algo inesperado se vuelve oportunidad.",
    "love": "El momento es bueno. Un encuentro casual puede traer un vínculo.",
    "money": "El dinero vuelve a su ciclo. Revisa pagos y devoluciones pendientes.",
    "work": "El tablero cambia. Subirse pronto es ventaja.",
    "health": "El flujo está girando. Reajusta tu ritmo diario."
   },
   "rev": {
    "general": "El flujo se detiene un tiempo. Espera sin apurarte.",
    "love": "Aunque no parezca el momento, no te apresures.",
    "money": "Cuenta otra vez los gastos fijos. Verás la fuga.",
    "work": "Aunque el cambio no guste, adáptate primero.",
    "health": "Sentirte estancada pesa en el cuerpo. El movimiento ligero es la respuesta."
   },
   "advice": "Revisa liquidaciones o reembolsos pendientes y súbete al flujo que cambia.",
   "obstacle": "Estancamiento e impaciencia",
   "hint": "Espera el momento mientras te prepares.",
   "timing": "este mes",
   "luck": "Dorado · número 11 · un lugar nuevo"
  },
  "justice": {
   "name": "La Justicia",
   "kw": [
    "Equilibrio",
    "Juicio",
    "Consecuencia"
   ],
   "up": {
    "general": "Lo que pones vuelve hoy. Juzgar con justicia no deja arrepentimiento.",
    "love": "El dar y recibir se equilibra. ¿Una sola parte se esfuerza?",
    "money": "Buen día para contratos y acuerdos. Deja las condiciones por escrito.",
    "work": "Tu habilidad se juzga con justicia. Ten las pruebas listas.",
    "health": "Equilibra tu ritmo diario. Sueño y comidas a horas regulares."
   },
   "rev": {
    "general": "Todo está inclinado. Mejor corregirlo aunque incomode.",
    "love": "El resentimiento guardado estalla al final. Dilo ahora.",
    "money": "Renegocia unas condiciones que te hacen perder.",
    "work": "Si algo es injusto, anótalo. Llegará el momento de hablar.",
    "health": "Una rutina desequilibrada trae fatiga. Recupera el balance."
   },
   "advice": "En contratos y liquidaciones, deja los términos por escrito y juzga con justicia.",
   "obstacle": "Términos desequilibrados y rencor acumulado",
   "hint": "Corrígelo aunque incomode. Guarda registro y elige el momento de hablar.",
   "timing": "en una semana",
   "luck": "Gris · número 12 · ordena contratos y cuentas"
  },
  "hanged": {
   "name": "El Colgado",
   "kw": [
    "Pausa",
    "Perspectiva",
    "Ceder"
   ],
   "up": {
    "general": "Quedarse quieto no es perder. Un cambio de mirada muestra la respuesta.",
    "love": "Verlo desde su lado explica algo. Espera un día.",
    "money": "Es una etapa de aguantar. Evita decisiones apresuradas.",
    "work": "Suéltalo un momento y aparece una manera mejor.",
    "health": "Detente y calma la respiración. Estirar y respirar hondo ayuda."
   },
   "rev": {
    "general": "No hace falta esperar más. Es hora de moverse.",
    "love": "Una relación sin conclusión debe terminar para tu paz.",
    "money": "Termina hoy la decisión de gasto pendiente.",
    "work": "Retoma lo pausado y el flujo vuelve.",
    "health": "Suelta la tensión acumulada de esperar. Un paseo ligero ayuda."
   },
   "advice": "Suelta un poco y cambia el ángulo: la respuesta aparece.",
   "obstacle": "Esperar sin conclusión y decisiones pospuestas",
   "hint": "Termina hoy una decisión pospuesta.",
   "timing": "en 2 semanas",
   "luck": "Turquesa · número 13 · yoga o meditación"
  },
  "death": {
   "name": "La Muerte",
   "kw": [
    "Final",
    "Transición",
    "Renacer"
   ],
   "up": {
    "general": "El final es el comienzo. Vacía y lo nuevo entra.",
    "love": "Lo que debe terminar debe terminar. Aferrarse duele más.",
    "money": "Cancela suscripciones y pagos recurrentes para cortar la fuga.",
    "work": "Termina la tarea vieja y llega trabajo nuevo.",
    "health": "Buen día para dejar un mal hábito. Corta la comida nocturna o la pantalla tarde."
   },
   "rev": {
    "general": "Estás sosteniendo lo que debe terminar. Soltarlo te alivia.",
    "love": "¿Intentas revivir un sentimiento que ya terminó?",
    "money": "Los gastos sin ordenar te siguen haciendo tropezar.",
    "work": "No te quedes en un proyecto terminado.",
    "health": "Te aferras a un hábito que debe terminar. Suelta uno."
   },
   "advice": "Termina hoy lo que debe acabar y deja libre el espacio para lo nuevo.",
   "obstacle": "Aferrarte a lo que ya terminó",
   "hint": "Suéltalo. Te sentirás más ligera.",
   "timing": "en un mes",
   "luck": "Negro y blanco · número 14 · deshazte de lo que no usas"
  },
  "temperance": {
   "name": "La Templanza",
   "kw": [
    "Mezcla",
    "Equilibrio",
    "Recuperación"
   ],
   "up": {
    "general": "La moderación es la mejor respuesta. Mezclar y ajustar trae buenos resultados.",
    "love": "Igualar el ritmo del otro profundiza el vínculo. Hoy con suavidad.",
    "money": "Ingresos y gastos se equilibran. Un plan modesto es lo mejor.",
    "work": "La colaboración y el ajuste brillan. Toma el papel intermedio.",
    "health": "La moderación es tu mejor salud. Bebe agua a menudo."
   },
   "rev": {
    "general": "Demasiado inclina la balanza. Hoy quita una cosa.",
    "love": "La temperatura emocional difiere mucho. Da un paso atrás y ajusta.",
    "money": "Evita una compra grande; divídela.",
    "work": "Una agenda sobrecargada acaba aplazándose.",
    "health": "Demasiado te hace caer. Hoy quita una cosa."
   },
   "advice": "Ajusta el ritmo de ambos, quita una cosa y encuentra el balance.",
   "obstacle": "Deseo excesivo y diferencia de temperatura",
   "hint": "Da un paso atrás y ajusta.",
   "timing": "esta semana",
   "luck": "Verde claro · número 15 · una taza de té caliente"
  },
  "devil": {
   "name": "El Diablo",
   "kw": [
    "Apego",
    "Tentación",
    "Hábito"
   ],
   "up": {
    "general": "La tentación fácil es la más peligrosa. Mira qué te ata.",
    "love": "Los celos y el apego tensan la relación. No nublen tu juicio.",
    "money": "Día de compras impulsivas. Espera diez minutos antes de pagar.",
    "work": "¿Te acomodas a una manera conocida?",
    "health": "Hoy eres débil ante la tentación. Cuida la comida nocturna, el alcohol y la pantalla tarde."
   },
   "rev": {
    "general": "Te liberas de lo que te ataba. La decisión de cortar toma fuerza.",
    "love": "Soltar el apego hace la relación más ligera.",
    "money": "Buen día para corregir hábitos de derroche. Empieza por las suscripciones.",
    "work": "Cortar un mal hábito cambia tu productividad.",
    "health": "La decisión de renunciar gana fuerza. Rompe solo un mal hábito."
   },
   "advice": "Espera 10 minutos antes de pagar y corta un hábito que te ata.",
   "obstacle": "Tentación fácil y apego",
   "hint": "Cancela una suscripción y suelta el móvil un rato.",
   "timing": "en 3 días",
   "luck": "Morado oscuro · número 16 · bloquea el móvil, apaga la pantalla"
  },
  "tower": {
   "name": "La Torre",
   "kw": [
    "Cambio brusco",
    "Sacudida",
    "Reconstrucción"
   ],
   "up": {
    "general": "Algo inesperado puede sacudir las cosas. Pero solo lo que cae se puede reconstruir.",
    "love": "Un problema oculto sale a la luz. Afrontarlo hace sólido el vínculo.",
    "money": "Prepárate para gastos repentinos. Un pequeño colchón ayuda mucho.",
    "work": "Aunque llegue un cambio repentino, tu habilidad permanece.",
    "health": "Prepárate para lo inesperado. Evita una agenda excesiva y protege tu sueño."
   },
   "rev": {
    "general": "Estás frenando un gran cambio. Cambiar poco a poco evita el golpe.",
    "love": "Repara las grietas pequeñas y la relación se sostiene.",
    "money": "Revisar tus finanzas ahora evita una crisis.",
    "work": "Corrige los puntos débiles uno a uno.",
    "health": "Reparar grietas pequeñas a tiempo evita un gran derrumbe. Un chequeo."
   },
   "advice": "Saca a la luz el problema oculto y reconstruye lo caído.",
   "obstacle": "Un problema oculto que has evitado",
   "hint": "Empieza con cambios pequeños y pasarás sin sobresalto.",
   "timing": "en una semana",
   "luck": "Naranja · número 17 · fondo de emergencia y botiquín"
  },
  "star": {
   "name": "La Estrella",
   "kw": [
    "Esperanza",
    "Sanación",
    "Intuición"
   ],
   "up": {
    "general": "La oscuridad se despeja. Decir tu deseo en voz alta abre el flujo.",
    "love": "La sinceridad llega. Las heridas antiguas sanan.",
    "money": "Las ideas y la gente ayudan. Saca un plan aplazado.",
    "work": "La mirada larga toma fuerza. La dirección es correcta.",
    "health": "Cuerpo y mente se recuperan. Pasea mirando el cielo nocturno."
   },
   "rev": {
    "general": "La esperanza se apaga. Una alegría pequeña basta hoy.",
    "love": "No te desgastes en la distancia entre el ideal y lo real.",
    "money": "No inviertas fuerte solo por esperanza.",
    "work": "Haz el plan un poco más realista.",
    "health": "Estás agotada mientras se nubla la esperanza. Una pequeña alegría basta."
   },
   "advice": "Di tu deseo en voz alta y saca otra vez el plan pospuesto.",
   "obstacle": "La brecha entre ideal y realidad",
   "hint": "Reduce el plan a algo realista.",
   "timing": "en un mes",
   "luck": "Azul cielo y plata · número 18 · paseo nocturno, mirar estrellas"
  },
  "moon": {
   "name": "La Luna",
   "kw": [
    "Ansiedad",
    "Instinto",
    "Secretos"
   ],
   "up": {
    "general": "Lo que ves no es todo. Confía en tu instinto y luego comprueba.",
    "love": "Las señales ambiguas te mueven. No adivines antes de comprobar.",
    "money": "Busca condiciones ocultas. Un contrato apresurado es riesgoso.",
    "work": "La información está incompleta. Decide tras comprobar.",
    "health": "La ansiedad altera tu sueño. Apaga las pantallas y calma la respiración antes de dormir."
   },
   "rev": {
    "general": "Un malentendido se aclara. Nombra el origen de tu ansiedad.",
    "love": "Decir el sentimiento oculto despeja el aire.",
    "money": "Las condiciones confusas se ordenan. Revisa otra vez.",
    "work": "La dirección borrosa se enfoca. Ordena ahora.",
    "health": "Aclarar un malentendido te alivia. Ponle nombre a la ansiedad."
   },
   "advice": "No supongas: comprueba. Mira bien las condiciones ocultas.",
   "obstacle": "Información incompleta y señales vagas",
   "hint": "Decide después de comprobar. Los términos confusos se ordenan.",
   "timing": "en 2 semanas",
   "luck": "Azul violáceo · número 19 · paseo junto al agua, una taza de té"
  },
  "sun": {
   "name": "El Sol",
   "kw": [
    "Alegría",
    "Logro",
    "Vitalidad"
   ],
   "up": {
    "general": "Un día claramente bueno. Mostrarlo abiertamente lo mejora.",
    "love": "La risa ilumina el vínculo. Se sienten bien juntos.",
    "money": "El dinero fluye claro. Cobra lo que te deben.",
    "work": "Los resultados se ven. Presenta y comparte con confianza.",
    "health": "La luz del sol es tu medicina. Camina 15 minutos al aire libre de día."
   },
   "rev": {
    "general": "La alegría se apaga un poco. No hace falta forzar la sonrisa.",
    "love": "¿Esperas demasiado de esa persona?",
    "money": "Un pequeño optimismo aumenta el gasto. Comprueba una vez.",
    "work": "Los resultados pueden tardar, pero no desaparecen.",
    "health": "No tienes que forzarte a estar radiante. Descansa bien y vuelve a salir."
   },
   "advice": "No lo escondas: muéstralo. Cobra lo que te deben y comparte los resultados.",
   "obstacle": "Expectativas grandes y optimismo pequeño",
   "hint": "Baja un poco la expectativa y comprueba una vez más.",
   "timing": "hoy o en 3 días",
   "luck": "Amarillo y naranja · número 20 · una ventana con sol"
  },
  "judgement": {
   "name": "El Juicio",
   "kw": [
    "Despertar",
    "Decisión",
    "Llamada"
   ],
   "up": {
    "general": "La respuesta vuelve. Toma hoy la decisión aplazada.",
    "love": "Vuelve el contacto o se ordena el corazón. Ten valor.",
    "money": "Los problemas viejos se resuelven. No aplaces el ajuste.",
    "work": "Buen día para intentarlo otra vez. No es tarde.",
    "health": "Buen día para intentarlo de nuevo. Retoma el ejercicio regular."
   },
   "rev": {
    "general": "Estás repitiendo la misma conclusión. Actúa distinto esta vez.",
    "love": "¿Repites el mismo error?",
    "money": "Revisa la factura pendiente antes de que crezca.",
    "work": "No dejes pasar el comentario; aplícalo.",
    "health": "Para no repetir el mismo error, cambia un pequeño hábito diario."
   },
   "advice": "Toma hoy la decisión pospuesta y vuelve a empezar.",
   "obstacle": "La misma conclusión que se repite",
   "hint": "Elige una cosa que cambiar y hazla hoy.",
   "timing": "esta semana",
   "luck": "Dorado · número 21 · una rutina que reinicias"
  },
  "world": {
   "name": "El Mundo",
   "kw": [
    "Culminación",
    "Logro",
    "Siguiente"
   ],
   "up": {
    "general": "Un ciclo se completa. Celebra el final y prepara lo siguiente.",
    "love": "La relación entra en una etapa estable. Cuida lo que tienes.",
    "money": "La preparación larga da fruto. Un día gratificante.",
    "work": "El proyecto se cierra. El último detalle cambia la evaluación.",
    "health": "Un ciclo se cierra. Deja descansar el cuerpo y prepara lo siguiente."
   },
   "rev": {
    "general": "Casi llegas pero falta el remate. Rellena el último hueco.",
    "love": "No pasa nada por no ser perfecto. No te apresures.",
    "money": "Aparecen gastos de cierre. Revisa hasta lo pequeño.",
    "work": "Saltarse la revisión final crea rehacer.",
    "health": "El cierre queda a medias. Completa el último detalle y descansa."
   },
   "advice": "Celebra el final y completa un último detalle.",
   "obstacle": "Cierre incompleto y pesar",
   "hint": "No te saltes la última revisión.",
   "timing": "en un mes",
   "luck": "Azul marino y blanco · número 22 · viajar, celebrar algo terminado"
  }
 }
};
