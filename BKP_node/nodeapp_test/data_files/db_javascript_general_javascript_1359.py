==============================
 get every member of a server discord js  
==============================
// Get the right server const guild = bot.guilds.cache.get('GUILD_ID_HERE');  // Fetch and get the list named 'members' guild.members.fetch().then(members => {   	// Loop through every members 	members.forEach(member =>     {       // Do whatever you want with the current member     }); });
  
==============================
1359 at  Tue Oct 12 2021 13:28:26 GMT+0100 (GMT+01:00)
==============================
