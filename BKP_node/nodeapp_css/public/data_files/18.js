18

Tue Oct 12 2021 11:49:58 GMT+0000 (temps universel coordonné)

 ::before in css

The::before and::after pseudo - elements in CSS allows you to insert content onto a page without it needing to be in the HTML.While the end result is not actually in the DOM, it appears on the page as
if it is, and would essentially be like this: div::before {
    content: "before";
}
div::after {
    content: "after";
} < div > before < !--Rest of stuff inside the div-- > after < /div>  The only reasons to use one over the other are:  You want the generated content to come before the element content, positionally. The ::after content is also &ldquo;after&rdquo; in source-order, so it will position on top of ::before if stacked on top of each other naturally.
p::before {
    content: "Read this: ";
}
h2: before {
        content: "Read: "; < span class = "Apple-converted-space" > color: #F00; < /span> }
        p::before {
            content: "Read this: ";
        }

