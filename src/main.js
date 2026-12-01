
import * as THREE from 'three';
import './style.css';

// 1. Create the 3D scene
const scene = new THREE.Scene();

scene.background = new THREE.Color('#b8d8f0');
scene.fog = new THREE.Fog('#b8d8f0', 15, 45);

// 2. Create the camera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(8, 7, 10);
camera.lookAt(0, 0, 0);

// 3. Create the renderer
const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.querySelector('#app').appendChild(renderer.domElement);

// 4. Add ambient lighting
const ambientLight = new THREE.AmbientLight('#ffffff', 1.5);
scene.add(ambientLight);

// 5. Add directional sunlight
const sunlight = new THREE.DirectionalLight('#ffffff', 3);
sunlight.position.set(5, 10, 5);
sunlight.castShadow = true;

sunlight.shadow.mapSize.set(2048, 2048);

scene.add(sunlight);

// 6. Create the ground
const groundGeometry = new THREE.BoxGeometry(16, 1, 16);

const groundMaterial = new THREE.MeshStandardMaterial({
  color: '#6caa83',
  roughness: 0.9
});

const ground = new THREE.Mesh(groundGeometry, groundMaterial);

ground.position.y = -0.5;
ground.receiveShadow = true;

scene.add(ground);

// 7. Create a smaller central platform
const platformGeometry = new THREE.CylinderGeometry(3, 3.5, 0.4, 8);

const platformMaterial = new THREE.MeshStandardMaterial({
  color: '#a7d9b4',
  roughness: 0.8
});

const platform = new THREE.Mesh(platformGeometry, platformMaterial);

platform.position.y = 0.25;
platform.castShadow = true;
platform.receiveShadow = true;

scene.add(platform);

// 8. Add decorative rocks
for (let i = 0; i < 12; i++) {
  const rockGeometry = new THREE.DodecahedronGeometry(0.25);

  const rockMaterial = new THREE.MeshStandardMaterial({
    color: '#718c83'
  });

  const rock = new THREE.Mesh(rockGeometry, rockMaterial);

  const angle = (i / 12) * Math.PI * 2;

  rock.position.set(
    Math.cos(angle) * 3.2,
    0.5,
    Math.sin(angle) * 3.2
  );

  rock.rotation.set(Math.random(), Math.random(), Math.random());
  rock.castShadow = true;

  scene.add(rock);
}

// 9. Animation loop
function animate() {
  requestAnimationFrame(animate);

  renderer.render(scene, camera);
}

animate();

// 10. Handle browser resizing
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});
