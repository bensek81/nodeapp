==============================
 phaser 3 text  
==============================
let text; let player; create () {   player = this.add.sprite(0,0,'player');      const style = { font: "bold 32px Arial", fill: "#fff" };   text = this.add.text(0, 0, `Player Coords: ${player.x} ${player.y}`, style); }  update () {   text.setText(     `Player Coords: ${player.x} ${player.y}`;   ); }
  
==============================
3851 at  Tue Oct 12 2021 13:32:41 GMT+0100 (GMT+01:00)
==============================
