'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Suscriptor extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Suscriptor.belongsToMany(models.Interes, {
        through: models.SuscriptorInteres,
        foreignKey: 'suscriptores_id',
        otherKey: 'intereses_id',
        as: 'Intereses'
      });
    }
  }
  Suscriptor.init({
    nombre: DataTypes.STRING,
    email: DataTypes.STRING,
    fecha_registro: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Suscriptor',
    tableName: 'Suscriptores',
  });
  return Suscriptor;
};