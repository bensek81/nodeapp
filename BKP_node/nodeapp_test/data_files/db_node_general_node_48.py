==============================
 frameworks  nodejs  Razorpay generate Signature in the node js  
==============================
const crypto = require("crypto");
const hmac = crypto.createHmac('sha256', RAZORPAY_KEY_SECRET);

hmac.update(razorpayOrderId + "|" + razorpayPaymentId);
let generatedSignature = hmac.digest('hex');

let isSignatureValid = generatedSignature == payload.razorpay_signature;
  
==============================
48 at  Thu Oct 14 2021 20:39:48 GMT+0100 (GMT+01:00)
==============================
