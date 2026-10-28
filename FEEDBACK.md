# Feedback del Trabajo Práctico

**Equipo:** ADJJ — `ejercicio-47-grupo-5`

---

## Integrantes 👥

| Usuario / email git | Alumno | Commits | Líneas (agregadas + eliminadas) | % aporte |
|---|---|---|---|---|
| `David Acosta` <davidisrraelacostaz.9@gmail.com> + `David555acosta` (noreply de GitHub) | ACOSTA ZOLABARRIETA, David Isrrael | 18 | 4458 | **57,0 %** |
| `JONATHAN JORGE GIACOMINI` <joniyale13@gmail.com> + `jonicoke` <cokejonathang@gmail.com> | GIACOMINI, Jonathan Jorge | 13 | 673 | **20,3 %** |
| `JukySkr` / `joaquincacciatore` <joaquincacciatore@gmail.com> | CACCIATORE, Joaquín Mateo | 8 | 507 | **13,2 %** |
| `Alan Gonzalez` <alanagustin724@gmail.com> | GONZALEZ, Alan Agustín | 5 | 469 | **9,5 %** |

**Cómo se calculó:** el % de aporte combina un 50 % de la proporción de commits y un 50 % de la proporción de líneas agregadas + eliminadas. No se cuentan `package-lock.json`, las bases `.db`/`.sqlite`, las imágenes ni el commit inicial de la cátedra.

- ✅ **Todos los integrantes tienen commits.**
- ℹ️ Algunos commits salen con otra identidad. Los de `David555acosta` (email noreply de GitHub) se sumaron a David. Los de `jonicoke` (<cokejonathang@gmail.com>, un email que no figura en la lista) se asignaron a Jonathan por el nombre de usuario. **Si esa asignación no es correcta, avísennos.**
- ⚖️ El aporte está bastante concentrado: casi el 57 % es de una sola persona. Parte de esas líneas son las colecciones de Postman, que son JSON muy largos. Para el próximo TP les sugerimos repartir por entidad o por funcionalidad, con ramas y commits chicos de cada integrante. Así todos practican todas las capas (modelo, rutas, middlewares) y el historial muestra mejor el trabajo de cada uno.

---

## Resumen General 📝

¡Buen trabajo, equipo! 🎉 El proyecto tiene mucho alcance: CRUD de todas las entidades, endpoints para las relaciones, **los dos bonus** (subida de imágenes con `multer` y followers) y documentación Swagger servida por el propio servidor. La arquitectura está bien separada en routes / controllers / middlewares / schemas / models / config. También armaron un conjunto de **middlewares genéricos y parametrizables** muy prolijo. El atributo virtual de visibilidad de comentarios está muy bien resuelto, con la configuración aislada en un módulo propio.

Las oportunidades de mejora más importantes son de **integridad de datos**. La descripción del post quedó opcional, un `nickName` repetido responde 500 y borrar un usuario con publicaciones falla. Además, el servidor borra la base en cada arranque. Son errores puntuales y, con lo que ya construyeron, se corrigen con pocos cambios.

---

## Fortalezas 💪

1. **Middlewares genéricos y reutilizables** — `src/middlewares/generalValidators/validators.js:1-58`
   `validatorExist(Model)`, `validadorId`, `validatorSchema(schema)` y `validatorExistInBody(Model, campo)` se aplican en todas las rutas. Es exactamente la idea de middleware parametrizable vista en clase, y la extendieron para validar ids que llegan en el body. El resultado es menos código repetido y respuestas de error consistentes.

2. **Atributo virtual bien resuelto y configurable** — `src/db/models/comment.js:16-25` y `src/config/comments.js:3-21`
   `isVisible` es `DataTypes.VIRTUAL` y declara su dependencia (`['created_at']`). Los meses se leen de `COMMENT_MAX_AGE_MONTHS`, con un valor por defecto y validación del valor recibido. El cálculo de la fecha de corte además evita el desborde de fin de mes (31 de marzo − 1 mes). Muy pocos equipos llegaron a ese nivel de detalle 👏.

3. **La regla de ocultar comentarios se aplica de verdad al consultar el post** — `src/controllers/postController.js:36-39` y `src/controllers/commentController.js:18-21`
   `GET /redSocial/post/:id` y `GET /redSocial/post/:id/comments` filtran por `isVisible`. Lo verificamos con `COMMENT_MAX_AGE_MONTHS=0`: los comentarios dejan de mostrarse.

