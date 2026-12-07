==============================
 how to dynamically show image from local storage in react native  
==============================
// our data // we need to require all images,  // so that React Native knows about them statically const items = [     {         id: '001',         image: require('../images/001.jpeg'),     },     {         id: '002',         image: require('../images/002.jpeg'),     }, ];  // render items.map( (item) =>      <Image key={item.id} source={item.image} /> ) 
  
==============================
1636 at  Tue Oct 12 2021 13:28:54 GMT+0100 (GMT+01:00)
==============================
