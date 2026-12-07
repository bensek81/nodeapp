==============================
express  node express table view  
==============================
<table>
  <tr>
    <th>id</th><th>Name</th>
  </tr>

  <% for (var i = 0; i < data.length; i++) { %>
    <tr>
      <td><%= data[i].id %></td>
      <td><%= data[i].name %></td>
    </tr>    
  <% } %>
</table>
  
==============================
227 at  Fri Oct 22 2021 12:16:17 GMT+0100 (GMT+01:00)
==============================
