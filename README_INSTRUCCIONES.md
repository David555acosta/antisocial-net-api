# UnaHur Anti-Social Net

Backend (API REST) de una red social. Trabajo práctico de la UnaHur.

## Requisitos

- [Node.js](https://nodejs.org/) LTS (Express 5 exige como mínimo Node 18; se recomienda 20 o superior)
- npm (viene con Node)
- Git

No hace falta instalar ningún motor de base de datos: por defecto se usa SQLite, que guarda los datos en un archivo.

## Levantar el proyecto desde cero

**1. Clonar el repositorio e ingresar a la carpeta**

```bash
git clone <URL-DEL-REPOSITORIO>
cd <carpeta-del-proyecto>
```

**2. Instalar las dependencias**

```bash
npm install
```

**3. Crear la carpeta de la base de datos**

```bash
mkdir data
```

**4. Crear el archivo `.env`** en la raíz del proyecto con este contenido:

```env
PORT=3000
COMMENT_MAX_AGE_MONTHS=6
```

| Variable | Descripción | Valor por defecto |
|---|---|---|
| `PORT` | Puerto en el que escucha el servidor | `3000` |
| `COMMENT_MAX_AGE_MONTHS` | Antigüedad máxima, en meses, para que un comentario se muestre | `6` |

**5. Iniciar el servidor**

```bash
npm run dev
```

Si todo salió bien, la consola muestra:

```
La APP está escuchando en el puerto 3000...
```

**6. Verificar que funciona**

```bash
curl http://localhost:3000/redSocial/users
```

Debe responder `[]`.

> Ejecutá los comandos siempre desde la raíz del proyecto. Si cambiás el `.env`, reiniciá el servidor.
