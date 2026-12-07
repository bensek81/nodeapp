==============================
 three js clock  
==============================
var clock = new THREE.Clock(); var speed = 2; //units a second var delta = 0;  render(); function render(){   requestAnimationFrame(render);    delta = clock.getDelta();   object.position.z += speed * delta;    renderer.render(scene, camera); }
  
==============================
4535 at  Tue Oct 12 2021 13:33:49 GMT+0100 (GMT+01:00)
==============================
