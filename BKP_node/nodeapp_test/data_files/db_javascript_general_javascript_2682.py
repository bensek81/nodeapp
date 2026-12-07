==============================
 javascript string into substrings of length  
==============================
function chunkSubstr(str, size) {   const numChunks = Math.ceil(str.length / size)   const chunks = new Array(numChunks)    for (let i = 0, o = 0; i < numChunks; ++i, o += size) {     chunks[i] = str.substr(o, size)   }    return chunks }
  
==============================
2682 at  Tue Oct 12 2021 13:30:41 GMT+0100 (GMT+01:00)
==============================
