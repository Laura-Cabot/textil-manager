import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Compra = sequelize.define('Compra', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    proveedorId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'proveedores', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    },
    productoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'products', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    cantidad: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    precio_unitario: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    metodoPago: {
      type: DataTypes.ENUM('efectivo', 'transferencia', 'tarjeta', 'cheque', 'otro'),
      defaultValue: 'efectivo'
    },
    comprobante: {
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
    tableName: 'compras',
    timestamps: true
  });

  return Compra;
};
