import express from 'express';
import cors from 'cors';
import { initDB } from './models/index.js';
import negociosRoutes from './routes/negocios.js';
import ventasRoutes from './routes/ventas.js';
import clientesRoutes from './routes/clientesRoutes.js';
import productsRoutes from './routes/productsRoutes.js'; // ✅ este es el correcto
import usuarioRoutes from './routes/usuarios.js';
import loginRoutes from './routes/login.js';
import movimientosRoutes from './routes/movimientos.js';
import gastosRoutes from './routes/gastos.js';
import proveedorRoutes from './routes/proveedores.js';
import balanceRoutes from './routes/balance.js';
import compraRoutes from './routes/compras.js';
import cierreRoutes from './routes/cierres.js';
import impresionRoutes from './routes/impresion.js';
import CuentaCorriente from './models/CuentaCorriente.js';

const app = express();
app.use(cors());
app.use(express.json());

// ✅ usá SOLO este para productos
app.use('/api/products', productsRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/negocios', negociosRoutes);
app.use('/api/login', loginRoutes);
app.use('/api/movimientos', movimientosRoutes);
app.use('/api/gastos', gastosRoutes);
app.use('/api/proveedores', proveedorRoutes);
app.use('/api/balance', balanceRoutes);
app.use('/api/compras', compraRoutes);
app.use('/api/cierres', cierreRoutes);
app.use('/api/impresion', impresionRoutes);
app.use('/api/cuenta-corriente', CuentaCorrienteRoutes);
await initDB();

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
