==============================
 discord.js join voice channel  
==============================
if(!message.member.voice.channel) return message.channel.send("Please connect to a voice channel!"); //If you are not in the voice channel, then return a message message.member.voice.channel.join(); //Join the voice channel
const VCchannelID = ('id'); const VCchannel = guild.channels.cache.get(VCchannelID); VCchannel.join();
  
==============================
1004 at  Tue Oct 12 2021 13:27:46 GMT+0100 (GMT+01:00)
==============================
