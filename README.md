# Job Tracker API

API sencilla en Node.js y TypeScript para gestionar un CRUD de candidaturas de trabajo.  
Los datos se pueden guardar o leer desde un fichero JSON o desde MySQL, según el valor de `STORAGE_TYPE`.

## Qué hace

Permite:

- Ver todas las candidaturas
- Ver una candidatura por id
- Filtrar por estado
- Crear, editar y borrar candidaturas

## Requisitos

- Node.js 22 o superior
- npm

## Cómo se creó el proyecto

1. Crear la carpeta e iniciar npm:

```bash
npm init -y
```

2. Instalar TypeScript y las herramientas para ejecutarlo:

```bash
npm install -D typescript tsx @types/node
npx tsc --init
```

3. Instalar Express y sus tipos:

```bash
npm install express
npm install -D @types/express
```

4. Instalar Swagger para documentar y probar las APIs:

```bash
npm install swagger-ui-express
npm install -D @types/swagger-ui-express
```

5. Instalar MySQL para poder guardar en base de datos:

```bash
npm install mysql2
```

## Módulos e imports

En `package.json` el proyecto usa `"type": "module"`.  
En `tsconfig.json` está `"module": "nodenext"`, por eso los imports de ficheros propios llevan `.js`.

Esa configuración es la adecuada cuando Node ejecuta el proyecto. El `.js` no significa que el fichero sea JavaScript: el código fuente sigue en `.ts`.

Para hacer `import` sin `.js`, sin pasar a CommonJS, la alternativa sería esta configuración:

```json
{
  "compilerOptions": {
    "module": "ESNext",
    "moduleResolution": "bundler"
  }
}
```

Con eso el import quedaría así:

```ts
import { findAll } from '../services/applications.service';
```

Esa opción vale cuando se usa un bundler, o cuando el proyecto se ejecuta solo con `tsx`.  
Si se compila con `tsc` y luego se arranca con `node dist/app.js`, Node no encuentra el fichero porque le falta la extensión.

Por eso este proyecto se queda con `nodenext` y los imports con `.js`.

`bundler` es moderno en frontend. `nodenext` es lo moderno en Node.

## Variables de entorno

Hay que crear un fichero `.env` en la raíz. Ese fichero no se sube a GitHub.

```env
# json | db
STORAGE_TYPE=json

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=usuario
DB_PASSWORD=password
DB_NAME=job_tracker
```

- Si `STORAGE_TYPE=json`, la API lee y escribe `data/applications.json`.
- Si `STORAGE_TYPE=db`, la API usa MySQL.

Si la base de datos está detrás de un túnel SSH, `DB_HOST` y `DB_PORT` deben ser los del túnel local, por ejemplo `127.0.0.1` y el puerto local.

## Base de datos

El SQL para crear la base y la tabla está en `data/job_tracker.sql`.

Para probar la conexión:

```bash
npm run test
```

Ese comando ejecuta `test-db.ts`. Si la conexión funciona, aparece:

```txt
Conectado: [ { ok: 1 } ]
```

## Arrancar el servidor

```bash
npm install
npm run dev
```

El servidor queda en:

```txt
http://localhost:3000
```

## Probar las APIs con Swagger

La documentación se abre en el navegador:

```txt
http://localhost:3000/api-docs
```

Desde ahí se pueden probar:

- `GET /applications`
- `GET /applications/stats?status=applied`
- `GET /applications/{id}`
- `POST /applications`
- `PUT /applications/{id}`
- `DELETE /applications/{id}`

Ejemplo de body para crear una candidatura:

```json
{
  "company": "Amazon",
  "role": "Cyber security NS2",
  "status": "rejected"
}
```

Los estados válidos son: `applied`, `interview`, `offer`, `rejected`.
