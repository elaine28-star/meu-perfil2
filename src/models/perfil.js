const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");


  const Perfil = sequelize.define("Perfil", {

    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    idade: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    imagem: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
   
  }, {
    tableName: 'Perfil', // Explicitly set the table name
    timestamps: true,    // Enable timestamps (createdAt, updatedAt)
  });

  module.exports = Perfil;