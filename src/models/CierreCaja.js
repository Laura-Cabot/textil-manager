import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const CierreCaja = sequelize.define('CierreCaja', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    total_ingresos: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    total_egresos: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    saldo_final: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    detalle: {
      type: DataTypes.JSON, // para guardar desgloses: {efectivo: ..., tarjeta: ...}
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
    tableName: 'cierres_caja',
    timestamps: true
  });

  return CierreCaja;
};
