251

Mon Oct 04 2021 19:24:25 GMT+0100 (GMT+01:00)

  code-examples  javascript  c# httpclient post json stringcontent  ?

private static async Task PostBasicAsync(object content, CancellationToken cancellationToken) {
    using(var client = new HttpClient()) using(var request = new HttpRequestMessage(HttpMethod.Post, Url)) {
        var json = JsonConvert.SerializeObject(content);
        using(var stringContent = new StringContent(json, Encoding.UTF8, "application/json")) {
            request.Content = stringContent;
            using(var response = await client.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, cancellationToken).ConfigureAwait(false)) {
                response.EnsureSuccessStatusCode();
            }
        }
    }
}

