const {DataTypes, Model} = require('sequelize');
const sequelize = require('./server.js');


// ------------------------------------------------------------------------------------------
//Modelos de Dados Relacionais
class Participante extends Model { }

Participante.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, unique: true, allowNull: false },
        telefone: { type: DataTypes.STRING, allowNull: true },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'data_criacao',
        updatedAt: 'data_atualizacao',
    },
);


// ------------------------------------------------------------------------------------------
class Espaco extends Model { }

Espaco.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        localizacao: { type: DataTypes.STRING, allowNull: false },
        capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'data_criacao',
        updatedAt: 'data_atualizacao',
    },
);

class Reserva extends Model { }

Reserva.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        data_uso: { type: DataTypes.DATE, allowNull: false },
        periodo: { type: DataTypes.STRING, allowNull: false },
        quantidade: { type: DataTypes.INTEGER, allowNull: false },
        status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'PENDENTE' },
        equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'data_criacao',
        updatedAt: 'data_atualizacao',
    },
);
// ------------------------------------------------------------------------------------------

Participante.hasMany(Reserva, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'participante_id',
        allowNull: false,
    }
});
Reserva.belongsTo(Participante, {
    foreignKey: 'participante_id',
});

Espaco.hasMany(Reserva, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'espaco_id',
        allowNull: false,
    }
});
Reserva.belongsTo(Espaco, {
    foreignKey: 'espaco_id',
});

sequelize.sync({ alter: true }).then(() => {
    console.log('Dados sincornizados no banco de dados.');
}).catch((error) => {
    console.error('Erro ao sincronizar dados com o banco de dados: ', error);
});

module.exports = { Participante, Espaco, Reserva };
