// src/models/CuentaCorriente.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const CuentaCorriente = sequelize.define("CuentaCorriente", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    saldo: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false,
      defaultValue: 0
    },
    cliente_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    negocioId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName: "cuentas_corrientes",
    timestamps: true
  });

  return CuentaCorriente;
};
