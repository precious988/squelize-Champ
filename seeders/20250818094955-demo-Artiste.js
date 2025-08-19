const crypto = require('crypto');

module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Artistes', [
      {
        id: crypto.randomUUID(),
        Name: 'Chisom',
        Gender: 'Female',
        Genre: 'AfroBeat',
        Country: 'Nigeria',
        is_married: false,
        Record_label: "DBA Music",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: crypto.randomUUID(),
        Name: 'Victory',
        Gender: 'Female',
        Genre: 'Pop',
        Country: 'Nigeria',
        is_married: true,
        Record_label: "DBA Music",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Artistes', null, {});
  },
};