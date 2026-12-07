1211

Mon Oct 04 2021 19:26:25 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript string into substrings of length  ?

function chunkSubstr(str, size) {
    const numChunks = Math.ceil(str.length / size) const chunks = new Array(numChunks) for (let i = 0, o = 0; i < numChunks; ++i, o += size) {
        chunks[i] = str.substr(o, size)
    }
    return chunks
}

