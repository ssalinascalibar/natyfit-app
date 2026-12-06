
# NatyFit App

Aplicación web para la gestión de entrenamientos y planificaciones deportivas, orientada a entrenadores y deportistas.

## Objetivo

Digitalizar la planificación de entrenamientos, reemplazando el uso de planillas Excel por una aplicación web sencilla, intuitiva y accesible desde dispositivos móviles y computadores.

## Alcance del MVP

La primera versión estará orientada a una única entrenadora y sus deportistas.

### Panel de entrenadora

- Gestión de deportistas.
- Gestión de ejercicios.
- Gestión de plantillas de entrenamiento.
- Creación y asignación de planificaciones.
- Gestión de membresías.

### Panel de deportista

- Consulta de la planificación activa.
- Visualización de entrenamientos.
- Consulta de ejercicios, series y repeticiones.
- Visualización de instrucciones de cada ejercicio.

## Tecnologías

- React
- Vite
- TypeScript
- React Bootstrap (pendiente de instalación)
- CSS
- JSON
- Context API (previsto)

## Arquitectura

El proyecto utiliza Screaming Architecture y aplica principios de arquitectura hexagonal de manera pragmática.

Se prioriza la simplicidad, legibilidad, separación de responsabilidades y mantenibilidad del código.

## Instalación

Clonar el repositorio:

    git clone git@github.com:ssalinascalibar/natyfit-app.git

Ingresar al directorio:

    cd natyfit-app

Instalar las dependencias:

    npm install

Iniciar el servidor de desarrollo:

    npm run dev

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| npm run dev | Iniciar servidor de desarrollo |
| npm run build | Generar compilación de producción |
| npm run preview | Previsualizar compilación |
| npm run lint | Verificar calidad del código |

## Estado del proyecto

MVP en desarrollo.

Actualmente se está construyendo la base de la aplicación, utilizando datos ficticios y sin conexión a un backend.

## Convenciones de desarrollo

Las reglas de arquitectura, programación y colaboración con agentes de inteligencia artificial se encuentran documentadas en [AGENTS.md](./AGENTS.md).

## Desarrollador

Sebastián Salinas
