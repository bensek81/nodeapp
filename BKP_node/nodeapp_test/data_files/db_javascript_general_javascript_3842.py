==============================
 paypal sdk js create webhook  
==============================
var webhook_json = {   url: 'https://f615ef32.ngrok.io',   event_types: [{     name: 'PAYMENT.SALE.COMPLETED'   },{     name: 'PAYMENT.SALE.DENIED'   }] };  paypal.notification.webhook.create(webhook_json, function (error, webhook) {   if (error) {     console.error(JSON.stringify(error.response));     throw error;   } else {     console.log('Create webhook Response');     console.log(webhook);   } });
  
==============================
3842 at  Tue Oct 12 2021 13:32:41 GMT+0100 (GMT+01:00)
==============================
