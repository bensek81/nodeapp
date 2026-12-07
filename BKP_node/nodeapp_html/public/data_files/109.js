109

Tue Oct 12 2021 10:39:03 GMT+0000 (temps universel coordonné)

 Html.ActionLink with parameters

@Html.ActionLink("Reply", // linkText     "BlogReplyCommentAdd",                                    // actionName     "Blog",                                                   // controllerName     new {                                                     // routeValues         blogPostId = blogPostId,          replyblogPostmodel = Model,          captchaValid = Model.AddNewComment.DisplayCaptcha      },     null                                                      // htmlAttributes )

