const { Participante, Espaco, Reserva } = require('../model/modelo.js');
const Equipamento = require('../model/modeloNaoRelacional.js');
const { Op } = require('sequelize');

exports.cria_get = async function(req, res){
    var id = req.params.id

    var equipamento = await Equipamento.findById(id, 'nome categoria quantidade_disponivel')

    const espacos = await Espaco.findAll()

    contexto = {
        titulo_pagina: "Realização de Reserva",
        equipamento: equipamento,
        espacos: espacos,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('criaReserva', contexto);
}

exports.cria_post = async function(req, res){
    var id = req.params.id

    var equipamento = await Equipamento.findById(id, 'nome')

    const participante = await Participante.findOne({
        where: { email: 'ana@email.com.br' },
    })

    const nova_reserva = {
        data_uso: req.body.data_uso,
        periodo: req.body.periodo,
        quantidade: Number(req.body.quantidade),
        equipamento_mongodb_id: equipamento._id.toString(),
        participante_id: participante.id,
        espaco_id: Number(req.body.espaco_id),
    }
    const reserva = await Reserva.create(nova_reserva)

    const espaco = await reserva.getEspaco()

    contexto = {
        titulo_pagina: "Reserva Realizada",
        participante: participante.nome,
        equipamento: equipamento.nome,
        espaco: espaco.nome,
        data_uso: reserva.data_uso.toLocaleDateString('pt-BR', { timeZone: 'UTC' }),
        periodo: reserva.periodo,
        quantidade: reserva.quantidade,
        status: reserva.status,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('consultaReserva', contexto)
}

exports.gerenciamento = async function (req, res) {
    const lista_reservas = await Reserva.findAll({
        where: {
            status: { [Op.in]: ['PENDENTE', 'CONFIRMADA', 'CANCELADA'] }
        },
        order: [['criada_em', 'DESC']],
    })

    const reservas = []
    for (const reserva of lista_reservas) {
        const participante = await reserva.getParticipante()
        const espaco = await reserva.getEspaco()
        const equipamento = await Equipamento.findById(reserva.equipamento_mongodb_id)
        reservas.push({
            id: reserva.id,
            data_criacao: reserva.criada_em.toLocaleDateString('pt-BR'),
            participante: participante.nome,
            espaco: espaco.nome,
            equipamento: equipamento.nome,
            data_uso: reserva.data_uso.toLocaleDateString('pt-BR', { timeZone: 'UTC' }),
            periodo: reserva.periodo,
            quantidade: reserva.quantidade,
            status: reserva.status,
            data_atualizacao: reserva.atualizada_em.toLocaleDateString('pt-BR'),
        })
    }

    const reservas_por_espaco = []
    const espacos = await Espaco.findAll()
    for (const espaco of espacos) {
        const num_reservas = await espaco.countReservas()
        reservas_por_espaco.push({
            espaco: espaco.nome,
            num_reservas: num_reservas,
        })
    }

    const contexto = {
        titulo_pagina: "Gerenciamento de Reservas",
        reservas: reservas,
        reservas_por_espaco: reservas_por_espaco,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('gerenciamentoReservas', contexto)
}

exports.pendente = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id

    await Reserva.update(
        { status: 'PENDENTE' },
        { where: { id: id } },
    )

    res.redirect('/reserva/gerenciamento')
}

exports.confirmada = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id

    await Reserva.update(
        { status: 'CONFIRMADA' },
        { where: { id: id } },
    )

    res.redirect('/reserva/gerenciamento')
}

exports.cancelada = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id

    await Reserva.update(
        { status: 'CANCELADA' },
        { where: { id: id } },
    )

    res.redirect('/reserva/gerenciamento')
}
