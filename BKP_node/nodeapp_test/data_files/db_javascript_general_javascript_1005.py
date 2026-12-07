==============================
 discord.js kick user  
==============================
let member = message.mentions.members.first(); if(!member) return message.reply("Please mention a valid member of this server"); if(!member.kickable) return message.reply("I cannot kick this member!");  member.kick(); //.kick(reason) if you would to put in the reason through arguments
let member = message.mentions.members.first(); if(!member) message.reply("Please mention a valid member of this server") return; if(!member.kickable) message.reply("This member is not kickable") return; // Now check if the user has the Kick Members Permission if(!member.hasPermission('KICK_MEMBERS') {    message.reply("You Can't kick anyone"); 	return; } else {  // Now If they do kick the user   member.kick(); } // If this works please upvote!
//start by defining discord.js const Discord = require('discord.js');  //command handlers exports.run = async (client, message, args) => {   if (!message.member.hasPermission('KICK_MEMBERS')) return message.reply('You cannot kick members')      let member = message.mentions.members.first()   if (!member) return message.reply('Please specify a member for me to kick them')   let reason = let reason = args.slice(1).join(" ");   if (!reason) reason = 'No Reason Given';   if (!member.kickable) return message.reply('This member is not kickable')      member.kick(reason).catch(err => console.log(err)); }
  
==============================
1005 at  Tue Oct 12 2021 13:27:46 GMT+0100 (GMT+01:00)
==============================
