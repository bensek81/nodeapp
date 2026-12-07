==============================
 Twilio room does not disconnect / Webcam LED remains on  
==============================
room.localParticipant.tracks.forEach(publication => {     publication.track.stop();     const attachedElements = publication.track.detach();     console.log("unsubscribed from: " + publication.track)     attachedElements.forEach(element => element.remove()); }); 
  
==============================
273 at  Tue Oct 12 2021 13:26:29 GMT+0100 (GMT+01:00)
==============================
