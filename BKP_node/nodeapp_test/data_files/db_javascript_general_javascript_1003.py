==============================
 discord.js how to get all guilds  
==============================
client.on("ready", () => {     const Guilds = client.guilds.cache.map(guild => guild.id);     console.log(Guilds); });
  
==============================
1003 at  Tue Oct 12 2021 13:27:46 GMT+0100 (GMT+01:00)
==============================
