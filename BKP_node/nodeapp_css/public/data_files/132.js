132

Tue Oct 12 2021 11:50:10 GMT+0000 (temps universel coordonné)

 Customize scrollbar

body::-webkit - scrollbar {
    width: 12 px; /* width of the entire scrollbar */
}
body::-webkit - scrollbar - track {
    background: orange; /* color of the tracking area */
}
body::-webkit - scrollbar - thumb {
    background - color: blue; /* color of the scroll thumb */
    border - radius: 20 px; /* roundness of the scroll thumb */
    border: 3 px solid orange; /* creates padding around scroll thumb */
}
/* width */
*::-webkit - scrollbar {
        width: 10 px;
    } /* Track */ *::-webkit - scrollbar - track {
        background: #f1f1f1;
    } /* Handle */ *::-webkit - scrollbar - thumb {
        background: #888;  }  /* Handle on hover */ *::-webkit-scrollbar-thumb:hover {   background: # 555;
    }
    // scroll bar /* width */ ::-webkit-scrollbar {   background-color: hsl(235, 24%, 19%);   width: 8px; }  /* Track */ ::-webkit-scrollbar-track {   background-color: hsla(235, 21%, 11%, 0.322);   box-shadow: 0 0 3px hsl(235, 21%, 11%);   border-radius: 10px; }  /* Handle */ ::-webkit-scrollbar-thumb {   background-color: hsl(235, 21%, 11%);   border-radius: 10px; }  /* Handle on hover */ ::-webkit-scrollbar-thumb:hover {   background: hsl(220, 98%, 61%); }
    ::-webkit - scrollbar {
        /* 1 */ }::-webkit - scrollbar - button {
        /* 2 */ }::-webkit - scrollbar - track {
        /* 3 */ }::-webkit - scrollbar - track - piece {
        /* 4 */ }::-webkit - scrollbar - thumb {
        /* 5 */ }::-webkit - scrollbar - corner {
        /* 6 */ }::-webkit - resizer {
        /* 7 */ } /* Different States */: horizontal: vertical: decrement: increment: start: end: double - button: single - button: no - button: corner - present: window - inactive /* All toghether example */ ::-webkit - scrollbar - track - piece: start {
        /* Select the top half (or left half) or scrollbar track individually */ }::-webkit - scrollbar - thumb: window - inactive {
        /* Select the thumb when the browser window isn't in focus */ }::-webkit - scrollbar - button: horizontal: decrement: hover {
        /* Select the down or left scroll button when it's being hovered by the mouse */ } /* Example */
body::-webkit - scrollbar {
    width: 1 em;
}
body::-webkit - scrollbar - track {
    -webkit - box - shadow: inset 0 0 6 px rgba(0, 0, 0, 0.3);
}
body::-webkit - scrollbar - thumb {
    background - color: darkgrey;
    outline: 1 px solid slategrey;
}

