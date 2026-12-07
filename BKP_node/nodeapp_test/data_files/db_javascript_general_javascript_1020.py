==============================
 discord js delete message after time  
==============================
message.reply('Invalid command')   .then(msg => {                 msg.delete({ timeout: 20000 /*time unitl delete in milliseconds*/});             })   .catch(/*Your Error handling if the Message isn't returned, sent, etc.*/);
message.delete()
message.channel.send("Hello World!").then(msg=>msg.delete({timeout:"2000"/*Time until delete in milliseconds*/})
  
==============================
1020 at  Tue Oct 12 2021 13:27:48 GMT+0100 (GMT+01:00)
==============================
