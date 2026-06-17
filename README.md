# Custom CSS Injector

Extensión de Chrome que permite aplicar reglas CSS personalizadas a cualquier página web de forma temporal.

## Instalación

1. Clona o descarga este repositorio
2. Crea una carpeta `icons` y agrega iconos PNG (16x16, 48x48, 128x128 px)
3. Abre `chrome://extensions/` en Chrome
4. Activa "Modo desarrollador"
5. Clic en "Cargar extensión sin empaquetar"
6. Selecciona la carpeta del proyecto

## Uso

1. Haz clic en el icono de la extensión en la barra de herramientas
2. Escribe tu CSS en el editor
3. Clic en "Aplicar"

El CSS se inyectará en la página activa y se borrará al recargar o cerrar la página.

## Estructura

```
chrome-custom-css/
├── manifest.json    # Configuración de la extensión
├── popup.html       # Interfaz del editor
├── popup.js         # Lógica de inyección
└── content.js       # Script auxiliar (opcional)
```