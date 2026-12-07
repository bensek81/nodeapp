158

Tue Oct 12 2021 12:26:16 GMT+0000 (temps universel coordonné)

 Javascript Generate Random Colo

function generateRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
var randomColor = generateRandomColor(); //"#F10531"