4. **Relación N-M de tags bien modelada y protegida** — `src/db/models/post.js:7-12`, `src/db/models/tag.js:6-9` y `src/middlewares/tagValidator.js:10-36`
   La tabla intermedia `TagPost` tiene clave primaria compuesta y `ON DELETE CASCADE`, y la descripción del tag es única. Los middlewares responden 409 si el post ya tiene el tag, 404 si el tag no existe y 400 si `idTag` no es un entero.

5. **Validaciones Joi estrictas** — `src/schemas/postSchema.js:4-33` y `.unknown(false)` en todos los schemas
   La fecha del post tiene que ser real (no acepta 2026-02-31) y no puede ser futura. Los campos no esperados se rechazan con 400.

6. **Los dos bonus implementados** 🌟 — `src/middlewares/upload.js`, `src/db/models/follower.js:18-37` y `src/schemas/followerSchema.js:15-26`
   Las imágenes se guardan en `src/uploads` y se sirven como estáticos. Los followers tienen un índice único `(followerId, followedId)`, Joi impide que un usuario se siga a sí mismo y un seguimiento repetido devuelve 409.

---

## Observaciones 🔍

### 🧩 Funcionalidad / Requerimientos

### La descripción del post no es obligatoria

**Estado:** ❌

**Severidad:** 🔴

**Ubicación:** `src/db/models/post.js:35` y `src/schemas/postSchema.js:35`

**Descripción:** El enunciado pide que toda publicación tenga **obligatoriamente** una descripción. En el modelo, `descripcion` es `DataTypes.STRING` sin `allowNull: false`, y en Joi está marcada `.optional()`. Probamos crear un post sin descripción y la API respondió `201`.

**Impacto:** Entran a la base publicaciones que no cumplen una regla central del dominio.

**Recomendación:** Exigirla en las dos capas: Joi para responder 400 con un mensaje claro, y el modelo como última defensa.
```js
// post.js
descripcion: { type: DataTypes.STRING(500), allowNull: false, validate: { notEmpty: true } },
// postSchema.js
descripcion: Joi.string().trim().min(1).max(500).required().messages({ 'any.required': 'descripcion es requerida', ... }),
```

### La base de datos se borra en cada arranque

**Estado:** ⚠️

**Severidad:** 🟠

**Ubicación:** `src/main.js:22-29`

**Descripción:** Usar `sync()` está perfecto, el problema es la opción `force`. `sequelize.sync({ force: true })` hace `DROP TABLE` de todas las tablas cada vez que se levanta el servidor (con `nodemon`, cada vez que se guarda un archivo). Además se ejecuta sin `await` y después de `listen`, así que el servidor puede recibir pedidos antes de que existan las tablas.

**Impacto:** Se pierden todos los datos cargados al reiniciar, y quien prueba la API puede pensar que algo no se guardó.

**Recomendación:** Usar `sync()` sin `force` (o `alter` mientras desarrollan) y levantar el servidor recién cuando termine:
```js
sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`La APP está escuchando en el puerto ${PORT}...`));
});
```

### No se puede borrar un usuario (exige body y falla si tiene posts)

**Estado:** ❌

**Severidad:** 🔴

**Ubicación:** `src/routes/userRoutes.js:118` y `src/db/models/user.js:20-26`

**Descripción:** Hay dos problemas juntos. El `DELETE /redSocial/users/:id` tiene `validatorSchema(schemaUser)`, así que sin un body con `nickName` responde `400 "value" is required`. Y si se manda el body, un usuario con publicaciones da `500 SQLITE_CONSTRAINT: FOREIGN KEY constraint failed`, porque `User.hasMany(Post)` no define `onDelete` (la FK queda `ON DELETE NO ACTION`). Lo mismo pasa con un usuario que tiene seguidores (`follower.js:6-14`).

**Impacto:** La "D" del CRUD de usuarios no funciona en el caso normal, y cuando falla, el error es un 500 sin explicación.

**Recomendación:** Sacar el `validatorSchema` del DELETE y decidir qué pasa con las dependencias: `onDelete: 'CASCADE'` en las asociaciones, o un middleware que responda `409` con un mensaje claro si hay posts. Lo mismo aplica a `Post.hasMany(PostImage)`, que hoy deja imágenes huérfanas con `idPost = NULL`.
```js
User.hasMany(models.Post, { foreignKey: 'userId', as: 'posts', onDelete: 'CASCADE' });
Post.hasMany(models.PostImage, { foreignKey: 'idPost', as: 'images', onDelete: 'CASCADE' });
```

### Asociar una imagen inexistente a un post responde "éxito"

**Estado:** ❌

**Severidad:** 🟠

**Ubicación:** `src/controllers/postController.js:129-142` y `src/routes/postRoutes.js:191-196`

