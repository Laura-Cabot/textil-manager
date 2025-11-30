import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Cliente = sequelize.define('Cliente', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Consumidor Final', // <- si no se pasa un nombre, usa este
    },
    apellido: {
      type: DataTypes.STRING,
      allowNull: true, // <- opcional, por si querés registrar más detalle
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isEmail: {
          msg: 'El formato del email no es válido',
        },
      },
    },
    telefono: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  });

  return Cliente;
};
