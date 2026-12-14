const mongoose = require('./serverNaoRelacional.js');

const EquipamentoSchema = new mongoose.Schema({
  // mongoose cria o _id automaticamente (hexadecimal com 24 caracteres)
  nome: { type: String, required: true },
  categoria: { type: String, required: true },
  quantidade_disponivel: { type: Number, required: true, min: 0 },
  detalhes: { type: mongoose.Schema.Types.Mixed }
}, {
  collection: 'equipamento', // define o nome da coleção
  timestamps: {
    createdAt: 'criada_em', // nome do atributo 'createdAt'
    updatedAt: 'atualizada_em' // nome do atributo 'updatedAt'
  },
})

EquipamentoSchema.index({ nome: 'text' })

const Equipamento = mongoose.model('Equipamento', EquipamentoSchema)

module.exports = Equipamento; //exportar o modelo
