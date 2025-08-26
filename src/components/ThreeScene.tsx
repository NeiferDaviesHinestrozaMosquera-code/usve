'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeSceneProps {
  className?: string;
  vehicleType?: 'sedan' | 'suv' | 'sports' | 'truck';
}

const ThreeScene = ({ className = '', vehicleType = 'sedan' }: ThreeSceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Configuración de la escena
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);
    scene.fog = new THREE.Fog(0xf8fafc, 10, 50);
    sceneRef.current = scene;

    // Configuración de la cámara
    const camera = new THREE.PerspectiveCamera(
      45,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(8, 4, 8);
    camera.lookAt(0, 0, 0);

    // Configuración del renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Crear geometría de coche más realista
    const carGroup = new THREE.Group();

    // Materiales mejorados
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x88ccff,
      metalness: 0,
      roughness: 0,
      transmission: 0.9,
      transparent: true,
      opacity: 0.3,
    });

    const wheelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x2a2a2a,
      metalness: 0.8,
      roughness: 0.2,
    });

    const rimMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xcccccc,
      metalness: 1.0,
      roughness: 0.1,
    });

    // Carrocería principal (más detallada)
    const bodyGeometry = new THREE.BoxGeometry(4, 1.2, 8);
    // Redondear esquinas
    bodyGeometry.parameters = { ...bodyGeometry.parameters };
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.6;
    body.castShadow = true;
    body.receiveShadow = true;
    carGroup.add(body);

    // Capó
    const hoodGeometry = new THREE.BoxGeometry(3.8, 0.3, 2.5);
    const hood = new THREE.Mesh(hoodGeometry, bodyMaterial);
    hood.position.set(0, 1.35, 2.5);
    hood.castShadow = true;
    carGroup.add(hood);

    // Techo
    const roofGeometry = new THREE.BoxGeometry(3.6, 1.0, 4);
    const roof = new THREE.Mesh(roofGeometry, bodyMaterial);
    roof.position.y = 1.8;
    roof.position.z = -0.5;
    roof.castShadow = true;
    carGroup.add(roof);

    // Ventanas
    const frontWindowGeometry = new THREE.PlaneGeometry(3.4, 0.8);
    const frontWindow = new THREE.Mesh(frontWindowGeometry, glassMaterial);
    frontWindow.position.set(0, 1.8, 1.51);
    frontWindow.rotation.x = -0.1;
    carGroup.add(frontWindow);

    const rearWindowGeometry = new THREE.PlaneGeometry(3.4, 0.8);
    const rearWindow = new THREE.Mesh(rearWindowGeometry, glassMaterial);
    rearWindow.position.set(0, 1.8, -2.51);
    rearWindow.rotation.x = 0.1;
    carGroup.add(rearWindow);

    // Ventanas laterales
    const sideWindowGeometry = new THREE.PlaneGeometry(3, 0.8);
    const leftWindow = new THREE.Mesh(sideWindowGeometry, glassMaterial);
    leftWindow.position.set(-1.81, 1.8, -0.5);
    leftWindow.rotation.y = Math.PI / 2;
    carGroup.add(leftWindow);

    const rightWindow = new THREE.Mesh(sideWindowGeometry, glassMaterial);
    rightWindow.position.set(1.81, 1.8, -0.5);
    rightWindow.rotation.y = -Math.PI / 2;
    carGroup.add(rightWindow);

    // Ruedas más detalladas
    const wheelGroup1 = new THREE.Group();
    const wheelGroup2 = new THREE.Group();
    const wheelGroup3 = new THREE.Group();
    const wheelGroup4 = new THREE.Group();

    // Neumático
    const tireGeometry = new THREE.CylinderGeometry(0.6, 0.6, 0.4, 32);
    const tire1 = new THREE.Mesh(tireGeometry, wheelMaterial);
    tire1.rotation.z = Math.PI / 2;
    wheelGroup1.add(tire1);

    // Llanta
    const rimGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.45, 32);
    const rim1 = new THREE.Mesh(rimGeometry, rimMaterial);
    rim1.rotation.z = Math.PI / 2;
    wheelGroup1.add(rim1);

    // Radios de la llanta
    for (let i = 0; i < 5; i++) {
      const spokeGeometry = new THREE.BoxGeometry(0.05, 0.6, 0.1);
      const spoke = new THREE.Mesh(spokeGeometry, rimMaterial);
      spoke.position.x = 0.2;
      spoke.rotation.z = (i * Math.PI * 2) / 5;
      rim1.add(spoke);
    }

    // Clonar ruedas
    wheelGroup2.copy(wheelGroup1);
    wheelGroup3.copy(wheelGroup1);
    wheelGroup4.copy(wheelGroup1);

    // Posicionar ruedas
    wheelGroup1.position.set(-2.2, -0.2, 2.5);
    wheelGroup2.position.set(2.2, -0.2, 2.5);
    wheelGroup3.position.set(-2.2, -0.2, -2.5);
    wheelGroup4.position.set(2.2, -0.2, -2.5);

    carGroup.add(wheelGroup1, wheelGroup2, wheelGroup3, wheelGroup4);

    // Faros delanteros más realistas
    const headlightGeometry = new THREE.SphereGeometry(0.3, 16, 16);
    const headlightMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.5,
      metalness: 0,
      roughness: 0,
      transmission: 0.8,
      transparent: true,
    });

    const headlight1 = new THREE.Mesh(headlightGeometry, headlightMaterial);
    headlight1.position.set(-1.2, 0.6, 4.1);
    carGroup.add(headlight1);

    const headlight2 = new THREE.Mesh(headlightGeometry, headlightMaterial);
    headlight2.position.set(1.2, 0.6, 4.1);
    carGroup.add(headlight2);

    // Luces traseras
    const taillightMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xff0000,
      emissive: 0xff0000,
      emissiveIntensity: 0.3,
      metalness: 0,
      roughness: 0.1,
    });

    const taillight1 = new THREE.Mesh(headlightGeometry, taillightMaterial);
    taillight1.position.set(-1.2, 0.6, -4.1);
    carGroup.add(taillight1);

    const taillight2 = new THREE.Mesh(headlightGeometry, taillightMaterial);
    taillight2.position.set(1.2, 0.6, -4.1);
    carGroup.add(taillight2);

    // Parrilla frontal
    const grilleGeometry = new THREE.BoxGeometry(2.5, 0.6, 0.1);
    const grilleMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1a1a1a,
      metalness: 0.8,
      roughness: 0.3,
    });
    const grille = new THREE.Mesh(grilleGeometry, grilleMaterial);
    grille.position.set(0, 0.6, 4.05);
    carGroup.add(grille);

    // Espejos retrovisores
    const mirrorGeometry = new THREE.BoxGeometry(0.2, 0.15, 0.3);
    const mirrorMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x333333,
      metalness: 0.9,
      roughness: 0.1,
    });

    const leftMirror = new THREE.Mesh(mirrorGeometry, mirrorMaterial);
    leftMirror.position.set(-2.1, 1.4, 1);
    carGroup.add(leftMirror);

    const rightMirror = new THREE.Mesh(mirrorGeometry, mirrorMaterial);
    rightMirror.position.set(2.1, 1.4, 1);
    carGroup.add(rightMirror);

    scene.add(carGroup);

    // Suelo con reflejo
    const floorGeometry = new THREE.PlaneGeometry(50, 50);
    const floorMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9,
      metalness: 0.1,
      roughness: 0.8,
      reflectivity: 0.2,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.8;
    floor.receiveShadow = true;
    scene.add(floor);

    // Iluminación mejorada
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -20;
    directionalLight.shadow.camera.right = 20;
    directionalLight.shadow.camera.top = 20;
    directionalLight.shadow.camera.bottom = -20;
    scene.add(directionalLight);

    // Luz de relleno
    const fillLight = new THREE.DirectionalLight(0x60a5fa, 0.3);
    fillLight.position.set(-5, 5, -5);
    scene.add(fillLight);

    // Luz de ambiente azul
    const blueLight = new THREE.PointLight(0x3b82f6, 0.5, 20);
    blueLight.position.set(0, 8, 0);
    scene.add(blueLight);

    // Partículas flotantes mejoradas
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 150;
    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 30;
      posArray[i + 1] = Math.random() * 15;
      posArray[i + 2] = (Math.random() - 0.5) * 30;

      // Colores azules variados
      colorArray[i] = 0.2 + Math.random() * 0.3;     // R
      colorArray[i + 1] = 0.5 + Math.random() * 0.3; // G
      colorArray[i + 2] = 0.8 + Math.random() * 0.2; // B
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Variables de animación
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    // Animación
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      // Rotación suave del coche
      targetRotationY += 0.005;
      carGroup.rotation.y += (targetRotationY - carGroup.rotation.y) * 0.05;
      carGroup.rotation.x += (targetRotationX - carGroup.rotation.x) * 0.05;

      // Movimiento sutil arriba y abajo
      carGroup.position.y = Math.sin(Date.now() * 0.001) * 0.1;

      // Animar ruedas
      wheelGroup1.rotation.x += 0.05;
      wheelGroup2.rotation.x += 0.05;
      wheelGroup3.rotation.x += 0.05;
      wheelGroup4.rotation.x += 0.05;

      // Efecto de respiración en las luces
      const time = Date.now() * 0.003;
      headlight1.material.emissiveIntensity = 0.5 + Math.sin(time) * 0.2;
      headlight2.material.emissiveIntensity = 0.5 + Math.sin(time) * 0.2;
      taillight1.material.emissiveIntensity = 0.3 + Math.sin(time * 1.5) * 0.1;
      taillight2.material.emissiveIntensity = 0.3 + Math.sin(time * 1.5) * 0.1;

      // Animar partículas
      particlesMesh.rotation.y += 0.001;
      const positions = particlesMesh.geometry.attributes.position.array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += Math.sin(time + i) * 0.01;
      }
      particlesMesh.geometry.attributes.position.needsUpdate = true;

      // Interacción con mouse
      carGroup.rotation.y += (mouseX * 0.5 - carGroup.rotation.y) * 0.05;
      carGroup.rotation.x += (mouseY * 0.3 - carGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Manejo de redimensionamiento
    const handleResize = () => {
      if (!mountRef.current) return;
      
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Interacción con el mouse mejorada
    const handleMouseMove = (event: MouseEvent) => {
      if (!mountRef.current) return;
      
      const rect = mountRef.current.getBoundingClientRect();
      mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    mountRef.current.addEventListener('mousemove', handleMouseMove);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current) {
        mountRef.current.removeEventListener('mousemove', handleMouseMove);
      }
      
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      
      if (rendererRef.current && mountRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
      
      if (sceneRef.current) {
        sceneRef.current.clear();
      }
    };
  }, [vehicleType]);

  return (
    <div 
      ref={mountRef} 
      className={`w-full h-full ${className}`}
      style={{ minHeight: '400px' }}
    />
  );
};

export default ThreeScene;

