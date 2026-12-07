194

Tue Oct 12 2021 11:50:17 GMT+0000 (temps universel coordonné)

 Image not rendering in tailwind css

.rendering - auto {
    image - rendering: auto;
}.rendering - crisp - edges {
    image - rendering: crisp - edges;
}.rendering - pixelated {
    image - rendering: pixelated;
}
// tailwind.config.js{  theme: {},  // no options to configure  variants: { // all the following default to ['responsive']    imageRendering: ['responsive'],  },  plugins: [    require('tailwindcss-image-rendering'), // no options to configure  ],}
# Install using pnpm pnpm install--save - dev tailwindcss - image - rendering # Install using npm npm install--save - dev tailwindcss - image - rendering # Install using yarn yarn add - D tailwindcss - image - rendering

