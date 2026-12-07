449

Mon Oct 04 2021 19:24:48 GMT+0100 (GMT+01:00)

  code-examples  javascript  discord.js how to get all guilds  ?

client.on("ready", () => {
    const Guilds = client.guilds.cache.map(guild => guild.id);
    console.log(Guilds);
});

