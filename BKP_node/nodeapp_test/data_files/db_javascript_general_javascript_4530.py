==============================
 three.js create sphere  
==============================
const geometry = new THREE.SphereGeometry(5, 32, 32); // (radius, widthSegments, heightSegments) const material = new THREE.MeshBasicMaterial( {color: 0xffff00} ); const sphere = new THREE.Mesh(geometry, material); scene.add(sphere);
  
==============================
4530 at  Tue Oct 12 2021 13:33:49 GMT+0100 (GMT+01:00)
==============================
