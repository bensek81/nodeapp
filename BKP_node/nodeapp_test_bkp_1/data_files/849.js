849

Thu Oct 14 2021 20:42:00 GMT+0100 (GMT+01:00)

 frameworks  nodejs  passing variable in table row delete button node js express

< button class = "delete-button"
onclick = "deleting(<%= item._id %>)" > X < /button>

function deleting(value) {
    fetch('/delete', {
            method: 'POST',
            data: {
                buttonId: value
            }
        })
        .then(function(response) {
            if (response.ok) {
                console.log('Delete was recorded')
                return
            }
            throw new Error('Request failed.')
        })
        .catch(function(error) {
            console.log(error)
        })

