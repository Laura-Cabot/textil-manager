import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Gasto = sequelize.define('Gasto', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    descripcion: {
      type: DataTypes.STRING,
      allowNull: false
    },
    monto: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    tipo: {
      type: DataTypes.ENUM('mercaderia', 'servicio', 'alquiler', 'impuestos', 'sueldos', 'otros'),
      defaultValue: 'otros'
    },
    metodoPago: {
      type: DataTypes.ENUM('efectivo', 'transferencia', 'tarjeta', 'cheque', 'otro'),
      defaultValue: 'efectivo'
    },
    comprobante: {
      type: DataTypes.STRING,
      allowNull: true
    },
    proveedorId: {
      type: DataTypes.INTEGER,
      allowNull: true, // 🔹 puede ser nulo ahora
      references: {
        model: 'proveedores',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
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
    tableName: 'gastos',
    timestamps: true
  });

  return Gasto;
};
