import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

// Configuración de la conexión a la base de datos
const sequelize = new Sequelize(
  'postgres',   // nombre de la base de datos
  'postgres',   // usuario
  'postgres',   // 🔥 tu password correcto
  {
    host: 'localhost', // host de la base de datos
    dialect: 'postgres',  // tipo de base de datos
    logging: false // desactiva los logs de Sequelize
  }
);

// Función para probar la conexión
export const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión exitosa a la base de datos PostgreSQL');
  } catch (error) {
    console.error('Error al conectar:', error.message);
    process.exit(1);
  }
};

// Función para sincronizar la base de datos
export const syncDatabase = async () => {
  try {
    await sequelize.sync();
    console.log('Base de datos sincronizada');
  } catch (error) {
    console.error('Error al sincronizar:', error.message);
  }
};

export default sequelize;
