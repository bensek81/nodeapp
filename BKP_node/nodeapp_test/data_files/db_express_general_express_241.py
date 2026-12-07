==============================
express  passing variable in table row delete button node js express  
==============================
<button class="delete-button" onclick="deleting(<%= item._id %>)">X</button>
function deleting(value){
fetch('/delete', { method: 'POST', data: {buttonId: value} })
  .then(function (response) {
    if (response.ok) {
      console.log('Delete was recorded')
      return
    }
    throw new Error('Request failed.')
  })
  .catch(function (error) {
    console.log(error)
  })
  
==============================
241 at  Fri Oct 22 2021 12:16:19 GMT+0100 (GMT+01:00)
==============================