**Descripción:** `POST /redSocial/post/:id/image/:idImage` no valida que la imagen exista. Con `idImage=999` responde `200 "Imagen agregada con éxito al post"`. Además, para "quitar" una imagen de un post solo existe `DELETE /redSocial/image/:id`, que borra la imagen completa. Para desasociarla sin borrarla habría que hacer un PUT con otro `idPost`.

**Impacto:** La respuesta engaña al cliente, y la gestión de imágenes de un post queda repartida entre dos recursos.

**Recomendación:** Reutilizar el middleware genérico también para `idImage` (por ejemplo, un `validatorExist(PostImage, 'idImage')` que reciba el nombre del parámetro). Si quieren, agreguen un `DELETE /redSocial/post/:id/image/:idImage` que verifique que la imagen pertenezca a ese post.

### 🏗️ Arquitectura

### Código sin uso y migraciones de otro ejercicio

**Estado:** ⚠️

**Severidad:** 🟡

**Ubicación:** `src/controllers/imagenController.js`, `src/controllers/postController.js:107-128`, `src/db/migrations/20261008045033-create-serie.js` y `src/schemas/userSchema.js:31-54`

**Descripción:** `imagenController.js` duplica `imageController.js` y no se usa. `getCommentsByPost` no se exporta y usa `User` sin importarlo. Las migraciones crean tablas que no coinciden con los modelos (`Series`, `plataforma`). Y `validatorCommentOwner`, que es un middleware, está dentro de un archivo de schemas.

**Impacto:** Confunde a quien lee el proyecto, sobre todo a quien tiene que defenderlo o mantenerlo.

**Recomendación:** Borrar lo que no se usa y mover `validatorCommentOwner` a `middlewares/`. Las migraciones no eran obligatorias: si no las usan, pueden eliminarlas.

### 🗃️ Modelado

### Restricciones de integridad incompletas en `PostImage`

**Estado:** ⚠️

**Severidad:** 🟡

**Ubicación:** `src/db/models/postimage.js:14-23`

**Descripción:** El enunciado nombra la entidad `Post_Images`, y en el modelo es `PostImage` con el campo `urlimage`. `idPost` acepta `null` (`allowNull: true`), así que pueden existir imágenes que no pertenecen a ningún post. `urlimage` tampoco es obligatoria.

**Impacto:** El modelo deja pasar datos que el dominio no contempla (una imagen siempre es de un post). Además, el nombre se aleja del vocabulario de los sponsors.

**Recomendación:** Respetar el nombre `Post_Images` y declarar `allowNull: false` en `urlimage` e `idPost`, o justificar por qué permiten imágenes sueltas (por ejemplo, subir primero y asociar después).

### ✅ Validaciones

### `nickName` duplicado responde 500

**Estado:** ⚠️

**Severidad:** 🟠

**Ubicación:** `src/middlewares/userValidator.js:3-22` (definido y sin usar) y `src/routes/userRoutes.js:68,98`

**Descripción:** El `unique` del modelo funciona, pero nadie captura el error. Crear o editar un usuario con un `nickName` ya usado responde `500 {"error":"Validation error"}`. Ya tienen escrito `validatorUnique(modelo, campo)`, que resuelve justo esto, pero no está en las rutas.

**Impacto:** Una regla explícita del enunciado ("no se puede repetir") termina en un error genérico de servidor en vez de un `409` claro.

**Recomendación:**
```js
router.post('/', validatorSchema(schemaUser), validatorUnique(User, 'nickName'), controllerUser.createUser);
router.put('/:id', validadorId, validatorExist(User), validatorSchema(schemaUser), validatorUnique(User, 'nickName'), controllerUser.updateUserById);
```

### Relaciones del body sin validar al crear post o imagen

**Estado:** ⚠️

**Severidad:** 🟠

**Ubicación:** `src/schemas/postSchema.js:42-46`, `src/routes/postRoutes.js:101` y `src/routes/imageRoutes.js:71-77,105`

**Descripción:** En `POST /redSocial/post`, `userId` es opcional en Joi: sin `userId` responde `500 notNull Violation`, y con un `userId` inexistente responde `500 FOREIGN KEY constraint failed`. Con las imágenes pasa lo mismo: un `idPost` inexistente en POST o PUT de `/redSocial/image` da 500.

**Impacto:** El enunciado pide que las relaciones sean consistentes y que los errores tengan un código adecuado (400/404), no 500.

**Recomendación:** Hacer `userId` `.required()` en la creación y sumar el middleware genérico que ya tienen: `validatorExistInBody(User, 'userId')` y `validatorExistInBody(Post, 'idPost')`.

