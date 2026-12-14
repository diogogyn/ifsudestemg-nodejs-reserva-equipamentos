const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
    'reservas_equipamentos', 
    'fullstack', 
    'senha_fullstack', 
    {
        host: 'localhost',
        dialect: 'mysql'
    }
);

sequelize.authenticate().then(() => {
    console.log('Conexão estabelecida com sucesso.');
}).catch((error) => {
    console.error('Erro ao tentar conectar ao banco de dados: ', error);
});

module.exports = sequelize;
