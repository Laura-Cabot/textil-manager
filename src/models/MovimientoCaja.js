import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const MovimientoCaja = sequelize.define('MovimientoCaja', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    tipo: { 
      // ingreso = venta, cobro, etc.
      // egreso = pago, gasto, etc.
      type: DataTypes.ENUM('ingreso', 'egreso'),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.STRING,
      allowNull: false
    },
    monto: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    metodoPago: {
      type: DataTypes.ENUM(
        'efectivo',
        'transferencia',
        'tarjeta_credito',
        'tarjeta_debito',
        'qr'
      ),
      allowNull: false
    },
    categoria: { 
      // opcional: venta, gasto fijo, pago proveedor, etc.
      type: DataTypes.STRING,
      allowNull: true
    },
    negocioId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'movimientos_caja',
    timestamps: true
  });

  return MovimientoCaja;
};
