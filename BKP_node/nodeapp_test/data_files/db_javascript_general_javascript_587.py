==============================
 c# httpclient post json stringcontent  
==============================
private static async Task PostBasicAsync(object content, CancellationToken cancellationToken) {     using (var client = new HttpClient())     using (var request = new HttpRequestMessage(HttpMethod.Post, Url))     {         var json = JsonConvert.SerializeObject(content);         using (var stringContent = new StringContent(json, Encoding.UTF8, "application/json"))         {             request.Content = stringContent;              using (var response = await client                 .SendAsync(request, HttpCompletionOption.ResponseHeadersRead, cancellationToken)                 .ConfigureAwait(false))             {                 response.EnsureSuccessStatusCode();             }         }     } } 
  
==============================
587 at  Tue Oct 12 2021 13:27:02 GMT+0100 (GMT+01:00)
==============================
