116

Mon Oct 04 2021 19:24:09 GMT+0100 (GMT+01:00)

  code-examples  javascript  Valid intents must be provided for the Client  ?

const client = new Discord.Client({
    intents: [Discord.Intents.FLAGS.GUILDS, Discord.Intents.FLAGS.GUILD_MESSAGES]
});