### Mensajes de Joi sin personalizar en algunos schemas

**Estado:** ⚠️

**Severidad:** 🟡

**Ubicación:** `src/schemas/tag.schema.js` y `src/schemas/comment.schema.js`

**Descripción:** Los schemas de user, post, image y follower tienen mensajes en español, pero los de tag y comment devuelven los mensajes de Joi por defecto en inglés (por ejemplo, `"created_at" is not allowed`).

**Impacto:** Las respuestas de error de la API no son consistentes.

**Recomendación:** Agregar `.messages({...})` como hicieron en `postSchema.js`.

### 🌐 API REST

### Errores no controlados devuelven HTML con stack trace

**Estado:** ⚠️

**Severidad:** 🟡

**Ubicación:** `src/main.js` (no hay middleware de errores) y `src/controllers/tagController.js`, `commentController.js` y `postTagController.js` (sin `try/catch`)

**Descripción:** Un body que no es JSON válido devuelve la página HTML de error de Express con el stack y rutas locales del equipo. Los controllers sin `try/catch` caen en el mismo manejador por defecto.

**Impacto:** El cliente recibe respuestas en formatos distintos, y se expone información interna del servidor.

**Recomendación:** Agregar al final de `main.js` un middleware de errores sencillo:
```js
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ message: status === 400 ? 'JSON inválido' : 'Error interno' });
});
```

### ⚙️ Configuración

### Motor de base y URL de Swagger poco configurables

**Estado:** ⚠️

**Severidad:** 🟠

**Ubicación:** `src/db/config/config.json:6` y `src/swagger.conf.js:14,27`

**Descripción:** Para SQLite, la ruta del archivo está en `host` en lugar de `storage`. Funciona de casualidad, porque Sequelize usa `host` como respaldo. El motor queda fijo en el JSON. En Swagger, la URL `http://localhost:3000` está escrita a mano, así que el "Try it out" falla si se cambia `PORT`. El `PORT` y los meses sí están bien tomados del entorno ✅.

**Impacto:** Para cambiar de motor o de puerto hay que tocar archivos del proyecto, y no solo la configuración del entorno.

**Recomendación:** Leer `dialect`, `storage`, `host`, etc. desde variables de entorno (por ejemplo, con un `config.js` en lugar de `config.json`) y armar la URL de Swagger con `process.env.PORT`.

### 📚 Documentación

### Falta el DER y la colección no prueba casos de error

**Estado:** ⚠️

**Severidad:** 🟠

**Ubicación:** `assets/ANTI-SOCIALNET.jpeg`, `README.md`, `README_INSTRUCCIONES.md` y `postman/`

**Descripción:**
- La imagen del README es un logo, no un **DER**, y el DER es un entregable pedido.
- `README.md` copia el enunciado. Las instrucciones para levantar el proyecto (que están muy bien 👍) quedaron en `README_INSTRUCCIONES.md`.
- Las 6 colecciones de Postman cubren casi solo casos felices, tienen requests con nombres que no corresponden y llaman a rutas que no existen (`DELETE /redSocial/post/1/image/1`).
- Swagger se genera desde JSDoc y cubre las rutas ✅, pero casi no documenta códigos de error, y en `POST /redSocial/post` no figura `userId`.

**Impacto:** El DER es la base para justificar el modelado, y la colección es la herramienta para que cualquiera verifique la API, incluidos los errores.

**Recomendación:** Agregar un DER (dbdiagram.io, draw.io o el diagrama de DBeaver) al README principal y mover ahí las instrucciones. En la colección, sumar casos 400/404/409 y corregir las URLs. En Swagger, completar las respuestas de error de cada endpoint.

---

## Pruebas realizadas 🧪

Servidor levantado con `npm install` + `.env` (`PORT=3105`) y probado con `curl`.

**Funcionaron correctamente ✅**
- `POST /redSocial/users` válido → 201. Campos extra o tipo incorrecto → 400 con mensajes.
- Ids no numéricos (`/users/abc`, `/post/abc`, `/comment/abc`, `/tag/abc`) → 400. Ids inexistentes en GET/PUT/DELETE → 404.
- `POST /redSocial/post` sin `created_at` o con fecha futura → 400.
- Comentar un post inexistente (`/post/999/comments` y `/comment` con `idPost: 999`) → 404.
- Tags: crear (201), duplicado (409), asignar a un post (201), asignar repetido (409), tag inexistente (404), consultar `/post/:id/tags` y `/tag/:id/posts`, reemplazar (PUT `/post/:id/tags/:idTag`) y quitar (204).
- Subir una imagen con `multer` (201) y verla en `GET /redSocial/post/:id`.
- Followers: crear (201), seguirse a sí mismo (400), repetido (409), listar seguidores.
- Comentarios viejos: con `COMMENT_MAX_AGE_MONTHS=0`, el comentario se crea con `isVisible:false` y no aparece en `GET /post/:id` ni en `/post/:id/comments` ✅.
- Swagger UI en `/redSocial/docs/` → 200.

