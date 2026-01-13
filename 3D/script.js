
// script.js
//import * as THREE from './three/three.js-master/build/three.module.js';
import * as THREE from './three.module.min.js';
// Scene objects Camera Renderer Geometry Material Mesh


//Scene
const scene = new THREE.Scene();

//Group

const group = new THREE.Group();
//scene.add(group);

//Mesh
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: '#247c3e' });

const mesh = new THREE.Mesh(geometry, material);
mesh.position.z = 1;
//scene.add(mesh);

//MeshTwo
const geometryTwo = new THREE.BoxGeometry(1, 1, 1);
const materialTwo = new THREE.MeshBasicMaterial({ color: '#aa8484' });
const meshTwo = new THREE.Mesh(geometryTwo, materialTwo);
meshTwo.position.y = 2;
//scene.add(meshTwo);

group.add(mesh, meshTwo);
group.position.x = 1;

scene.add(group);

//Camera

const aspect={
    width:window.innerWidth,
    height:window.innerHeight
}
const camera = new THREE.PerspectiveCamera(75,aspect.width/aspect.height)//, 1 ,1000);
camera.position.z = 5;
camera.position.x = 1;
camera.position.y = 1;
//camera.lookAt(mesh.position);

scene.add(camera);

//renderer
const canvas=document.querySelector('.draw'); //select the canvas element
const renderer = new THREE.WebGLRenderer({canvas}); //add the canvas to the renderer
renderer.setSize(aspect.width, aspect.height); //renderer size
renderer.setClearColor('black'); //background color
renderer.render(scene, camera); //display the scene through the camera
