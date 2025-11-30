// src/index.js

require('dotenv').config();
const createApp = require('./app');
const container = require('./infrastructure/config/DependencyContainer');

async function startServer() {
  try {
    console.log('Iniciando servidor...');

    console.log('Inicializando dependencias...');
    await container.init();

    // 2. Crear aplicación Express con los controladores
    const app = createApp(container.controllers);

    // 3. Configurar puerto
    const PORT = process.env.PORT || 3000;

    // 4. Iniciar servidor
    const server = app.listen(PORT, () => {
      console.log('========================================');
      console.log(`Servidor ejecutándose en puerto ${PORT}`);
      console.log(`Entorno: ${process.env.NODE_ENV || 'development'}`);
      console.log(`URL: http://localhost:${PORT}`);
      console.log(`Health Check: http://localhost:${PORT}/api/health`);
      console.log('========================================');
    });

    // 5. Manejo de cierre graceful
    const gracefulShutdown = async (signal) => {
      console.log(`\nSeñal ${signal} recibida, cerrando servidor...`);
      
      server.close(async () => {
        console.log('Servidor HTTP cerrado');
        
        try {
          await container.close();
          console.log('Conexión a base de datos cerrada');
          process.exit(0);
        } catch (error) {
          console.error('Error al cerrar conexiones:', error);
          process.exit(1);
        }
      });

      // Forzar cierre después de 10 segundos
      setTimeout(() => {
        console.error('⏱️  Timeout: Forzando cierre del servidor');
        process.exit(1);
      }, 10000);
    };

    // Escuchar señales de terminación
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    // Manejo de errores no capturados
    process.on('unhandledRejection', (reason, promise) => {
      console.error('Unhandled Rejection:', reason);
      gracefulShutdown('unhandledRejection');
    });

    process.on('uncaughtException', (error) => {
      console.error('Uncaught Exception:', error);
      gracefulShutdown('uncaughtException');
    });

  } catch (error) {
    console.error('Error fatal al iniciar servidor:', error);
    process.exit(1);
  }
}

// Iniciar el servidor
startServer();