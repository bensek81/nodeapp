==============================
 Bot say command discord.js  
==============================
client.on('message', message => {     if (message.content.startsWith(prefix + 'say')) {         if (message.author.bot) return;         const SayMessage = message.content.slice(6).trim();         message.channel.send(SayMessage)         message.channel.send("Text By " + ` **${message.author}**`)     } });
if (command === 'say') { 	let text = args.join(' '); 	message.delete(); 	message.channel.send(text); }
  
==============================
47 at  Tue Oct 12 2021 13:26:04 GMT+0100 (GMT+01:00)
==============================
