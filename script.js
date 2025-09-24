
let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
let renderer = new THREE.WebGLRenderer({canvas: document.getElementById('galaxyCanvas'), alpha:true});
renderer.setSize(window.innerWidth, window.innerHeight);

let stars = new THREE.Geometry();
for(let i=0;i<2000;i++){
  let star = new THREE.Vector3(Math.random()*2000-1000, Math.random()*2000-1000, Math.random()*2000-1000);
  stars.vertices.push(star);
}
let starMaterial = new THREE.PointsMaterial({color:0xffffff, size:2});
let starField = new THREE.Points(stars, starMaterial);
scene.add(starField);

camera.position.z = 500;

function animate(){
  requestAnimationFrame(animate);
  starField.rotation.y += 0.0005;
  starField.rotation.x += 0.0002;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', ()=>{
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
