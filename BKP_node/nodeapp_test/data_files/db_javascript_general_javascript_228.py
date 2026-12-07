==============================
 Peerjs WebRTC video screen becomes black if not on wifi  
==============================
const myPeer = new Peer(undefined, { 	config: {       iceServers: [         {urls: 'stun:stun.l.google.com:19302'},         {           url: 'turn:numb.viagenie.ca',           credential: 'muazkh',           username: 'webrtc@live.com',         },       ],     } })
  
==============================
228 at  Tue Oct 12 2021 13:26:23 GMT+0100 (GMT+01:00)
==============================
