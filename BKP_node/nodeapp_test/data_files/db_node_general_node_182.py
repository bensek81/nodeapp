==============================
 frameworks  nodejs  follow and unfollow node js button  
==============================
<% if(isLoggedIn) { %>
                       <% if(user && user._id != currentUser._id) { %>
                       <% const following = user.following;
                          const action = following.includes(currentUser._id) ? 'unfollow' : 'follow';
                       %>
                        <button class="btn btn-primary ml-4" data-action="<%= action %>" data-follower="<%= user._id %>" data-following="<%= currentUser._id %>" id="follow-btn">Follow</button>
                       <% } %>  
                    <% } %> 
  
==============================
182 at  Thu Oct 14 2021 20:40:09 GMT+0100 (GMT+01:00)
==============================
