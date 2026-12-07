==============================
 get number of creeps screeps  
==============================
var count = Object.keys(Game.creeps).reduce(function(p, c, i, a) {return p + (Game.creeps[c].memory.role == "aRole" ? 1 : 0)}, 0) 
  
==============================
1393 at  Tue Oct 12 2021 13:28:30 GMT+0100 (GMT+01:00)
==============================
