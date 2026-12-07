==============================
 send a message to a specific channel discord.js  
==============================
client.channels.get("<ID of the channel you want to send to>").send("<your message content here>")
 channel = client.channels.cache.get('757685515255545917');     channel.send('Pong'); 
client.channels.cache.get("channel ID").send("hello world");
client.channels.cache.get('CHANNEL ID').send('Hello World!')
const channel = client.channels.cache.find(channel => channel.name === channelName) channel.send(message) 
client.guilds.cache.get("<id>").send("<msg>"); // used for specific channel
  
==============================
4345 at  Tue Oct 12 2021 13:33:30 GMT+0100 (GMT+01:00)
==============================
