import { DataTypes } from 'sequelize';
import bcrypt from 'bcrypt';

export default (sequelize) => {
  const Usuario = sequelize.define('Usuario', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    rol: {
      type: DataTypes.ENUM('admin', 'vendedor', 'superadmin'),
      defaultValue: 'vendedor'
    },
    // 🔹 campo correcto para la relación con Negocio
    negocioId: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    tableName: 'usuarios'
  });

  // 🧂 Hook para encriptar la contraseña antes de crear / actualizar
  Usuario.beforeCreate(async (usuario) => {
    const salt = await bcrypt.genSalt(10);
    usuario.password = await bcrypt.hash(usuario.password, salt);
  });

  Usuario.beforeUpdate(async (usuario) => {
    if (usuario.changed('password')) {
      const salt = await bcrypt.genSalt(10);
      usuario.password = await bcrypt.hash(usuario.password, salt);
    }
  });

  // 🔐 Método para comparar contraseñas
  Usuario.prototype.validarPassword = async function (passwordPlano) {
    return await bcrypt.compare(passwordPlano, this.password);
  };

  return Usuario;
};
