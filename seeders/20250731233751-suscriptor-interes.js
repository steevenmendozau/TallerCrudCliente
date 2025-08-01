'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('SuscriptorInteres', [
      { suscriptores_id: 1, intereses_id: 1, createdAt: new Date(), updatedAt: new Date() },
      { suscriptores_id: 1, intereses_id: 4, createdAt: new Date(), updatedAt: new Date() },
      { suscriptores_id: 2, intereses_id: 2, createdAt: new Date(), updatedAt: new Date() },
      { suscriptores_id: 2, intereses_id: 6, createdAt: new Date(), updatedAt: new Date() }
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
