==============================
 Slashcord  
==============================
// index.js  const { Client, MessageEmbed } = require(`discord.js`); const client = new Client() const Slashcord = require(`slashcord`).default;  client.once(`ready`, async () => {     new Slashcord(client, {         commandsDir: `commands`,         testServers: [`828676951023550495`, //your test server ID         customSettings: {             permissionError: `You don't have \`{PERMISSION}\` permission!`         },     }); });   // commands/ping.js  module.exports = {     name: "ping",     description: "Ping? Pong!",     testOnly: true,     execute: ({ interaction, args, client }) => {         	interaction.reply(`Pong!`)      } }
  
==============================
258 at  Tue Oct 12 2021 13:26:27 GMT+0100 (GMT+01:00)
==============================
