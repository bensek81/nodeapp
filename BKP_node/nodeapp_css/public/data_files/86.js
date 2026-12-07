86

Tue Oct 12 2021 11:50:05 GMT+0000 (temps universel coordonné)

 Button transition

div {
    font: 22 px Arial;display: inline - block;padding: 1 em 2 em;text - align: center;color: white;background: red; /* default color */ /* "to left" / "to right" - affects initial color */ background: linear - gradient(to left, salmon 50 % , lightblue 50 % ) right;background - size: 200 % ;transition: .5 s ease - out;
}
div: hover {
    background - position: left;
}
/* Simple CSS color transition effect on selector */
div {
    color: white;background - color: black;
}
div: hover {
    background - color: red;
} /* Additional transition effects on selector */
div {
    background - color: black;
    color: white;
    height: 100 px;
    transition: width 1.5 s, height 3 s;
    width: 100 px;
}
div: hover {
    background - color: red;
    height: 300 px;
    width: 150 px;
}
a: hover {
        color: #252525; }

