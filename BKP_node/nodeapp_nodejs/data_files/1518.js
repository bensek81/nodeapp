1518

Mon Oct 04 2021 19:27:15 GMT+0100 (GMT+01:00)

  code-examples  javascript  light blink with javascript  ?

function goBlink() {
    document.getElementById("Element-Id").setAttribute("style", "visibility: visible;");
    setTimeout(function() {
        document.getElementById("Element-Id").setAttribute("style", "visibility: hidden;");
    }, 1700);
    setTimeout(function() {
        document.getElementById("Element-Id").setAttribute("style", "visibility: visible;");
    }, 2700);
    setTimeout(function() {
        document.getElementById("Element-Id").setAttribute("style", "visibility: hidden");
    }, 3700);
    setTimeout(function() {
        document.getElementById("Element-Id").setAttribute("style", "visibility: visible");
    }, 5000);
    setTimeout(function() {
        document.getElementById("Element-Id").setAttribute("style", "visibility: hidden;");
    }, 6000);
}

