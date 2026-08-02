# TP Final UTNBA - Clon de WhatsApp Web

Este proyecto es el Trabajo Práctico Final para el curso de programacion frontend. Consiste en una réplica de la interfaz moderna de **WhatsApp Web**, desarrollada integramente en React. 

La aplicación cumple con todos los requerimientos del trabajo, enfocándose en la modularidad de componentes, enrutamiento dinámico, diseño completamente responsivo y manejo avanzado de estado global.

## 🚀 Desafío Elegido

El desafío consistió en crear un **Clon de WhatsApp Web** interactivo. El diseño implementado refleja fielmente la nueva distribución de tres columnas (en computadoras de escritorio) de la aplicación oficial y el clásico estilo móvil de una columna en pantallas pequeñas.

**Características principales:**
- **Diseño 100% Responsivo** (320px a 2000px).
- **Enrutamiento Dinámico**: Uso de URL params (`/chats/:id`) para navegar entre conversaciones.
- **Estado Global**: Manejo centralizado de chats, usuarios y mensajes usando React Context.
- **Estilos Accesibles**: Se implementó el modo oscuro (Dark Mode) oficial de WhatsApp, garantizando un excelente contraste de lectura.
- **Colores Dinámicos**: Algoritmo que le asigna a cada contacto sin foto un color pastel único basado en el hash de su nombre, idéntico al comportamiento real de WhatsApp.

## 📦 Librerías Usadas

Para lograr este resultado, el proyecto fue inicializado con **Vite** y se emplearon las siguientes librerías:

- **React (`react`, `react-dom`)**: Biblioteca principal para construir la interfaz de usuario basada en componentes.
- **React Router DOM (`react-router-dom`)**: Utilizada para el enrutamiento de la SPA (Single Page Application). Permitió crear el flujo entre la pantalla de Login, el Layout del Chat y las ventanas individuales de mensajes.
- **Lucide React (`lucide-react`)**: Colección de íconos vectoriales livianos, limpios y completamente personalizables mediante SVG, empleados para recrear cada ícono nativo de la interfaz.

## 🚧 Dificultades Presentadas

Durante el desarrollo del proyecto, se sortearon distintos desafíos técnicos:

1. **Responsividad de Vistas Condicionales (Layout Dual)**:
   Lograr que la aplicación muestre la lista de chats *y* el chat seleccionado simultáneamente en PC, pero que intercambie las pantallas en celular, requirió un uso preciso de flexbox junto a media queries (`@media`), sumado a la validación condicional de las rutas (`useParams`).

2. **Recreación del Estilo Fiel**:
   Hubo una gran dificultad en clonar con exactitud el aspecto moderno (padding, grosores, fondos SVG para el patrón de la sala de chat y píldoras flotantes). Esto requirió construir desde cero una extensa hoja de estilos (`index.css`) sin frameworks externos.

3. **Manejo Global del Estado Complejo**:
   Enviar un mensaje en un chat específico implicaba actualizar inmutablemente una matriz compleja de objetos, buscando el chat correcto por ID y agregando el objeto del mensaje. Se superó encapsulando toda la lógica pesada dentro del `ChatContext` usando buenas prácticas (DRY, KISS).


