1080

Mon Oct 04 2021 19:26:05 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript in viewport  ?

var isInViewport = function(elem) {
    var bounding = elem.getBoundingClientRect();
    return (bounding.top >= 0 && bounding.left >= 0 && bounding.bottom <= (window.innerHeight || document.documentElement.clientHeight) && bounding.right <= (window.innerWidth || document.documentElement.clientWidth));
};

