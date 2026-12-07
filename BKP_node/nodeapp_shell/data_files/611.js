611

Mon Oct 04 2021 19:25:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  get discord.js role  ?

let role = message.guild.roles.cache.find(r => r.id === "Role ID"); // The member you want to add the role to let member = message.mentions.members.first();  // Add role to the member member.roles.add(role);  // Or add it to yourself message.author.roles.add(role);

