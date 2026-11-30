# NOVAKEY — Misión 5

## Descripción del proyecto

NOVAKEY es una landing page de presentación de un teclado mecánico gaming ficticio. El objetivo es crear una página atractiva, responsive y con identidad visual propia utilizando React y Tailwind CSS v4.

## Uso de inteligencia artificial

La mayor parte del proyecto se ha desarrollado con ayuda de inteligencia artificial, principalmente ChatGPT. Se ha utilizado para generar código, proponer el diseño, organizar las secciones y ayudar con la configuración de React y Tailwind CSS.

## Autopsia

Para implementar el modo oscuro utilizo useState de React y aplico la clase dark a un contenedor principal de la página. He elegido esta opción para mantener el estado del tema dentro de React y actualizar la interfaz cuando cambia. La alternativa descartada sería modificar directamente la clase del elemento <html> mediante document.documentElement.classList.toggle().

Para representar el teclado utilizo un array de teclas y el método .map() para generar los elementos mediante Grid. He elegido esta solución en lugar de escribir cada tecla individualmente en JSX, porque permite modificar su contenido y distribución desde el array sin duplicar código.