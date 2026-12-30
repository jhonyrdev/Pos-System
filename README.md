# POS System

Sistema de punto de venta en desarrollo. El proyecto reúne una interfaz web para consultar y gestionar ventas, productos, clientes, inventario, usuarios, sucursales y ajustes, junto con un servidor API independiente.

> El cliente incluye pantallas de demostración y algunas listas persistidas en el navegador. El servidor NestJS todavía es una base inicial: por ahora expone una ruta `GET /` y no hay una base de datos ni una API de negocio integrada.

## Arquitectura de software

El repositorio está organizado en dos aplicaciones independientes:

- **`client/` — presentación:** aplicación Next.js con App Router. Las páginas se organizan por funcionalidad en `app/`; `components/` contiene los elementos reutilizables de interfaz y `types/` agrupa los modelos TypeScript del dominio. El hook `hooks/useLocalStorageList.ts` permite persistir listas en el almacenamiento local del navegador.
- **`server/` — API:** aplicación NestJS estructurada con módulos, controladores y servicios. Actualmente contiene el módulo raíz y el endpoint de bienvenida; las funcionalidades de negocio y la persistencia todavía no están implementadas.

El cliente y el servidor tienen sus propios `package.json` y archivos de bloqueo de pnpm. Se instalan y ejecutan de forma independiente.

## Stack tecnológico

| Área | Tecnologías |
| --- | --- |
| Cliente | Next.js 16, React 19, TypeScript |
| Estilos e interfaz | Tailwind CSS 4, componentes propios, Lucide React |
| Tema | `next-themes` |
| Servidor | NestJS 11, Node.js, TypeScript |
| Gestor de paquetes | pnpm |

## Requisitos previos

- Node.js compatible con las versiones de Next.js y NestJS indicadas en los `package.json`.
- pnpm.

Si pnpm no está disponible, se puede habilitar con Corepack (`corepack enable`) o instalar con `npm install --global pnpm`.

## Cómo iniciar

Instala las dependencias de cada aplicación una vez:

```bash
cd client
pnpm install

cd ../server
pnpm install
```

Abre una terminal para cada aplicación.

**Cliente** — desde `client/`:

```bash
pnpm dev
```

Disponible por defecto en [http://localhost:3000](http://localhost:3000).

**Servidor** — desde `server/`:

```bash
pnpm start:dev
```

El servidor también usa el puerto `3000` por defecto. Para ejecutarlo junto con el cliente, asígnale otro puerto, por ejemplo `3001`:

```bash
# PowerShell
$env:PORT=3001; pnpm start:dev

# bash
PORT=3001 pnpm start:dev
```

Con esa configuración, el endpoint inicial del servidor estará en [http://localhost:3001](http://localhost:3001). En su estado actual, el cliente no está conectado a este endpoint.

## Comandos útiles

Ejecutar desde la carpeta correspondiente (`client/` o `server/`):

| Aplicación | Comando | Acción |
| --- | --- | --- |
| Cliente | `pnpm build` | Genera la compilación de producción |
| Cliente | `pnpm start` | Sirve la compilación de producción |
| Cliente | `pnpm lint` | Ejecuta ESLint |
| Servidor | `pnpm build` | Compila la aplicación |
| Servidor | `pnpm start:dev` | Inicia en modo desarrollo con recarga |
| Servidor | `pnpm start:prod` | Inicia la compilación de producción |
| Servidor | `pnpm test` | Ejecuta las pruebas unitarias |
| Servidor | `pnpm test:e2e` | Ejecuta las pruebas end-to-end |

## Créditos

Desarrollado por [@jhonyrdev](https://github.com/jhonyrdev).

© 2026
