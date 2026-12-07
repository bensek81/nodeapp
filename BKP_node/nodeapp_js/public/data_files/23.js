23

Tue Oct 12 2021 12:26:01 GMT+0000 (temps universel coordonné)

 @editorjs/list window not defined

import dynamic from 'next/dynamic';
const List = dynamic(() => import("@editorjs/list"), {
    ssr: false
});

