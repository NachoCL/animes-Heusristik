# animes-Heusristik

🚀 [Ver Demo Desplegada](https://animes-heusristik.vercel.app/)

Aplicación web desarrollada con **Nuxt 4, Vue 3 y TypeScript** que consume la API pública de Jikan para explorar un catálogo de animes y sus detalles. Este proyecto demuestra la implementación de **Server-Side Rendering (SSR)**, gestión de estado asíncrona y estrategias de paginación eficiente.

## Requisitos Previos

Se recomienda Node.js v24.x (probado en v24.5.0).

## Instalación

Antes de iniciar el servidor, asegúrate de instalar las dependencias necesarias:

```bash
npm install
```

## Desarrollo

Para levantar el servidor en entorno local:
```bash
npm run dev
```

## Tests

Para ejecutar la batería de pruebas (Vitest):
```bash
npx vitest
```

## 🏗️ Decisiones Arquitectónicas

Para el desarrollo de esta solución se han tomado decisiones de diseño orientadas a la escalabilidad, mantenibilidad y experiencia de usuario (UX), priorizando un enfoque pragmático dado el marco temporal de la prueba.

### 1. Gestión de Lógica y Estado (Composables)
Se ha evitado acoplar la lógica de negocio directamente en los componentes Vue. En su lugar, se ha implementado el patrón **Composable** actuando como una capa de control/servicio.
* **Beneficio:** Permite reutilizar la lógica y facilita los tests unitarios.
* **Escalabilidad:** En un escenario de producción más complejo, este patrón serviría de puente hacia una arquitectura hexagonal o limpia, donde el composable orquestaría llamadas a Casos de Uso y persistiría datos en un gestor de estado global (Pinia), manteniendo los componentes puramente presentacionales.

### 2. Estrategia de Testing
Se ha implementado una batería de tests representativa utilizando **Vitest**.
* **Enfoque:** Se ha priorizado la cobertura de los flujos más críticos y complejos, específicamente la hidratación de datos en el servidor (`useAsyncData`) y la lógica de paginación asociada.
* **Alcance:** El objetivo es demostrar la competencia técnica en la validación de asincronía y SSR en Nuxt, omitiendo la repetición de tests idénticos para otros endpoints para optimizar el tiempo de entrega.

### 3. UX/UI: Navegación Horizontal vs Vertical
Para la interfaz gráfica se ha utilizado **NuxtUI**, acelerando el desarrollo de componentes visuales consistentes.
* **Decisión de Diseño:** Aunque se evaluó implementar un *Infinite Scroll* vertical (grid + Intersection Observer), finalmente se optó por una navegación horizontal mediante **Swiper**.
* **Justificación:** Esta decisión busca mimetizar la experiencia de usuario (UX) de las grandes plataformas OTT del mercado, donde el descubrimiento de contenido mediante "carruseles" es el estándar de la industria, ofreciendo una interfaz familiar y moderna.

### 4. Versión del Framework (Nuxt 4)
El proyecto ha sido inicializado utilizando **Nuxt 4** (vía CLI estándar).
* Aunque el requisito original mencionaba Nuxt 3, se optó por mantener la versión más reciente sugerida por el ecosistema dado que las diferencias arquitectónicas son mínimas y garantiza una mayor longevidad del código (Future-proof). La aplicación mantiene compatibilidad total con los patrones de Nuxt 3.