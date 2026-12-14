const { Participante, Espaco, Reserva } = require('../model/modelo.js');
const Equipamento = require('../model/modeloNaoRelacional.js');

exports.consulta = async function (req, res) {
    var id = req.params.id

    var equipamento = await Equipamento.findById(id)

    contexto = {
        titulo_pagina: "Detalhes do Equipamento",
        equipamento: equipamento,
    }
    // renderiza o arquivo dentro da pasta view
    res.render('consultaEquipamento', contexto)
}

exports.altera_get = async function (req, res) {
    var id = req.params.id

    var equipamento = await Equipamento.findById(id)

    contexto = {
        titulo_pagina: "Alteração de Quantidade Disponível",
        id: equipamento._id,
        nome: equipamento.nome,
        quantidade_disponivel: equipamento.quantidade_disponivel,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('alteraEquipamento', contexto)
}

exports.altera_post = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id

    const equipamento_atualizado = {
        quantidade_disponivel: req.body.quantidade_disponivel,
    }

    await Equipamento.updateOne(
        { _id: id },
        equipamento_atualizado,
    )

    res.redirect('/equipamento/consulta/' + id)
}


exports.povoamento = async function (req, res) {

    const participante1 = await Participante.create({
        nome: 'Diogo Santos',
        email: 'diogo@email.com.br',
    })

    const participante2 = await Participante.create({
        nome: 'Bruno Silva',
        email: 'bruno@email.com.br',
    })

    const participante3 = await Participante.create({
        nome: 'Carla Souza',
        email: 'carla@email.com.br',
    })

    const espaco1 = await Espaco.create({
        nome: 'Auditório',
        localizacao: 'Térreo',
        capacidade_pessoas: 100,
    })

    const espaco2 = await Espaco.create({
        nome: 'Laboratório de multimídia',
        localizacao: '1º Andar',
        capacidade_pessoas: 50,
    })

    const espaco3 = await Espaco.create({
        nome: 'Sala de Reuniões',
        localizacao: '2º Andar',
        capacidade_pessoas: 10,
    })
    const equipamento1 = await Equipamento.create({
        nome: 'Computador Desktop Lenovo',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 3,
        detalhes: {
            processador: 'Intel Core i5',
            memoria: '16 GB',
            armazenamento: '512 GB SSD',
        },
    })
    const equipamento2 = await Equipamento.create({
        nome: 'Caixa de Som JBL',
        categoria: 'AUDIO',
        quantidade_disponivel: 0,
        detalhes: {
            potencia: '100 W',
            bateria: '8 horas',
        },
    })


    const equipamento3 = await Equipamento.create({
        nome: 'Câmera de Vídeo Sony',
        categoria: 'VIDEO',
        quantidade_disponivel: 4,
        detalhes: {
            resolucao: '4K',
            zoom: '20x',
        },
    })

    const equipamento4 = await Equipamento.create({
        nome: 'Mesa de Som Yamaha',
        categoria: 'AUDIO',
        quantidade_disponivel: 3,
        detalhes: {
            canais: 8,
            conexao: 'USB',
        },
    })

    const equipamento5 = await Equipamento.create({
        nome: 'Microfone sem Fio',
        categoria: 'AUDIO',
        quantidade_disponivel: 2,
        detalhes: {
            frequencia: 'UHF',
            alcance: '50 metros',
        },
    })

    const equipamento6 = await Equipamento.create({
        nome: 'Monitor HCL',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 6,
        detalhes: {
            tela: '24 polegadas',
            conexao: 'HDMI',
        },
    })

    const equipamento7 = await Equipamento.create({
        nome: 'Notebook Dell',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 5,
        detalhes: {
            processador: 'Intel Core i7',
            memoria: '8 GB',
            armazenamento: '256 GB SSD',
        },
    })

    const equipamento8 = await Equipamento.create({
        nome: 'Projetor Multimídia',
        categoria: 'VIDEO',
        quantidade_disponivel: 2,
        detalhes: {
            lumens: 3500,
            resolucao: '1920x1080',
            saidas: 'HDMI e VGA',
        },
    })

    const equipamento9 = await Equipamento.create({
        nome: 'Tablet',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 0,
        detalhes: {
            tela: '10 polegadas',
            armazenamento: '64 GB',
        },
    })

    const equipamento10 = await Equipamento.create({
        nome: 'Televisor',
        categoria: 'VIDEO',
        quantidade_disponivel: 1,
        detalhes: {
            tela: '50 polegadas',
            resolucao: '4K',
        },
    })

    const reserva1 = await Reserva.create({
        data_uso: '2026-12-10',
        periodo: 'MANHA',
        quantidade: 1,
        status: 'PENDENTE',
        equipamento_mongodb_id: equipamento5._id.toString(),
        participante_id: participante1.id,
        espaco_id: espaco1.id,
    })

    const reserva2 = await Reserva.create({
        data_uso: '2026-12-11',
        periodo: 'TARDE',
        quantidade: 1,
        status: 'CONFIRMADA',
        equipamento_mongodb_id: equipamento4._id.toString(),
        participante_id: participante2.id,
        espaco_id: espaco3.id,
    })

    const reserva3 = await Reserva.create({
        data_uso: '2026-12-12',
        periodo: 'NOITE',
        quantidade: 1,
        status: 'CANCELADA',
        equipamento_mongodb_id: equipamento8._id.toString(),
        participante_id: participante3.id,
        espaco_id: espaco2.id,
    })

    // redireciona para a página principal
    res.redirect('/');
}

exports.dashboard = async function (req, res) {
    const total_equipamentos = await Equipamento.countDocuments()

    const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 })
    const baixa_disponibilidade = await Equipamento.countDocuments({ quantidade_disponivel: { $gte: 1, $lte: 2 } })
    const disponiveis = await Equipamento.countDocuments({ quantidade_disponivel: { $gte: 3 } })

    const audio = await Equipamento.countDocuments({ categoria: 'AUDIO' })
    const video = await Equipamento.countDocuments({ categoria: 'VIDEO' })
    const informatica = await Equipamento.countDocuments({ categoria: 'INFORMATICA' })

    const contexto = {
        titulo_pagina: "Dashboard de Equipamentos",
        info: {
            num_equipamentos: total_equipamentos,
            num_indisponiveis: indisponiveis,
            num_baixa_disponibilidade: baixa_disponibilidade,
            num_disponiveis: disponiveis,
            num_audio: audio,
            num_video: video,
            num_informatica: informatica,
        }
    }

    res.render('dashboard', contexto)
}
