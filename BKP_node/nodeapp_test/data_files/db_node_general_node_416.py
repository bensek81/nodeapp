==============================
 frameworks  nodejs  node close rabbitmq connection  
==============================
  async sendMsg(msg) {
    const channel = await this.initChannel();

    const sendResult = channel.sendToQueue(this.queue, Buffer.from(msg), {
      persistent: true,
    });

    if (!sendResult) {
      await new Promise((resolve) => channel.once('drain', () => resolve));
    }
  }

  async close() {
    if (this.channel) await this.channel.close();
    await this.conn.close();
  }  
==============================
416 at  Thu Oct 14 2021 20:40:47 GMT+0100 (GMT+01:00)
==============================
