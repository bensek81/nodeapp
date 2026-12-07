790

Mon Oct 04 2021 19:25:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to make a screen recording software with js  ?

const stream = await navigator.mediaDevices.getDisplayMedia({
    video: {
        mediaSource: "screen"
    }
});
const recorder = new MediaRecorder(stream);
const chunks = [];
recorder.ondataavailable = e => chunks.push(e....recorder.onstop = e => {
            const completeBlob = new Blob(chunks, {
                type: chunks[0].type
            });
            video.

