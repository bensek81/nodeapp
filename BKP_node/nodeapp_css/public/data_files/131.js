131

Tue Oct 12 2021 11:50:10 GMT+0000 (temps universel coordonné)

 Custom Cursor css

cursor: pointer; /* Mouse image is a hand */
You can use own image or emoji as cursor < style > a {
        cursor: url("custom.gif"),
        url("custom.cur"),
        default;
    } < /style>  <p>Place your mouse pointer <a href="#">over me</a > to reveal the custom cursor. < /p>  <
    !DOCTYPE html > < html > < head > < style > .alias {
        cursor: alias;
    }.all - scroll {
        cursor: all - scroll;
    }.auto {
        cursor: auto;
    }.cell {
        cursor: cell;
    }.context - menu {
        cursor: context - menu;
    }.col - resize {
        cursor: col - resize;
    }.copy {
        cursor: copy;
    }.crosshair {
        cursor: crosshair;
    }.default {
        cursor: default;
    }.e - resize {
        cursor: e - resize;
    }.ew - resize {
        cursor: ew - resize;
    }.grab {
        cursor: -webkit - grab;cursor: grab;
    }.grabbing {
        cursor: -webkit - grabbing;cursor: grabbing;
    }.help {
        cursor: help;
    }.move {
        cursor: move;
    }.n - resize {
        cursor: n - resize;
    }.ne - resize {
        cursor: ne - resize;
    }.nesw - resize {
        cursor: nesw - resize;
    }.ns - resize {
        cursor: ns - resize;
    }.nw - resize {
        cursor: nw - resize;
    }.nwse - resize {
        cursor: nwse - resize;
    }.no - drop {
        cursor: no - drop;
    }.none {
        cursor: none;
    }.not - allowed {
        cursor: not - allowed;
    }.pointer {
        cursor: pointer;
    }.progress {
        cursor: progress;
    }.row - resize {
        cursor: row - resize;
    }.s - resize {
        cursor: s - resize;
    }.se - resize {
        cursor: se - resize;
    }.sw - resize {
        cursor: sw - resize;
    }.text {
        cursor: text;
    }.url {
        cursor: url(myBall.cur),
        auto;
    }.w - resize {
        cursor: w - resize;
    }.wait {
        cursor: wait;
    }.zoom - in {
        cursor: zoom - in ;
    }.zoom - out {
        cursor: zoom - out;
    } < /style> </head > < body > < h1 > The cursor Property < /h1> <p>Mouse over the words to change the mouse cursor.</p > < p class = "alias" > alias < /p> <p class="all-scroll">all-scroll</p > < p class = "auto" > auto < /p> <p class="cell">cell</p > < p class = "context-menu" > context - menu < /p> <p class="col-resize">col-resize</p > < p class = "copy" > copy < /p> <p class="crosshair">crosshair</p > < p class = "default" >
    default < /p> <p class="e-resize">e-resize</p > < p class = "ew-resize" > ew - resize < /p> <p class="grab">grab</p > < p class = "grabbing" > grabbing < /p> <p class="help">help</p > < p class = "move" > move < /p> <p class="n-resize">n-resize</p > < p class = "ne-resize" > ne - resize < /p> <p class="nesw-resize">nesw-resize</p > < p class = "ns-resize" > ns - resize < /p> <p class="nw-resize">nw-resize</p > < p class = "nwse-resize" > nwse - resize < /p> <p class="no-drop">no-drop</p > < p class = "none" > none < /p> <p class="not-allowed">not-allowed</p > < p class = "pointer" > pointer < /p> <p class="progress">progress</p > < p class = "row-resize" > row - resize < /p> <p class="s-resize">s-resize</p > < p class = "se-resize" > se - resize < /p> <p class="sw-resize">sw-resize</p > < p class = "text" > text < /p> <p class="url">url</p > < p class = "w-resize" > w - resize < /p> <p class="wait">wait</p > < p class = "zoom-in" > zoom - in < /p> <p class="zoom-out">zoom-out</p > < /body> </html >
    /* All differents cursors */
    /* See https://www.w3schools.com/cssref/playit.asp?filename=playcss_cursor */ /* to test them all */ cursor: alias cursor: all - scroll;
cursor: auto;
cursor: cell;
cursor: context - menu;
cursor: col - resize;
cursor: copy;
cursor: crosshair;
cursor: default;
cursor: e - resize;
cursor: ew - resize;
cursor: grab;
cursor: grabbing;
cursor: help;
cursor: move;
cursor: n - resize;
cursor: ne - resize;
cursor: nesw - resize;
cursor: ns - resize;
cursor: nw - resize;
cursor: nwse - resize;
cursor: no - drop;
cursor: none;
cursor: not - allowed;
cursor: pointer;
cursor: progress;
cursor: row - resize;
cursor: s - resize;
cursor: se - resize;
cursor: sw - resize;
cursor: text;
cursor: url(myBall.cur), auto;
cursor: w - resize;
cursor: wait;
cursor: zoom - in ;
cursor: zoom - out;
/* Cursor Utility Classes */
.cursor - alias {
        cursor: alias;
    }.cursor - all - scroll {
        cursor: all - scroll;
    }.cursor - auto {
        cursor: auto;
    }.cursor - cell {
        cursor: cell;
    }.cursor - context - menu {
        cursor: context - menu;
    }.cursor - col - resize {
        cursor: col - resize;
    }.cursor - copy {
        cursor: copy;
    }.cursor - crosshair {
        cursor: crosshair;
    }.cursor -
    default {
        cursor: default;
    }.cursor - e - resize {
        cursor: e - resize;
    }.cursor - ew - resize {
        cursor: ew - resize;
    }.cursor - grab {
        cursor: grab;
    }.cursor - grabbing {
        cursor: grabbing;
    }.cursor - help {
        cursor: help;
    }.cursor - move {
        cursor: move;
    }.cursor - n - resize {
        cursor: n - resize;
    }.cursor - ne - resize {
        cursor: ne - resize;
    }.cursor - nesw - resize {
        cursor: nesw - resize;
    }.cursor - ns - resize {
        cursor: ns - resize;
    }.cursor - nw - resize {
        cursor: nw - resize;
    }.cursor - nwse - resize {
        cursor: nwse - resize;
    }.cursor - no - drop {
        cursor: no - drop;
    }.cursor - none {
        cursor: none;
    }.cursor - not - allowed {
        cursor: not - allowed;
    }.cursor - pointer {
        cursor: pointer;
    }.cursor - progress {
        cursor: progress;
    }.cursor - row - resize {
        cursor: row - resize;
    }.cursor - s - resize {
        cursor: s - resize;
    }.cursor - se - resize {
        cursor: se - resize;
    }.cursor - sw - resize {
        cursor: sw - resize;
    }.cursor - text {
        cursor: text;
    }.cursor - url {
        cursor: url(myBall.cur),
        auto;
    }.cursor - w - resize {
        cursor: w - resize;
    }.cursor - wait {
        cursor: wait;
    }.cursor - zoom - in {
        cursor: zoom - in ;
    }.cursor - zoom - out {
        cursor: zoom - out;
    } /* End: Cursor Utility Classes */
#custom - cursor {
    display: none;position: fixed;width: 20 px;height: 20 px;top: -10 px;left: -10 px;border: 2 px solid black;border - radius: 50 % ;opacity: 1;background - color: #fb4d98;pointer - events: none;z - index: 99999999;transition: transform ease - out 0.15 s,
    border 0.5 s,
    opacity 0.5 s,
    background - color 0.5 s;
}
#custom - cursor.active {
    opacity: 0.5;background - color: #000;   border: 2px solid # fb4d98;
}

