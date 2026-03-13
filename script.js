const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);

document.getElementById("container").appendChild(renderer.domElement);

camera.position.z = 10;


// Create spheres
const spheres = [];
const count = 20;

for(let i=0;i<count;i++){

const geometry = new THREE.SphereGeometry(0.4,16,16);

const material = new THREE.MeshBasicMaterial({
color:0x00ffff,
wireframe:true
});

const sphere = new THREE.Mesh(geometry,material);

const angle = (i/count)*Math.PI*2;

sphere.position.x = Math.cos(angle)*4;
sphere.position.y = Math.sin(angle)*4;

scene.add(sphere);

spheres.push(sphere);
}


// Animation
function animate(){

requestAnimationFrame(animate);

scene.rotation.z += 0.01;

renderer.render(scene,camera);

}

animate();