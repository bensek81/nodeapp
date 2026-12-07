
const { parentPort } = require('worker_threads');
const { saveExchangeRates } = require('../firebase-uploader');

// Receive crawled data from main thread
parentPort.once('message', (message) => {
  console.log('Received data from mainWorker...');
  saveExchangeRates(message)
    .then((docId) => {
      parentPort.postMessage(`Data saved successfully (Rates/${docId})`);
    })
    .catch((err) => console.error('Firestore upload failed:', err));
});