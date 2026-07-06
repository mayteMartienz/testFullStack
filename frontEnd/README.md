Interfaz de usuario interactiva y adaptable para el registro de usuarios.

Descripción: Aplicación cliente que permite al usuario ingresar su nombre de manera tradicional o mediante dictado por voz, protegiendo los datos con encriptación antes de enviarlos a la API.
Tecnología:
-React.js (Inicializado con Vite).
-EstilosTailwind CSS.
Versión del Entorno:
-Node.js v20.x 
-Vite v5.x.

Decisiones de Arquitectura y Diseño
Diseño Mobile-First: Interfaz optimizada y estilizada para dispositivos móviles utilizando clases de Tailwind.
Arquitectura White Label (Configuración de Marca): Implementación de un archivo dinámico (brandConfig.json). La aplicación lee los parámetros en tiempo real para adaptar logotipos, paletas de colores y textos informativos según la marca seleccionada (Shopinbaz o Elektra).
Accesibilidad Avanzada: Integración de la API nativa del navegador (SpeechRecognition) para ofrecer una experiencia inclusiva mediante la captura y dictado por voz.

Testing y Cobertura
Herramientas:Vitest y React Testing Library.
Alcance:Validación de renderizado adaptativo por marca, simulación de eventos de usuario (tipeo, selección y clics).
Coverage:87.27% general en el FrontEnd y 80% en el componente MainForm.jsx

*Correr Localmente*

Ingresa a la carpeta del frontend.
*Instala las dependencias:*
   ```bash
   npm install

*Ejecuta la aplicación en modo local:*
```bash
    npm run dev

*Para correr las pruebas unitarias y de renderizado con el reporte de cobertura:*
```bash
    npm run coverage