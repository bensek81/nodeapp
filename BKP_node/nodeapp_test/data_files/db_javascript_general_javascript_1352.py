==============================
 get discord.js role  
==============================
let role = message.guild.roles.cache.find(r => r.id === "Role ID");  // The member you want to add the role to let member = message.mentions.members.first();  // Add role to the member member.roles.add(role);  // Or add it to yourself message.author.roles.add(role); 
  
==============================
1352 at  Tue Oct 12 2021 13:28:26 GMT+0100 (GMT+01:00)
==============================
