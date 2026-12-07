1067

Mon Oct 04 2021 19:26:03 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript getposts getcomments  ?

const run = document.getElementById("run");
run.addEventListener("click", () => {
    lib.getPosts(callbackPost);

    function callbackPost(err, articles) {
        articles.forEach((art) => {
            lib.getComments(art.id, callbackComm);

            function callbackComm(err, comms) {
                comms = art.comments;
                console.log(art);
            }
        });
    }
})

