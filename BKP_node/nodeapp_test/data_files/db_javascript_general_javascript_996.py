==============================
 discord.js bot activity  
==============================
bot.user.setActivity('some activity', { type: 'WATCHING' }) // STREAMING, WATCHING, CUSTOM_STATUS, PLAYING, COMPETING .then(presence => console.log(`Activity set to ${presence.activities[0].name}`))   .catch(console.error); 
// Set the client user's activity client.user.setActivity('some activity ', { type: 'WATCHING' })   .then(presence => console.log(`Activity set to ${presence.activities[0].name}`))   .catch(console.error);
client.user.setActivity("what the bot is playing");
  
==============================
996 at  Tue Oct 12 2021 13:27:45 GMT+0100 (GMT+01:00)
==============================
