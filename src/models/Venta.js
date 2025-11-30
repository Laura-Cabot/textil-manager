import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Venta = sequelize.define('Venta', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    numeroVenta: { // 🔢 correlativo manual (no autoIncrement)
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 1
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    subtotal: { // 💵 Antes del IVA
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    iva: { // 🧾 IVA discriminado
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0
    },
    total: { // 💰 Total final
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    tipoPago: { // 💳 Medio de pago
      type: DataTypes.ENUM('efectivo', 'transferencia', 'tarjeta_credito', 'tarjeta_debito', 'qr'),
      allowNull: false
    },
    cliente_id: { // 👤 Puede ser nulo si es venta de mostrador
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'clientes',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    },
    negocioId: { // 🏢 Negocio al que pertenece
      type: DataTypes.INTEGER,
      allowNull: false
    },
    usuarioId: { // 👩‍💼 Usuario que registró la venta
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'ventas',
    timestamps: true
  });

  return Venta;
};

