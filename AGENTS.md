
# NatyFit App — Development Guidelines

## 1. Contexto del proyecto

NatyFit App es una aplicación web para gestionar entrenamientos y
planificaciones deportivas.

El MVP está orientado a una única entrenadora, Naty, y sus deportistas.

La entrenadora administra deportistas, ejercicios, plantillas,
planificaciones y membresías. Los deportistas consultan sus entrenamientos.

## 2. Tecnologías

- React
- Vite
- TypeScript en modo strict
- React Bootstrap
- CSS puro
- JSON para datos iniciales
- useState y Context API para gestionar el estado

No instalar dependencias sin autorización del desarrollador.

## 3. Arquitectura

Utilizar Screaming Architecture y aplicar los principios de arquitectura
hexagonal de manera pragmática, sin sobreingeniería.

Principios de desarrollo:

- KISS: mantener las soluciones simples.
- YAGNI: no implementar funcionalidades antes de necesitarlas.
- SRP: separar responsabilidades.
- DRY: evitar duplicaciones innecesarias.

Priorizar siempre la simplicidad, legibilidad y mantenibilidad.

La estructura general aprobada es:

    src/
    ├── assets/
    │   └── styles/
    │       └── global.css
    ├── context/
    ├── data/
    ├── features/
    ├── layouts/
    ├── services/
    ├── shared/
    ├── App.tsx
    └── main.tsx

Crear carpetas y archivos únicamente cuando sean necesarios.

Organizar las funcionalidades por dominio de negocio dentro de features.
Ubicar los modelos compartidos en shared/models cuando corresponda.

No crear capas, adaptadores, interfaces o abstracciones innecesarias.

## 4. Convenciones de código

- Utilizar nombres en inglés.
- Utilizar arrow functions.
- Utilizar PascalCase para componentes, interfaces y tipos.
- Utilizar camelCase para variables y funciones.
- Utilizar kebab-case para nombres de carpetas.
- Utilizar nombres descriptivos.
- Mantener los componentes pequeños y legibles.
- Separar la lógica de negocio de la presentación cuando sea necesario.
- Evitar comentarios redundantes.
- Utilizar etiquetas semánticas de HTML5 según su propósito: header, nav, main, section, article, aside y footer.
- Evitar el uso innecesario de div cuando exista una etiqueta semántica apropiada.
- Mantener una jerarquía lógica de encabezados (h1 a h6).
- Priorizar la accesibilidad mediante elementos HTML nativos.
- Utilizar la propiedad `as` de React Bootstrap cuando corresponda para conservar la semántica HTML.

## 5. TypeScript

El desarrollador se encuentra aprendiendo TypeScript.

- Priorizar código explícito, sencillo y didáctico.
- Utilizar tipos e interfaces cuando aporten claridad.
- Evitar el uso de any.
- Evitar genéricos y tipos avanzados innecesarios.
- Aprovechar la inferencia de tipos cuando sea clara.
- No crear abstracciones únicamente para satisfacer un patrón.
- Explicar los conceptos nuevos de TypeScript introducidos en cada tarea.

El código debe poder ser comprendido y modificado manualmente
por el desarrollador.

## 6. Estilos e interfaz

- Utilizar un enfoque mobile-first.
- Utilizar React Bootstrap para el sistema de grillas y componentes.
- Utilizar archivos CSS independientes.
- Evitar estilos inline innecesarios.
- Nunca utilizar !important.
- Utilizar las variables CSS definidas en global.css.
- No duplicar valores de colores ya definidos.
- Mantener una identidad visual consistente.
- Priorizar unidades relativas cuando corresponda.

Los estilos globales se encuentran en:

    src/assets/styles/global.css

## 7. Datos y estado

Utilizar archivos JSON como fuente inicial de datos ficticios.

Gestionar el estado mediante useState y Context API cuando sea necesario.

Los cambios se mantienen en memoria durante esta etapa y se pierden
al recargar la aplicación.

Mantener los CRUD simples.

No implementar inicialmente:

- Backend.
- Base de datos.
- localStorage.
- Autenticación real.
- Gestores de estado externos.

## 8. Modelos de negocio

Entidades principales aprobadas:

- Trainer
- Athlete
- Exercise
- TrainingTemplate
- TrainingPlan
- Membership

Modelos internos:

- TrainingDay
- TrainingExercise

Reglas principales:

- Existe una única entrenadora en el MVP.
- Cada deportista puede tener una planificación activa.
- Se conserva el historial de planificaciones.
- Las planificaciones creadas desde plantillas son independientes.
- Los deportistas consultan sus entrenamientos.
- El acceso depende del estado de la cuenta, la membresía
  y la disponibilidad de la planificación.

Estados de planificación:

- draft
- active
- paused
- completed

Estados de membresía:

- active
- suspended
- expired

No modificar los modelos ni las reglas de negocio sin autorización.

## 9. Alcance del MVP

No anticipar funcionalidades correspondientes a etapas futuras:

- Múltiples entrenadores.
- Plataforma SaaS.
- Pagos en línea.
- Almacenamiento de videos.
- Reproducción de videos reales.
- Integraciones externas.

Utilizar un contenedor con relación de aspecto 16:9 y un icono
de referencia para representar los videos de ejercicios.

## 10. Metodología de trabajo

El desarrollo se realiza mediante tareas pequeñas e incrementales.

Para cada tarea:

1. Respetar el alcance solicitado.
2. Revisar el código existente antes de modificarlo.
3. Implementar únicamente lo autorizado.
4. Mantener las convenciones del proyecto.
5. Verificar el funcionamiento y la compilación.
6. Informar los archivos creados, modificados o eliminados.
7. Explicar brevemente los cambios realizados.
8. Explicar los conceptos nuevos de TypeScript cuando corresponda.

Restricciones:

- No anticipar tareas futuras.
- No modificar archivos ajenos a la tarea.
- No realizar refactorizaciones no solicitadas.
- No cambiar la arquitectura sin autorización.
- No instalar dependencias sin autorización.
- No realizar commits ni push automáticamente.

Si existe una decisión arquitectónica pendiente, consultar
al desarrollador antes de implementarla.

La aprobación final de cada implementación corresponde al desarrollador.
