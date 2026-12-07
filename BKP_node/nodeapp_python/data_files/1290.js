1290

Mon Oct 04 2021 19:26:39 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery get 2 hours frmo now  ?

< html > < head > < title > JavaScript setHours Method < /title>    </head > < body > < script >
    var dt = new Date();
dt.setHours(dt.getHours() + 2);
document.write(dt); < /script>    </body > < /html>
Date.prototype.addHours = function(h) {
    this.setTime(this.getTime() + (h * 60 * 60 * 1000));
    return this;
}

