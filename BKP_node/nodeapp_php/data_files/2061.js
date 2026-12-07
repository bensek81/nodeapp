2061

Mon Oct 04 2021 19:28:26 GMT+0100 (GMT+01:00)

  code-examples  javascript  viewdata array mvc razor javascript  ?

// For ASP.NET   var monthLists = @Html.Raw(Json.Encode(ViewData["months"]));  // For ASP.NET CORE var monthLists = @Html.Raw(Json.Serialize(ViewData["months"]));

