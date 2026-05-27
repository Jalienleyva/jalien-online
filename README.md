# 🌌 Jallien — Camisetas Personalizadas

Tienda en línea de camisetas personalizadas con estética galáctica.  
Construida con HTML, CSS, JavaScript y Firebase como base de datos en la nube.

---

## 📁 Estructura del Proyecto

```
jallien/
├── index.html        → Estructura HTML limpia (sin estilos ni JS inline)
├── style.css         → Todos los estilos visuales del proyecto
├── script.js         → Lógica: carrito, productos, formulario, animaciones
├── firebase.js       → Conexión a la base de datos en la nube (Firestore)
├── vercel.json       → Configuración de despliegue en Vercel
├── .env.example      → Plantilla de variables de entorno (compartible)
├── .env              → Variables reales con claves secretas (NO subir a GitHub)
├── .gitignore        → Lista de archivos que Git debe ignorar
└── README.md         → Este archivo
```

---

## 🚀 Guía de Despliegue: GitHub → Vercel

Sigue estos pasos en orden para publicar tu página en internet.

### Paso 1 — Prepara tu repositorio en GitHub

1. Ve a [github.com](https://github.com) y crea una cuenta si no tienes una.
2. Haz clic en **"New repository"** y nómbralo `jallien`.
3. En tu computadora, abre la terminal en la carpeta del proyecto y ejecuta:

```bash
git init
git add .
git commit -m "Primer commit - Jallien v1.0"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/jallien.git
git push -u origin main
```

> ✅ El archivo `.gitignore` ya está configurado para que `.env` **nunca** se suba.

---

### Paso 2 — Configura Firebase

1. Ve a [console.firebase.google.com](https://console.firebase.google.com).
2. Crea un proyecto nuevo llamado `jallien`.
3. Ve a **Configuración del proyecto** (ícono ⚙️) → **Tus apps** → ícono Web (`</>`).
4. Registra la app y copia los valores del objeto `firebaseConfig`.
5. En el menú lateral, ve a **Firestore Database** → **Crear base de datos** → Modo de prueba.

---

### Paso 3 — Configura las variables de entorno localmente

1. Copia el archivo de ejemplo:
   ```bash
   cp .env.example .env
   ```
2. Abre `.env` y pega los valores reales de tu `firebaseConfig`.

---

### Paso 4 — Despliega en Vercel

1. Ve a [vercel.com](https://vercel.com) y crea una cuenta (puedes entrar con GitHub).
2. Haz clic en **"Add New Project"** → Importa tu repositorio `jallien`.
3. Antes de desplegar, agrega tus variables de entorno:
   - Ve a **Settings → Environment Variables**
   - Agrega cada variable de tu `.env` (nombre y valor)
4. Haz clic en **Deploy**. ¡Tu página estará en línea en segundos!

---

## 🔐 Seguridad — Por qué `.env` nunca va a GitHub

El archivo `.env` contiene tus **claves secretas de Firebase**.  
Si alguien más las obtiene, podría:

- Leer todos los mensajes de tus clientes
- Escribir o borrar datos en tu base de datos
- Generar cargos en tu cuenta de Firebase

Por eso el `.gitignore` lo bloquea automáticamente.  
En Vercel, las variables se configuran de forma segura en el panel de control.

---

## 🛠️ Tecnologías Utilizadas

| Tecnología   | Uso                                      |
|-------------|------------------------------------------|
| HTML5        | Estructura del sitio                     |
| CSS3         | Estilos y animaciones                    |
| JavaScript   | Lógica del carrito y renderizado         |
| Tailwind CSS | Utilidades de layout (vía CDN)           |
| Firebase     | Base de datos en la nube (Firestore)     |
| Vercel       | Hosting y despliegue continuo            |

---

## ✨ Características

- 🛒 Carrito de compras funcional con selección de talla y color
- 📬 Formulario de contacto que guarda mensajes en Firebase
- 🌟 Fondo estelar animado generado con JavaScript
- 📱 Diseño responsive (móvil y escritorio)
- ⚡ Despliegue automático en Vercel al hacer push a GitHub

---

*Jallien © 2024 — Estética Galáctica*
