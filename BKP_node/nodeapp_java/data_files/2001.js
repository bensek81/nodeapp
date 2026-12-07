2001

Mon Oct 04 2021 19:28:17 GMT+0100 (GMT+01:00)

  code-examples  javascript  three js clock  ?

var clock = new THREE.Clock();
var speed = 2; //units a second var delta = 0;  render(); function render(){   requestAnimationFrame(render);    delta = clock.getDelta();   object.position.z += speed * delta;    renderer.render(scene, camera); }

