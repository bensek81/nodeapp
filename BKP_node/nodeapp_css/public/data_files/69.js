69

Tue Oct 12 2021 11:50:03 GMT+0000 (temps universel coordonné)

 Always Show Scroll Bar

Make scrollbar always show up instead of autohide.list {
    background - color: #fff;
    height: inherit;
    overflow - y: scroll;
}.list::-webkit - scrollbar {
    background - color: white;
    border - radius: 10 px;
    width: 20 px;
}.list::-webkit - scrollbar - thumb {
    background - color: grey;
    border - radius: 10 px;
    border: 5 px solid white;
}.list::-webkit - scrollbar - thumb: vertical {
    height: 20 px!important;width: 20 px;
}
jQuery shouldn 't be required. You could try adding the CSS:  body    {overflow-y:scroll;} This works across the latest browsers, even IE6.

