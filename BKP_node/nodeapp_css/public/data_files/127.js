127

Tue Oct 12 2021 11:50:10 GMT+0000 (temps universel coordonné)

 Css animations

animation - fill - mode: forwards;
animation: name time func delay iteration dir fill play;
animation: none 0 s ease 0 s 1 normal none running;
animation - name: none;
animation - duration: 0 s;
animation - timing - function: ease;
animation - delay: 0 s;
animation - iteration - count: 1;
animation - direction: normal;
animation - fill - mode: none;
animation - play - state: running; <
style > @keyframes animatename {
        0 % {
            transform: translateY(3 px);
        }
        100 % {
            transform: translateY(-3 px);
        }
    }.my - div {
        animation: animatename 1 s linear infinite; /* animation shorthand */ animation: animation - name animation - duration animation - direction animation - iteration - count
    } < /style> <
    style > .my - element {
        width: 100 % ;height: 100 % ;animation: tween - color 5 s infinite;
    }
@keyframes tween - color {
    0 % {
        background - color: red;
    }
    50 % {
        background - color: green;
    }
    100 % {
        background - color: red;
    }
}
html, body {
    height: 100 % ;
} < style > < body > < div class = "my-element" > < /div> </body >
    CSS animation properties template: {
        animation - name: anima - name;animation - duration: 1 s;animation - iteration - count: infinite;animation - delay: 2 s;animation - direction: reverse | normal | alternate | alternate - reverse;animation - timing - function: ease | ease - out | ease - in | ease - in -out | linear | cubic - bezier(x1, y1, x2, y2)(e.g.cubic - bezier(0.5, 0.2, 0.3, 1.0));animation - fill - mode: forwards | backwards | both | none;
    }
@keyframes anima - name {
    from {
        background - position: right;
    }
    to {
        background - position: left;
    }
}
@keyframes anima - name {
    0 % {
        background - color: red;
    }
    50 % {
        background - color: green;
    }
    100 % {
        background - color: red;
    }
}
Here a codePen with cool animations: https: //codepen.io/DevLorenzo/pen/ExgpvJM

