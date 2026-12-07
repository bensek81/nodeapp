697

Mon Oct 04 2021 19:25:15 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to check element is in viewport  ?

var isInViewport = function(elem) {
    var bounding = elem.getBoundingClientRect();
    return (bounding.top >= 0 && bounding.left >= 0 && bounding.bottom <= (window.innerHeight || document.documentElement.clientHeight) && bounding.right <= (window.innerWidth || document.documentElement.clientWidth));
};

function isVisible(ele) {
    const {
        top,
        bottom
    } = ele.getBoundingClientRect();
    const vHeight = (window.innerHeight || document.documentElement.clientHeight);
    return ((top > 0 || bottom > 0) && top < vHeight);
}

