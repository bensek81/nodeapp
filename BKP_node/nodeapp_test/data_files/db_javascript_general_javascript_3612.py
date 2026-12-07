==============================
 mute everyone in call discord.js  
==============================
client.on('message', (message) => {     if (message.content == '/muteAll') {         let channel = message.member.voiceChannel;         for (let member of channel.members) {             member[1].setMute(true)         }      } }); 
  
==============================
3612 at  Tue Oct 12 2021 13:32:18 GMT+0100 (GMT+01:00)
==============================
