362

Mon Oct 04 2021 19:24:37 GMT+0100 (GMT+01:00)

  code-examples  javascript  convert json to base64 javascript  ?

const json = {
    "a": 1,
    "b": 2
}
const string = JSON.stringify(json) // convert Object to a String const encodedString = btoa(string) // Base64 encode the String

