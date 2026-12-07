163

Tue Oct 12 2021 11:50:14 GMT+0000 (temps universel coordonné)

 Horizontal Scrolling Bopostrap CSS

.scrolling - wrapper - flexbox {
        display: flex;flex - wrap: nowrap;overflow - x: auto;.card {
            flex: 0 0 auto;
        }
    } <
    div class = "scrolling-wrapper" > < div class = "card" > < h2 > Card < /h2></div > < div class = "card" > < h2 > Card < /h2></div > < div class = "card" > < h2 > Card < /h2></div > < div class = "card" > < h2 > Card < /h2></div > < div class = "card" > < h2 > Card < /h2></div > < div class = "card" > < h2 > Card < /h2></div > < div class = "card" > < h2 > Card < /h2></div > < div class = "card" > < h2 > Card < /h2></div > < div class = "card" > < h2 > Card < /h2></div > < /div>
    .scrolling - wrapper {
        overflow - x: scroll;
        overflow - y: hidden;
        white - space: nowrap;.card {
            display: inline - block;
        }
    }