**Errores encontrados ❌**

1. **nickName duplicado**
```bash
curl -X POST http://localhost:3105/redSocial/users -H "Content-Type: application/json" -d '{"nickName":"juanito"}'   # segunda vez
```
Obtenido: `500 {"error":"Validation error"}` · Esperado: `409` con un mensaje claro. (Lo mismo pasa con `PUT /redSocial/users/2 {"nickName":"juanito"}`.)

2. **Post sin descripción**
```bash
curl -X POST http://localhost:3105/redSocial/post -H "Content-Type: application/json" -d '{"created_at":"2026-01-01","userId":1}'
```
Obtenido: `201 {"antiquity":0,"id":1,"created_at":"2026-01-01T00:00:00.000Z","userId":1}` · Esperado: `400` (descripción obligatoria).

3. **Post sin userId / con usuario inexistente**
```bash
curl -X POST http://localhost:3105/redSocial/post -H "Content-Type: application/json" -d '{"created_at":"2026-01-01","descripcion":"hola"}'
curl -X POST http://localhost:3105/redSocial/post -H "Content-Type: application/json" -d '{"created_at":"2026-01-01","descripcion":"hola","userId":999}'
```
Obtenido: `500 {"error":"notNull Violation: Post.userId cannot be null"}` y `500 {"error":"SQLITE_CONSTRAINT: FOREIGN KEY constraint failed"}` · Esperado: `400` y `404`.

4. **DELETE de usuario sin body**
```bash
curl -X DELETE http://localhost:3105/redSocial/users/2
```
Obtenido: `400 {"errores":[{"error":"\"value\" is required"}]}` · Esperado: `200`. Un DELETE no debería requerir body.

5. **DELETE de usuario con publicaciones**
```bash
curl -X DELETE http://localhost:3105/redSocial/users/1 -H "Content-Type: application/json" -d '{"nickName":"juanito"}'
```
Obtenido: `500 {"error":"SQLITE_CONSTRAINT: FOREIGN KEY constraint failed"}` · Esperado: borrado en cascada, o `409` explicando que el usuario tiene publicaciones.

6. **Asociar una imagen inexistente**
```bash
curl -X POST http://localhost:3105/redSocial/post/2/image/999
```
Obtenido: `200 {"message":"Imagen agregada con éxito al post", ...}` · Esperado: `404` (la imagen no existe).

7. **Imagen con post inexistente**
```bash
curl -X POST http://localhost:3105/redSocial/image -F "image=@foto.png" -F "idPost=999"
curl -X PUT http://localhost:3105/redSocial/image/2 -H "Content-Type: application/json" -d '{"idPost":999}'
```
Obtenido: `500 {"error":"SQLITE_CONSTRAINT: FOREIGN KEY constraint failed"}` · Esperado: `404`.

8. **JSON mal formado**
```bash
curl -X POST http://localhost:3105/redSocial/post -H "Content-Type: application/json" -d 'nojson'
```
Obtenido: `400` con página HTML y stack trace (`SyntaxError: Unexpected token 'n'... at JSON.parse`) · Esperado: `400` en JSON con un mensaje claro.

9. **Datos perdidos al reiniciar:** después de reiniciar el servidor, `GET /redSocial/users` devolvió `[]` aunque antes se habían creado usuarios (`sync({ force: true })`).

---

## Conclusión 🚀

Equipo, se nota el esfuerzo y las ganas de ir más allá: implementaron los dos bonus, documentaron con Swagger y construyeron middlewares genéricos que muestran que entendieron bien para qué sirve un middleware en Express. El atributo virtual de visibilidad está entre lo mejor resuelto del curso.

Lo que más conviene trabajar ahora es la **integridad**: que las reglas del dominio (descripción obligatoria, nickName único, qué pasa al borrar) se cumplan en el modelo y en las validaciones, y que cada error tenga su código HTTP correcto. Ya tienen casi todas las herramientas escritas, como `validatorUnique` y `validatorExistInBody`: es cuestión de usarlas en todas las rutas. ¡Sigan así! 💙
