import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Negocio = sequelize.define('Negocio', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    cuit: {
      type: DataTypes.STRING
    },
    direccion: {
      type: DataTypes.STRING
    },
    telefono: {
      type: DataTypes.STRING
    },
    email: {
      type: DataTypes.STRING
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    vencimiento: {
      type: DataTypes.DATE,
      allowNull: false
    }
  }, {
    tableName: 'negocios'
  });

  return Negocio;
};
