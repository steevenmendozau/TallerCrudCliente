'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Suscriptores', [
      {
        nombre: 'Ana Torres',
        email: 'steevenmendoza@gmail.com',
        fecha_registro: new Date('2025-07-01T10:00:00Z'),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'Carlos Pérez',
        email: 'raphita@gmail.com',
        fecha_registro: new Date('2025-07-02T11:00:00Z'),
        createdAt: new Date(),
        updatedAt: new Date()
      }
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
