1997

Mon Oct 04 2021 19:28:17 GMT+0100 (GMT+01:00)

  code-examples  javascript  three.js create sphere  ?

const geometry = new THREE.SphereGeometry(5, 32, 32); // (radius, widthSegments, heightSegments) const material = new THREE.MeshBasicMaterial( {color: 0xffff00} ); const sphere = new THREE.Mesh(geometry, material); scene.add(sphere);

