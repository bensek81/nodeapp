2122

Mon Oct 04 2021 19:28:33 GMT+0100 (GMT+01:00)

  code-examples  javascript  zoom image on hover  ?

.zoom: hover {
        transform: scale(1.5); /* (150% zoom - Note: if the zoom is too large, it will go outside of the viewport) */
    }
    /*Zoom on hover*/
    < style > .zoom {
        padding: 50 px;background - color: green;transition: transform .2 s; /* Animation */ width: 200 px;height: 200 px;margin: 0 auto;
    }.zoom: hover {
        transform: scale(1.5); /* (150% zoom)*/
    } < /style>  <div class="zoom"></div > /*credits: w3schools.com */
    div.image {
        width: 300 px;height: 200 px;overflow: hidden;
    }
div.image img {
    width: 100 % ;height: auto; /* SCALE */ - webkit - transform: scale(1); - moz - transform: scale(1); - ms - transform: scale(1); - o - transform: scale(1);transform: scale(1); /* VERZÖGERUNG */ - webkit - transition: all 0.3 s linear; - moz - transition: all 0.3 s linear; - ms - transition: all 0.3 s linear; - o - transition: all 0.3 s linear;transition: all 0.3 s linear;
}
div.image img: hover {
    -webkit - transform: scale(1.2); - moz - transform: scale(1.2); - ms - transform: scale(1.2); - o - transform: scale(1.2);
    transform: scale(1.2);
}
img: hover {
        transform: scale(1.3);
    }
    .parent: hover.child, .parent: focus.child {
        transform: scale(1.2);
    }
transform: scale(1.5);

