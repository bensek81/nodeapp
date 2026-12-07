==============================
 discord.js rich embed  
==============================
message.channel.send({   "embed": {     "color": 12943398,     "fields": [       {         "name": "Information",         "value": "Embeds work for both text, and emoji. You can use variables too"       }     ]   } })  //If you want to make your own rich embed, I would recommend the website listed below next to source
let Embed = new Discord.MessageEmbed()     .setTitle()     .setAuthor()     .setColor()     .addField()     .setDescription()     .setThumbnail()
const embed = new Discord.RichEmbed() //Ver 11.5.1 of Discord.js .setTitle("This is a title") .setTitle("http://tryitands.ee") .setDescription("This is a description") .setTimestamp() .setFooter("This is a footer") .setAuthor("This is the author's name", //and this its profile pic) .addField("This is a field", "this is its description") .setImage("https://cdn.discordapp.com/avatars/449250687868469258/1709ab4f567c56eaa731518ff621747c.png?size=2048") .setThumbnail("https://cdn.discordapp.com/avatars/449250687868469258/1709ab4f567c56eaa731518ff621747c.png?size=2048") <message>.<channel>.send(embed)
const Discord = require("discord.js")  const embed = new Discord.MessageEmbed() // Ver 12.2.0 of Discord.js .setTitle("This is a title") .setDescription("This is a description") .setTimestamp() .setFooter("This is a footer") .setAuthor("This is the author's name", //and this its profile pic) .addField("This is a field", "this is its description") .setImage("https://images-ext-2.discordapp.net/external/cC-YBJkH2GXnX7MHMASUM9Gle1S1im3rDJj2K54A28w/?cid=73b8f7b19a5ccc575679c0a7fc4a673b753e4ce993f35223&rid=giphy.mp4/https/media2.giphy.com/media/Q8bEDnj9hZd6vivXSZ/giphy.mp4") .setThumbnail("https://images-ext-2.discordapp.net/external/cC-YBJkH2GXnX7MHMASUM9Gle1S1im3rDJj2K54A28w/?cid=73b8f7b19a5ccc575679c0a7fc4a673b753e4ce993f35223&rid=giphy.mp4/https/media2.giphy.com/media/Q8bEDnj9hZd6vivXSZ/giphy.mp4") <message>.<channel>.send(embed) // Remove the brackets <>
  
==============================
1009 at  Tue Oct 12 2021 13:27:46 GMT+0100 (GMT+01:00)
==============================
