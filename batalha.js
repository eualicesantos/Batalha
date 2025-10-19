function Monstro(nome, vida, ataque, defesa) {
  return { nome, vida, ataque, defesa }
}

function atacar(m1, m2) {
  if (m1.ataque > m2.defesa) {
    m2.vida -= (m1.ataque - m2.defesa)
    console.log(`${m1.nome} atacou ${m2.nome}! Vida de ${m2.nome}: ${m2.vida}`)
    return true
  } else {
    m1.vida -= (m2.defesa - m1.ataque)
    console.log(`${m2.nome} defendeu! Vida de ${m1.nome}: ${m1.vida}`)
    return false
  }
}

function curar(monstro, cura) {
  monstro.vida += cura
  console.log(`${monstro.nome} foi curado! Vida: ${monstro.vida}`)
}

function fortalecer(monstro, funcao) {
  funcao(monstro)
  console.log(`${monstro.nome} foi fortalecido!`)
}

function fortalecerAtaque(monstro) {
  monstro.ataque *= 1.3
}

function fortalecerTotal(monstro) {
  monstro.ataque *= 1.5
  monstro.defesa *= 1.5
}

function fortalecerDefesa(monstro) {
  monstro.defesa *= 1.25
}

module.exports = {
  Monstro,
  atacar,
  curar,
  fortalecer,
  fortalecerAtaque,
  fortalecerTotal,
  fortalecerDefesa
}
