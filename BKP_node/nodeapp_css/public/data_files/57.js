57

Tue Oct 12 2021 11:50:02 GMT+0000 (temps universel coordonné)

 3d rotating text css

#spinner {
    animation - name: spinner;
    animation - timing - function: linear;
    animation - iteration - count: infinite;
    animation - duration: 3 s;
    transform - style: preserve - 3 d;
    text - align: center;
}
@keyframes spinner {
    from {
        transform: rotateY(0 deg);
    }
    to {
        transform: rotateY(-360 deg);
    }
}

