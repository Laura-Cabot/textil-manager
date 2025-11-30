// src/models/MovimientoCuenta.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const MovimientoCuenta = sequelize.define("MovimientoCuenta", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    tipo: {
      type: DataTypes.ENUM("debe", "paga"),
      allowNull: false
    },
    monto: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.STRING,
      allowNull: true
    },
    cliente_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    negocioId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName: "movimientos_cuenta",
    timestamps: true
  });

  return MovimientoCuenta;
};
