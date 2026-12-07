==============================
 react js set default route  
==============================
<Router history={history}>               <div>                 <Route path="/">                   <Redirect to="/Campaign"></Redirect>                 </Route>                 <Route path="/Campaign" component={CampaignLayout} />                 <Route path="/Error" component={Error500} />                 <Route path="/success" component={Success} />               </div> </Router>
  
==============================
3990 at  Tue Oct 12 2021 13:32:55 GMT+0100 (GMT+01:00)
==============================
