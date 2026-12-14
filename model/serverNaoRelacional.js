const mongoose = require('mongoose');

// em modo shard (--shardsvr ou clusterRole: shardsvr)
mongoose.connect('mongodb://localhost:27018/reservas_equipamentos')
.then(() => {
  console.log('Conexão em modo shard estabelecida com sucesso.');
}).catch((error) => {
  console.error('Erro ao tentar conectar no banco de dados: ', error);
});

module.exports = mongoose;
