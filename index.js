const {
  Monstro,
  atacar,
  curar,
  fortalecer,
  fortalecerAtaque,
  fortalecerTotal,
  fortalecerDefesa
} = require('./batalha')

let dragao = Monstro("Dragão", 100, 45, 60)
let guerreiro = Monstro("Guerreiro", 85, 65, 40)

console.log('-------- Batalha --------')

atacar(dragao, guerreiro)
atacar(guerreiro, dragao)

fortalecer(guerreiro, fortalecerAtaque)
fortalecer(dragao, fortalecerTotal)
fortalecer(guerreiro, fortalecerDefesa)

console.log('---- Resultado Final ----')
console.log(dragao)
console.log(guerreiro)
