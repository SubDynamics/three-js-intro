import * as THREE from 'three';

const FOV_DEGREES = 75;
const NEAR_VAL = 0.1;
const FAR_VAL = 1000;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  FOV_DEGREES,
  window.innerWidth / window.innerHeight,
  NEAR_VAL,
  FAR_VAL
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: '#00FF00' });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

const CAMERA_POSITION_Z = 5;
camera.position.z = CAMERA_POSITION_Z;

function animate(time: number): void {
  const timeDeltaX = 2000;
  const timeDeltaY = 1000;
  cube.rotation.x = time / timeDeltaX;
  cube.rotation.y = time / timeDeltaY;

  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);
