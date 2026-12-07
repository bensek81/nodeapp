717

Thu Oct 14 2021 20:41:44 GMT+0100 (GMT+01:00)

 frameworks  nodejs  nodejs createcipheriv invalid key length

let key = crypto.createHash('sha256').update(String(secret)).digest('base64').substr(0, 32);

