==============================
 read keyboard reactjs  
==============================
handleKeyPress = (event) => {   if(event.key === 'Enter'){     console.log('enter press here! ')   } } render: function(){      return(          <div>            <input type="text" id="one" onKeyPress={this.handleKeyPress} />         </div>      ); }
  
==============================
4109 at  Tue Oct 12 2021 13:33:07 GMT+0100 (GMT+01:00)
==============================
