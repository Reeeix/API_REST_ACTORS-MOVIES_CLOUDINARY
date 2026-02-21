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

- GET /actors  
Obtiene todos los actores.

- POST /actors  
Crea un actor con imagen (multipart/form-data).

- PUT /actors/:id  
Actualiza un actor.

- DELETE /actors/:id  
Elimina un actor y su imagen en Cloudinary.

---

### 🎬 Movies

- GET /movies  
Obtiene todas las películas.

- GET /movies/:id  
Obtiene una película por ID.

- POST /movies  
Crea una película con imagen y múltiples actores.

En Insomnia (multipart/form-data):

- title → texto
- actors → repetir el campo varias veces con distintos IDs
- poster → archivo

PUT /movies/:id  
Actualiza una película.

DELETE /movies/:id  
Elimina la película y su imagen en Cloudinary.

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
MONGO_URI=tu_uri_de_mongodb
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
node src/utils/seeds/actors.js
node src/utils/seeds/movies.js
```

---
### Mejoras que implementaría si quisiera hacer evolucionar esta API a una aplicación real:
1. Actualización inteligente de imágenes en el endpoint PUT (que se eliminen de cloudinary y se guarden las nuevas)
2. Validación de ID's de actores (comprobar que existen)
3. Cuando se elimina un actor, eliminar su referencia de las películas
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
- Intento de reutilizacion de storage (entendí que con la misma función, pudiéramos subir las fotos a diferentes carpetas)


