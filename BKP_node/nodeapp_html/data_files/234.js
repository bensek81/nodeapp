234

Mon Oct 04 2021 19:24:23 GMT+0100 (GMT+01:00)

  code-examples  javascript  best way to detect mobile device jquery  ?

$(function() {
            let isMobile = window.matchMedia("only screen and (max-width: 760px)").matches;
            if (isMobile) { //Conditional script here     }  }); 
                if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) { // some code.. }

