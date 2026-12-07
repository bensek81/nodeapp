==============================
 blacklisted word discord.js  
==============================
    let blacklisted = ['word', 'word'];     let foundInText = false;     for (var i in blacklisted) {       if (message.content.toLowerCase().includes(blacklisted[i].toLowerCase())) foundInText = true;     }     if (foundInText) {       message.delete();       Message.channel.send();
  
==============================
549 at  Tue Oct 12 2021 13:26:58 GMT+0100 (GMT+01:00)
==============================
