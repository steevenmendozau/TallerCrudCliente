'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Interes extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Interes.belongsToMany(models.Suscriptor, {
        through: models.SuscriptorInteres,
        foreignKey: 'intereses_id',
        otherKey: 'suscriptores_id',
        as: 'suscriptores'
      });
    }
  }
  Interes.init({
    descripcion: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Interes',
    tableName: 'Intereses',
  });
  return Interes;
};