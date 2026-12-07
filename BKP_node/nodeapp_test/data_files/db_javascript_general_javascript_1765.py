==============================
 how to make react router Link active  
==============================
const Router = () => (   <BrowserRouter>     <div>       <Nav>         <NavLink exact={true} activeClassName='is-active' to='/'>Home</NavLink>         <NavLink activeClassName='is-active' to='/about'>About</NavLink>       </Nav>        <Match pattern='/' exactly component={Home} />       <Match pattern='/about' exactly component={About} />       <Miss component={NoMatch} />     </div>   </BrowserRouter> ) 
  
==============================
1765 at  Tue Oct 12 2021 13:29:06 GMT+0100 (GMT+01:00)
==============================
