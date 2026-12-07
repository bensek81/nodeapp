==============================
 ReferenceError: Buffer is not defined  
==============================
(window as any).global = window; // @ts-ignore window.Buffer = window.Buffer || require('buffer').Buffer;
  
==============================
240 at  Tue Oct 12 2021 13:26:25 GMT+0100 (GMT+01:00)
==============================
