const canvas = document.getElementById('earth');
const rect = canvas.getBoundingClientRect();

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  rect.width / rect.height,
  0.1,
  400
);
camera.position.z = 2.5;
// Renderer (TRANSPARENT)
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true
});
renderer.setSize(rect.width, rect.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);

// Light
const light = new THREE.DirectionalLight(0xffffff, 1.0);
light.position.set(5, 3, 5);
scene.add(light);

// Texture
const loader = new THREE.TextureLoader();

const earthMaterial = new THREE.MeshStandardMaterial({
  map: loader.load(
    'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg'
  ),
  emissiveMap: loader.load(
    'https://threejs.org/examples/textures/planets/earth_lights_2048.png'
  ),
  emissiveIntensity: 0.1
});

const earth = new THREE.Mesh(
  new THREE.SphereGeometry(1, 64, 64),
  earthMaterial
);
scene.add(earth);


// Animate
function animate() {
  requestAnimationFrame(animate);
  earth.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener('resize', () => {
  const rect = canvas.getBoundingClientRect();
  renderer.setSize(rect.width, rect.height);
  camera.aspect = rect.width / rect.height;
  camera.updateProjectionMatrix();
});


const atmosphere = new THREE.Mesh(
  new THREE.SphereGeometry(1.05, 64, 64),
  new THREE.MeshBasicMaterial({
    color: 0x00ffff,      // cyan
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide
  })
);

// scale để tạo blur mềm
atmosphere.scale.set(0.12, 0.15, 0.15);

const earthGroup = new THREE.Group();
scene.add(earthGroup);
earthGroup.add(earth);
earthGroup.add(atmosphere);
earthGroup.rotation.z = THREE.MathUtils.degToRad(16);



scene.add(atmosphere);

// Sun
const sunLight = new THREE.DirectionalLight(0xffffff, 0);
sunLight.position.set(5, 5, 5);
scene.add(sunLight);

// Fill light
const hemiLight = new THREE.HemisphereLight(
  0x98caff,
  0x0b1026,
 -0.1
);
scene.add(hemiLight);

// Material
earth.material.roughness = 1;
earth.material.metalness = 0;


const textElement = document.querySelector(".typing");
const words = ["Web Developer", "Designer"]; // Danh sách các từ bạn muốn hiển thị
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
    const currentWord = words[wordIndex];
    const currentChars = currentWord.substring(0, charIndex);
    
    textElement.textContent = currentChars;

    let typeSpeed = 150; // Tốc độ gõ (càng nhỏ càng nhanh)

    if (isDeleting) {
        charIndex--;
        typeSpeed = 100; // Tốc độ xóa
    } else {
        charIndex++;
    }

    // Nếu đã gõ xong từ hiện tại
    if (!isDeleting && charIndex === currentWord.length + 1) {
        isDeleting = true;
        typeSpeed = 2000; // Thời gian chờ trước khi bắt đầu xóa
    } 
    // Nếu đã xóa xong từ hiện tại
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex++; // Chuyển sang từ tiếp theo
        typeSpeed = 500; // Thời gian chờ trước khi gõ từ mới
    }

    // Lặp lại vòng danh sách từ
    if (wordIndex === words.length) {
        wordIndex = 0;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Bắt đầu chạy hiệu ứng
document.addEventListener('DOMContentLoaded', typeEffect);



