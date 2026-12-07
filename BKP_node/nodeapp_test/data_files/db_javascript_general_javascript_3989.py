==============================
 react js iterate object  
==============================
<div className="iterate-object"> { 	<ul>   		{Object.keys(OBJECTHERE).map(function(keyName, keyIndex) {     		return (       			<li key={keyName}> 					{keyName}                     {console.log(OBJECTHERE[keyName])}           		</li>     		) 		})} 	</ul> } </div>
  
==============================
3989 at  Tue Oct 12 2021 13:32:55 GMT+0100 (GMT+01:00)
==============================
