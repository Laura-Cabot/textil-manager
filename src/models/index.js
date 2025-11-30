import { Sequelize } from 'sequelize';
import NegocioModel from './Negocio.js';
import ClienteModel from './Cliente.js';
import ProductModel from './Product.js';
import VentaModel from './Venta.js';
import DetalleVentaModel from './DetalleVenta.js';
import UsuarioModel from './Usuario.js';
import MovimientoCajaModel from './MovimientoCaja.js';
import ProveedorModel from './Proveedor.js';   // 👈 asegurate que el archivo se llame igual
import GastoModel from './Gasto.js';           // 👈 igual acá
import CompraModel from './Compra.js'; 
import CierreCajaModel from './CierreCaja.js';
import CuentaCorrienteModel from "./CuentaCorriente.js";
import MovimientoCuentaModel from "./MovimientoCuenta.js";

export const sequelize = new Sequelize('textilmanager', 'root', 'felipe', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

// 🧱 Inicializar modelos
export const Negocio = NegocioModel(sequelize);
export const Cliente = ClienteModel(sequelize);
export const Product = ProductModel(sequelize);
export const Venta = VentaModel(sequelize);
export const DetalleVenta = DetalleVentaModel(sequelize);
export const Usuario = UsuarioModel(sequelize);
export const MovimientoCaja = MovimientoCajaModel(sequelize);
export const Proveedor = ProveedorModel(sequelize);  // 👈 este usa el import de arriba
export const Gasto = GastoModel(sequelize);          // 👈 igual
export const Compra = CompraModel(sequelize);
export const CierreCaja = CierreCajaModel(sequelize);
export const CuentaCorriente = CuentaCorrienteModel(sequelize);
export const MovimientoCuenta = MovimientoCuentaModel(sequelize);
// 🔗 Relaciones
Cliente.hasMany(Venta, { foreignKey: 'cliente_id', as: 'ventas' });
Venta.belongsTo(Cliente, { foreignKey: 'cliente_id', as: 'cliente' });

Venta.hasMany(DetalleVenta, { foreignKey: 'venta_id', as: 'detalles' });
DetalleVenta.belongsTo(Venta, { foreignKey: 'venta_id', as: 'venta' });

Product.hasMany(DetalleVenta, { foreignKey: 'producto_id', as: 'detalles' });
DetalleVenta.belongsTo(Product, { foreignKey: 'producto_id', as: 'producto' });

Negocio.hasMany(Usuario, { foreignKey: 'negocioId', as: 'usuarios' });
Usuario.belongsTo(Negocio, { foreignKey: 'negocioId', as: 'negocio' });

// 👇 relaciones nuevas
Proveedor.hasMany(Gasto, { foreignKey: 'proveedorId', as: 'gastos' });
Gasto.belongsTo(Proveedor, { foreignKey: 'proveedorId', as: 'proveedor' });

// 🚀 Inicialización de la base de datos
export const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a MySQL exitosa');
    await sequelize.sync();
    console.log('🗃️ Tablas sincronizadas correctamente');
  } catch (error) {
    console.error('❌ Error al conectar o sincronizar la base de datos:', error);
  }
};
