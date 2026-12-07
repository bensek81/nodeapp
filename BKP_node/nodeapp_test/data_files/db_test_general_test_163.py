==============================
 Bot say command discord.js  
==============================
client.on('message', message => {     if (message.content.startsWith(prefix + 'say')) {         if (message.author.bot) return;         const SayMessage = message.content.slice(6).trim();         message.channel.send(SayMessage)         message.channel.send("Text By " + ` **${message.author}**`)     } });
if (command === 'say') { 	let text = args.join(' '); 	message.delete(); 	message.channel.send(text); }
  
==============================
163 at  Mon Oct 11 2021 12:22:13 GMT+0100 (GMT+01:00)
==============================
