'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SuscriptorInteres extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // No se requieren asociaciones directas en el modelo intermedio.
    }
  }
  SuscriptorInteres.init({
    suscriptores_id: DataTypes.INTEGER,
    intereses_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'SuscriptorInteres',
    tableName: 'SuscriptorInteres',
  });
  return SuscriptorInteres;
};