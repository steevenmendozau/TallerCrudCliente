'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Intereses', [
      { descripcion: 'Tecnología' },
      { descripcion: 'Ciberseguridad' },
      { descripcion: 'Desarrollo de Software' },
      { descripcion: 'Inteligencia Artificial' },
      { descripcion: 'Ciencia de Datos' },
      { descripcion: 'Blockchain' },
      { descripcion: 'Internet de las Cosas (IoT)' },
      { descripcion: 'Marketing Digital' },
      { descripcion: 'Videojuegos' },
      { descripcion: 'Finanzas y Criptomonedas' }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
