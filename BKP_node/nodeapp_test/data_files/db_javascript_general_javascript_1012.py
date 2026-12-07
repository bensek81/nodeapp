==============================
 discord.js send message to specific channel  
==============================
message.guild.channels.cache.get(/* channel ID */).send("welcome in this channel!") 
 channel = client.channels.cache.get('757685515255545917');     channel.send('Pong'); 
client.channels.cache.get("channel ID").send("hello world");
client.guilds.cache.get("<id>").send("<msg>"); // used for specific channel
client.channels.cache.get("<channel>").send("<message>");
client.channels.get("<ID of the channel you want to send to>").send("<your message content here>") 
  
==============================
1012 at  Tue Oct 12 2021 13:27:47 GMT+0100 (GMT+01:00)
==============================
