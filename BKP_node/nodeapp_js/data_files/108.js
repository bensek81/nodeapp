108

Mon Oct 04 2021 19:24:08 GMT+0100 (GMT+01:00)

  code-examples  javascript  Twilio room does not disconnect / Webcam LED remains on  ?

room.localParticipant.tracks.forEach(publication => {
    publication.track.stop();
    const attachedElements = publication.track.detach();
    console.log("unsubscribed from: " + publication.track) attachedElements.forEach(element => element.remove());
});

