1760

Mon Oct 04 2021 19:27:48 GMT+0100 (GMT+01:00)

  code-examples  javascript  react js set default route  ?

< Router history = {
    history
} > < div > < Route path = "/" > < Redirect to = "/Campaign" > < /Redirect>                 </Route > < Route path = "/Campaign"
component = {
    CampaignLayout
}
/>                 <Route path="/Error
" component={Error500} />                 <Route path=" / success " component={Success} />               </div> </Router>

