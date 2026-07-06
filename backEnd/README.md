API REST para el procesamiento seguro de usuarios y asignación de números consecutivos.

##Detalles del Proyecto
Descripción: Backend encargado de recibir la información del usuario de manera segura, aplicar lógica de negocio para generar un consecutivo incremental y persistir los datos.
Tecnología Principal: Node.js con Express.
Base de Datos: MongoDB Atlas (Clúster en la nube).
Versión del Entorno: Node.js v20.x o superior.

##Arquitectura y Diseño
Arquitectura Orientada a Capas (MVC Modificado): Separación estricta de responsabilidades para garantizar modularidad y mantenibilidad.
Seguridad (Cifrado Simétrico AES): Implementación de descifrado en el controlador mediante crypto-js. Los datos sensibles viajan encriptados desde el cliente y se procesan de forma segura en el servidor mediante una clave privada (SECRET_KEY).
Políticas de Acceso:Configuración de seguridad en MongoDB Atlas restringiendo el acceso mediante políticas de IP autorizadas.

##Testing y Cobertura
Herramientas:Jest y Supertest.
Alcance: Pruebas unitarias del modelo de datos y pruebas de integración en controladores para validar códigos de estado HTTP.
Cobertura:89.36% en Líneas generales y 100% en Funciones.

##Correr Localmente

- Instala las dependencias:
   ```bash
   npm install

-Crea un archivo .env en la raíz del proyecto con las siguientes variables:

    PORT=5000
    MONGO_URI=cadena_de_conexion_de_mongo_atlas
    SECRET_KEY=clave_secreta_de_encriptacion

-Ejecuta el servidor en modo de desarrollo:
    Bash
        npm run dev

-Para pruebas y ver el reporte de cobertura:
    Bash
        npm run coverage