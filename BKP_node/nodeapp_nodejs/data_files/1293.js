1293

Mon Oct 04 2021 19:26:40 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery get element max height  ?

var maxHeight = Math.max.apply(null, $("div.panel").map(function() {
    return $(this).height();
}).get()); //or var heights = $("div.panel").map(function ()     {         return $(this).height();     }).get();  maxHeight = Math.max.apply(null, heights);

