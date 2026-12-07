==============================
 javascript getposts getcomments  
==============================
    const run = document.getElementById("run");      run.addEventListener("click", () => {         lib.getPosts(callbackPost);          function callbackPost(err, articles) {             articles.forEach((art) => {                 lib.getComments(art.id, callbackComm);                  function callbackComm(err, comms) {                     comms = art.comments;                     console.log(art);                 }             });         }     })
  
==============================
2369 at  Tue Oct 12 2021 13:30:09 GMT+0100 (GMT+01:00)
==============================
