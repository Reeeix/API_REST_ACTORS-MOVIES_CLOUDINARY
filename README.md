# 🎬 Movies & Actors API

API REST desarrollada con Node.js, Express y MongoDB para la gestión de películas y actores, incluyendo subida y eliminación de imágenes con Cloudinary.

---

## 🚀 Tecnologías

- Node.js
- Express
- MongoDB
- Mongoose
- Multer
- Multer Storage Cloudinary
- Cloudinary
- Dotenv
- Nodemon
- Insomnia

---

## 📁 Estructura del proyecto

```
src/
└── api/
├── controllers/
│ ├── actors.js
│ └── movies.js
├── models/
│ ├── actors.js
│ └── movies.js
├── routes/
│ ├── actors.js
│ └── movies.js
├── assets/
│ ├── actors/
│ │ ├── Cristoph Waltz.webp
│ │ ├── Margot Robbie.jpg
│ │ ├── Robert de niro.jpg
│ │ └── Sabrina carpenter.jpg
│ └── movies/
│ ├── Amsterdam robert y margot.jpg
│ ├── Tarzan cristoph y margot.jpg
│ └── thenatesabrina.jpg
├── config/
│ ├── bd.js
│ └── cloudinary.js
├── data/
│ └── actors.js
├── middlewares/
│ └── file.js
├── utils/
│ ├── seeds/
│ │ └── actors.seed.js
│ └── deletefile.js
index.js
.env
.gitignore
package.json
package-lock.json
```

---

## 🧩 Modelos

### 🎭 Actor

- name → String (required)
- photo → String (URL de Cloudinary, required)
- timestamps: true

### 🎬 Movie

- title → String (required)
- poster → String (URL de Cloudinary)
- actors → Array de ObjectId (ref: "actors")
- timestamps: true

---

## 🔗 Relación

- Una película puede tener múltiples actores
- Se utiliza populate("actors") para obtener la información completa
---

## 📡 Endpoints

### 🎭 Actors

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/actors` | Obtiene todos los actores. |
| GET | `/actors/:id` | Obtiene un actor por ID. |
| POST | `/actors` | Crea un actor con imagen (`multipart/form-data`). |
| PUT | `/actors/:id` | Actualiza un actor (incluyendo imagen). |
| DELETE | `/actors/:id` | Elimina un actor, su imagen y su referencia en películas. |

---

### 🎬 Movies

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/movies` | Obtiene todas las películas. |
| GET | `/movies/:id` | Obtiene una película por ID. |
| POST | `/movies` | Crea una película con imagen y múltiples actores. |
| PUT | `/movies/:id` | Actualiza película, imagen y añade actores sin sobreescribir los existentes. |
| DELETE | `/movies/:id` | Elimina la película y su imagen en Cloudinary. |

En Insomnia (multipart/form-data):

- title → texto
- actors → repetir el campo varias veces con distintos IDs
- poster → archivo

---

## 📸 Gestión de imágenes

1. El archivo se envía como multipart/form-data
2. Multer lo sube automáticamente a Cloudinary
3. Se guarda req.file.path en la base de datos
4. Al eliminar un recurso, se elimina también la imagen usando su public_id

---

## ▶️ Instalación

### 1. Instalar dependencias

```
npm install
```

### 2. Configurar variables de entorno (.env)

```
PORT=3000
DB_URL=tu_uri_de_mongodb
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
```

### 3. Ejecutar el servidor

```
npm run dev
```

### 4. Ejecutar seeds (opcional)

```
node src/utils/seeds/actors.seed.js
```

---
### Mejoras implementadas para evolucionar esta API a una aplicación real
1. Actualización inteligente de imágenes en endpoints `PUT` (se elimina la imagen anterior de Cloudinary y se guarda la nueva).
2. Validación de IDs de actores al crear y actualizar películas (solo se permiten actores existentes).
3. Al eliminar un actor, también se elimina su referencia en las películas (`$pull`).
---
## ✅ Conclusión

Proyecto completo de API REST con:

- Servidor con express
- Conexión a BBDD mediante mongoose
- Creación de dos modelos, ambos con un campo donde podemos almacenar un archivo
- Una semilla de datos (actores)
- Una relación entre colecciones
- CRUD completo de las dos colecciones
- Subida y eliminación dinámica de imágenes a cloudinary


