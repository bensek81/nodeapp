622

Mon Oct 04 2021 19:25:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  get number of creeps screeps  ?

var count = Object.keys(Game.creeps).reduce(function(p, c, i, a) {
    return p + (Game.creeps[c].memory.role == "aRole" ? 1 : 0)
}, 0)

