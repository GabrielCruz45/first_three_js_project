import './style.css'
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// You'll always need three objects to start
// A scene, a camera and a renderer


//                                              --THREE MAIN COMPONENTS--




// A container that holds all the objects, cameras and lights
const scene = new THREE.Scene();


// this type of camera mimicks what human eyballs can see
// first argument -> Field of View
// second argument -> Aspect Ratio
// third argument -> View Frustrum
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
// three.js has a lot of types of cameras


const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
});

renderer.setPixelRatio( window.devicePixelRatio );
renderer.setSize( window.innerWidth, window.innerHeight );

camera.position.setZ(30);


// finally, render the three main objects; PUN VERY INTENDED
renderer.render( scene, camera )





//                                                  --OBJECT--


// Three basic steps when creating an object

// 1. Geometry -> the x, y, z points that make up the shape; three.js has a lot of built-in shapes
const geometry = new THREE.TorusGeometry(10, 3, 16, 100);

// 2. Material -> the wrapping paper for an object
const material = new THREE.MeshStandardMaterial( {color: 0xFF6347} ); // three.js has a lot of materials and you can write your own custom shader

// 3. Mesh -> using both the geometry and the material
const torus = new THREE.Mesh( geometry, material );


// to add the object to the scene 
scene.add(torus);


//                                                  --LIGHTING--
const pointLight = new THREE.PointLight(0xffffff);
// position the light in the scene
pointLight.position.set(20, 20, 0);
pointLight.intensity = 1000;
pointLight.distance = 0;

const ambientLight = new THREE.AmbientLight(0xffffff);

// add it to the scene like any other object
scene.add(pointLight);

// to view the lights
const lightHelper = new THREE.PointLightHelper(pointLight);
const gridHelper = new THREE.GridHelper(200, 50);
scene.add(lightHelper, gridHelper);


function addStar() {
    const geometry = new THREE.SphereGeometry(0.25, 24, 24);
    const material = new THREE.MeshStandardMaterial ({ color: 0xffffff } );
    const star = new THREE.Mesh( geometry, material );
    
    const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread( 100 ));
    
    star.position.set(x, y, z);
    scene.add(star);
};

Array(200).fill().forEach(addStar);


//                                                  --BACKGROUND--
// load the background image; there's a feature that tells you when a static file is still loading
const spaceTexture = new THREE.TextureLoader().load('./assets/space.jpg')
scene.background = spaceTexture;



//                                                  --TEXTURE MAPPING--
const jeffTexture = new THREE.TextureLoader().load('./assets/jeff.png');
const jeff = new THREE.Mesh(
    new THREE.BoxGeometry(3, 3, 3),
    new THREE.MeshBasicMaterial( {map: jeffTexture})
);


const moonTexture = new THREE.TextureLoader().load('./assets/moon.jpg');
const normalTexture = new THREE.TextureLoader().load('./assets/normal.jpg')

const moon = new THREE.Mesh(
    new THREE.SphereGeometry(3, 32, 32),
    new THREE.MeshStandardMaterial({
        map: moonTexture,
        map: normalTexture
    })
);


scene.add(jeff, moon);

moon.position.z = 30; // both lines do the same thing with different synxtax
moon.position.setX(-10); // setter syntax





//                                                  --SCROLL WEBSITE MOVEMENT/AUTOMATIONS--
// 
function moveCamera() {
    // gets current user position
    const t = document.body.getBoundingClientRect().top;

    // from here you can create all the automations you want!!

    // rotate moon
    moon.rotation.x += 0.05;
    moon.rotation.y += 0.075;
    moon.rotation.z += 0.05;
    // rotate cube
    jeff.rotation.y += 0.01;
    jeff.rotation.z += 0.01;


    // change the position of the camera itself
    camera.position.z = t * -0.01;
    camera.position.x = t * -0.0002;
    camera.position.y = t * -0.0002;
};

document.body.onscroll = moveCamera








// add
const controls = new OrbitControls(camera, renderer.domElement)


// to see it you need to rerender the scene
// renderer.render(scene, camera);

// in order to not call the rendering function over and over again, 
// we write a recursive function that calls the rendering method
function animate() {
    requestAnimationFrame( animate );

    // every shape that we create has different properties like rotation, position and scale
    torus.rotation.x += 0.01;
    torus.rotation.y += 0.005;
    torus.rotation.z += 0.01;

    renderer.render( scene, camera )
};

animate();
