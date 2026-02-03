# Sistema de Alertas Académicas – Microfrontends

Este proyecto implementa un **Sistema de Alertas Académicas** utilizando una **arquitectura de microfrontends**, donde cada módulo de la interfaz funciona de forma independiente, con estilos encapsulados y comunicación desacoplada.

La solución está construida con **React**, **Rspack** y **Module Federation Enhanced**, cumpliendo los principios de bajo acoplamiento y alta cohesión.

---

## Objetivo del proyecto

Demostrar la capacidad de:

- Implementar una arquitectura de **microfrontends**
- Encapsular estilos usando **styled-components**
- Comunicar microfrontends sin acoplamiento directo
- Separar responsabilidades entre Host y Microfrontends
- Orquestar aplicaciones independientes desde un contenedor (Host)

---

## Arquitectura del sistema

El sistema está compuesto por **tres aplicaciones independientes**:

Microfrontend-examen/
- ├── host/
- ├── alert-sender/
- └── alert-dashboard/

### Host (Shell)
- Aplicación contenedora
- No contiene lógica de negocio
- Se encarga únicamente de:
  - Cargar los microfrontends
  - Definir el layout general
- Consume los módulos remotos mediante Module Federation

### Microfrontend A – Alert Sender
- Función: **emitir alertas académicas**
- Contiene botones:
  - Examen
  - Tarea
  - Clase cancelada
- Emite eventos globales al sistema
- Estilos encapsulados con `styled-components`

### Microfrontend B – Alert Dashboard
- Función: **mostrar la alerta activa**
- Escucha los eventos emitidos por Alert Sender
- Cambia su estilo según el tipo de alerta:
  - Examen → azul
  - Tarea → verde
  - Cancelación → rojo
- Estilos encapsulados con `styled-components`

---

## Comunicación entre microfrontends

La comunicación se realiza de forma **desacoplada**, utilizando eventos globales del navegador:

- `alert-sender` emite un `CustomEvent`
- `alert-dashboard` escucha el evento con `addEventListener`
- No existen imports directos entre microfrontends
- No se utilizan props, Redux ni context compartido

Esto garantiza **bajo acoplamiento** y **alta independencia** entre módulos.

---

## Estilos

- Todos los estilos están hechos con **styled-components**
- No se utiliza CSS global
- Cada microfrontend encapsula completamente sus estilos
- Los estilos de un microfrontend no afectan a los otros

---

## Tecnologías utilizadas

- **React 19**
- **TypeScript**
- **Rspack**
- **Module Federation Enhanced**
- **styled-components**
- **pnpm**
- **cross-env**

---

## Scripts disponibles (por aplicación)

Cada aplicación (`host`, `alert-sender`, `alert-dashboard`) utiliza los siguientes scripts:

```bash
pnpm start        # Ejecuta la aplicación en modo desarrollo
pnpm build        # Build de producción
pnpm build:dev    # Build de desarrollo
pnpm build:start  # Sirve el build generado
```
