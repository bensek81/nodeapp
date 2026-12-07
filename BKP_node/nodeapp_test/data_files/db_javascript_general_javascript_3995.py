==============================
 react map array limit  
==============================
var film = this.props.data.slice(0, 5).map((item) => {         return <FilmItem key={item.id} film={item} />     });  return film;
  
==============================
3995 at  Tue Oct 12 2021 13:32:55 GMT+0100 (GMT+01:00)
==============================
