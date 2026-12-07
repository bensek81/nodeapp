189

Tue Oct 12 2021 11:50:16 GMT+0000 (temps universel coordonné)

 How to prevent anchor links from scrolling behind a sticky header with one line of CSS

// src/scss/navigation.scss  $sticky-breakpoint: 32em;  // 1. Approximate height of sticky navigation. [id] {   @media (min-height: $sticky-breakpoint) {     scroll-margin-top: 100px; // 1   } }  .navigation {   // ...    @media (min-height: $sticky-breakpoint) {     position: sticky;     top: 0;   } }

