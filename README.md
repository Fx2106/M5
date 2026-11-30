# NOVAKEY — Misión 5

## Descripción del proyecto

NOVAKEY es una landing page de presentación de un teclado mecánico gaming ficticio. El objetivo es crear una página atractiva, responsive y con identidad visual propia utilizando React y Tailwind CSS v4.

## Uso de inteligencia artificial

La mayor parte del proyecto se ha desarrollado con ayuda de IA. Se ha utilizado para generar código, proponer el diseño, organizar las secciones y ayudar con la configuración de React y Tailwind CSS.

## Autopsia

1. Crear dos distribuciones diferentes del teclado según el dispositivo.

Decidí utilizar un teclado simplificado con distribución WASD en móvil y tablet, y mostrar el teclado completo en escritorio. Lo hice porque en pantallas pequeñas las teclas quedaban demasiado juntas y sus etiquetas eran difíciles de leer. Así priorizo la legibilidad y mantengo una representación más detallada en pantallas grandes.

2. Generar las teclas mediante arrays de objetos y map().

Decidí guardar la información de cada tecla en objetos dentro de arrays, indicando su etiqueta, tamaño y si tiene un color especial. Después utilizo map() para generar los elementos. Elegí este método porque evita repetir código JSX, facilita modificar la distribución del teclado y permite dar tamaños diferentes a teclas como Shift, Enter y Space.