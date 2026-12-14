const Equipamento = require('../model/modeloNaoRelacional.js');


exports.tela_principal_post = async function(req, res) {
    var pesquisa = req.body.pesquisa
    if (pesquisa == '') {
        res.redirect('/')
        return
    }

    const equipamentos = await Equipamento.find(
        { $text: { $search: pesquisa } },
        'nome categoria quantidade_disponivel'
    ).sort({ nome: 1 }).limit(6)

    const contexto = {
        titulo_pagina: 'Resultados para "' + pesquisa + '"',
        equipamentos: equipamentos,
        pesquisa: pesquisa,
    }
    res.render('index', contexto);
}
exports.tela_principal_get = async function(req, res){
    const equipamentos = await Equipamento.find(
        {},
        'nome categoria quantidade_disponivel'
    ).sort({ nome: 1 }).limit(6)

    const contexto = {
        titulo_pagina: "Centro de Atividades",
        equipamentos: equipamentos,
    }
    res.render('index', contexto);
}

