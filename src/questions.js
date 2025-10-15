const questions = [
  {
    "objective": "Fomentar la lectura en primaria",
    "options": [
      {
        "id": "a",
        "title": "Libro CC",
        "meta": "CC-BY",
        "emoji": "📘"
      },
      {
        "id": "b",
        "title": "Escaneo sin permiso",
        "meta": "Infringe",
        "emoji": "📄"
      },
      {
        "id": "c",
        "title": "Ficha desconocida",
        "meta": "Licencia desconocida",
        "emoji": "🗒️"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Planetas del sistema solar",
    "options": [
      {
        "id": "a",
        "title": "Revista comprada",
        "meta": "Con permiso",
        "emoji": "📰"
      },
      {
        "id": "b",
        "title": "Ficha CC-BY",
        "meta": "Compartir adaptando",
        "emoji": "📄"
      },
      {
        "id": "c",
        "title": "Web pirata",
        "meta": "Sin créditos",
        "emoji": "🌐"
      }
    ],
    "correct": "b"
  },
  {
    "objective": "Expresión escrita",
    "options": [
      {
        "id": "a",
        "title": "Cuaderno propio",
        "meta": "Creación propia",
        "emoji": "✍️"
      },
      {
        "id": "b",
        "title": "Extracto sin permiso",
        "meta": "Protegido",
        "emoji": "📕"
      },
      {
        "id": "c",
        "title": "Folleto comercial",
        "meta": "Sin uso educativo",
        "emoji": "📢"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Animales vertebrados e invertebrados",
    "options": [
      {
        "id": "a",
        "title": "Atlas comprado",
        "meta": "Permiso escolar",
        "emoji": "🗺️"
      },
      {
        "id": "b",
        "title": "Captura protegida",
        "meta": "Sin licencia",
        "emoji": "📸"
      },
      {
        "id": "c",
        "title": "Ilustraciones alumnos",
        "meta": "Creación propia",
        "emoji": "🎨"
      }
    ],
    "correct": "c"
  },
  {
    "objective": "Hábitos de estudio",
    "options": [
      {
        "id": "a",
        "title": "Guía dominio público",
        "meta": "Usable",
        "emoji": "📚"
      },
      {
        "id": "b",
        "title": "Libro con DRM",
        "meta": "No imprimible",
        "emoji": "🔒"
      },
      {
        "id": "c",
        "title": "Apuntes foro",
        "meta": "Desconocido",
        "emoji": "📝"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Medidas y capacidades",
    "options": [
      {
        "id": "a",
        "title": "Fichas CC",
        "meta": "Reutilizable",
        "emoji": "📏"
      },
      {
        "id": "b",
        "title": "Copias sin permiso",
        "meta": "Protegido",
        "emoji": "📄"
      },
      {
        "id": "c",
        "title": "Actividad docente",
        "meta": "Propia",
        "emoji": "🧾"
      }
    ],
    "correct": "c"
  },
  {
    "objective": "Ciclo del agua",
    "options": [
      {
        "id": "a",
        "title": "Poster con permiso",
        "meta": "Comprado",
        "emoji": "🖼️"
      },
      {
        "id": "b",
        "title": "Imagen buscador sin licencia",
        "meta": "Riesgo",
        "emoji": "🌊"
      },
      {
        "id": "c",
        "title": "Dibujo alumnos",
        "meta": "Creación propia",
        "emoji": "🎨"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Tolerancia y convivencia",
    "options": [
      {
        "id": "a",
        "title": "Libro licencia educativa",
        "meta": "Permiso",
        "emoji": "📘"
      },
      {
        "id": "b",
        "title": "Artículo protegido",
        "meta": "No usar",
        "emoji": "📄"
      },
      {
        "id": "c",
        "title": "Material sin autor",
        "meta": "Evitar",
        "emoji": "❓"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Ciclo vital de plantas",
    "options": [
      {
        "id": "a",
        "title": "Guía CC0",
        "meta": "Dominio público",
        "emoji": "🌱"
      },
      {
        "id": "b",
        "title": "Imágenes protegidas",
        "meta": "Sin permiso",
        "emoji": "📸"
      },
      {
        "id": "c",
        "title": "Material comercial",
        "meta": "No usar",
        "emoji": "📦"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Geografía local",
    "options": [
      {
        "id": "a",
        "title": "Mapa licencia educativa",
        "meta": "Uso permitido",
        "emoji": "🗺️"
      },
      {
        "id": "b",
        "title": "Mapa escaneado",
        "meta": "Derechos reservados",
        "emoji": "📕"
      },
      {
        "id": "c",
        "title": "Mapa alumnos",
        "meta": "Creación propia",
        "emoji": "🧭"
      }
    ],
    "correct": "c"
  },
  {
    "objective": "Matemáticas básicas",
    "options": [
      {
        "id": "a",
        "title": "Fichas CC-BY-SA",
        "meta": "Compartir adaptando",
        "emoji": "➗"
      },
      {
        "id": "b",
        "title": "Problemas libro reciente",
        "meta": "Infracción",
        "emoji": "📘"
      },
      {
        "id": "c",
        "title": "Cuaderno profesor",
        "meta": "Propio",
        "emoji": "✏️"
      }
    ],
    "correct": "c"
  },
  {
    "objective": "Iniciación informática",
    "options": [
      {
        "id": "a",
        "title": "Manual open-source",
        "meta": "Licencia libre",
        "emoji": "💻"
      },
      {
        "id": "b",
        "title": "Captura software",
        "meta": "Restringido",
        "emoji": "🖼️"
      },
      {
        "id": "c",
        "title": "Guía sin autor",
        "meta": "Evitar",
        "emoji": "❓"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Cultura y patrimonio",
    "options": [
      {
        "id": "a",
        "title": "Folleto municipal permiso",
        "meta": "Uso permitido",
        "emoji": "🏛️"
      },
      {
        "id": "b",
        "title": "Artículo paywall",
        "meta": "No usar",
        "emoji": "🔐"
      },
      {
        "id": "c",
        "title": "Imágenes archivo sin licencia",
        "meta": "Evitar",
        "emoji": "📷"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Salud y alimentación",
    "options": [
      {
        "id": "a",
        "title": "Guía pública",
        "meta": "Dominio público",
        "emoji": "🥗"
      },
      {
        "id": "b",
        "title": "Publicidad comercial",
        "meta": "No didáctico",
        "emoji": "📣"
      },
      {
        "id": "c",
        "title": "Documento escaneado",
        "meta": "Infringe",
        "emoji": "📄"
      }
    ],
    "correct": "a"
  },
  {
    "objective": "Introducción a la música",
    "options": [
      {
        "id": "a",
        "title": "Partitura dominio público",
        "meta": "Puede reproducirse",
        "emoji": "🎼"
      },
      {
        "id": "b",
        "title": "Canción reciente",
        "meta": "Copyright",
        "emoji": "🎵"
      },
      {
        "id": "c",
        "title": "Ficha profesor",
        "meta": "Propia",
        "emoji": "📝"
      }
    ],
    "correct": "a"
  }
];
export default questions;
