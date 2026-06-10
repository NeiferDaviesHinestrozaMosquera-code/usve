import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeSceneProps {
  className?: string;
  vehicleType?: 'sedan' | 'suv' | 'sports' | 'truck';
}

const ThreeScene = ({ className = '', vehicleType = 'sedans' as any }: ThreeSceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Configuración de la escena (Slate dark palette matches modern design language)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f1d);
    scene.fog = new THREE.FogExp2(0x0a0f1d, 0.03);
    sceneRef.current = scene;

    // Configuración de la cámara
    const camera = new THREE.PerspectiveCamera(
      45,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(7, 3.5, 7);
    camera.lookAt(0, 0.3, 0);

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
    renderer.toneMappingExposure = 1.3;
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Crear geometría de coche con materiales físicos mejorados
    const carGroup = new THREE.Group();

    // Materiales premium del coche
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: vehicleType === 'sports' ? 0xef4444 : 0x3b82f6,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.9,
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x88ccff,
      metalness: 0,
      roughness: 0,
      transmission: 0.9,
      transparent: true,
      opacity: 0.4,
    });

    const wheelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111111,
      metalness: 0.2,
      roughness: 0.8,
    });

    const rimMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 1.0,
      roughness: 0.1,
    });

    // Carrocería principal
    const bodyGeometry = new THREE.BoxGeometry(3.6, 0.8, 1.8);
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    carGroup.add(body);

    // Capó / Delantera
    const hoodGeometry = new THREE.BoxGeometry(1.2, 0.5, 1.76);
    const hood = new THREE.Mesh(hoodGeometry, bodyMaterial);
    hood.position.set(1.2, 0.35, 0);
    hood.castShadow = true;
    carGroup.add(hood);

    // Techo de cabina cabina
    const roofGeometry = new THREE.BoxGeometry(1.8, 0.7, 1.6);
    const roof = new THREE.Mesh(roofGeometry, bodyMaterial);
    roof.position.set(-0.3, 1.1, 0);
    roof.castShadow = true;
    carGroup.add(roof);

    // Parabrisas / Ventanas
    const windshieldGeometry = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      0.6, 0.75, 0.75, // Top Right
      0.6, 0.75,-0.75, // Top Left
      1.15, 0.45, 0.78, // Bottom Right
      1.15, 0.45,-0.78, // Bottom Left
    ]);
    const indices = [
      0, 1, 2,
      1, 3, 2
    ];
    windshieldGeometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    windshieldGeometry.setIndex(indices);
    windshieldGeometry.computeVertexNormals();

    const windshield = new THREE.Mesh(windshieldGeometry, glassMaterial);
    windshield.position.set(0.1, 0.4, 0);
    carGroup.add(windshield);

    // Ventanas laterales
    const sideWindowGeom = new THREE.PlaneGeometry(1.5, 0.5);
    const leftWindow = new THREE.Mesh(sideWindowGeom, glassMaterial);
    leftWindow.position.set(-0.3, 1.0, 0.81);
    carGroup.add(leftWindow);

    const rightWindow = new THREE.Mesh(sideWindowGeom, glassMaterial);
    rightWindow.position.set(-0.3, 1.0, -0.81);
    rightWindow.rotation.y = Math.PI;
    carGroup.add(rightWindow);

    // Ruedas y radios
    const tireGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.35, 32);
    const hubGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.38, 32);

    const makeWheel = (x: number, z: number) => {
      const wheel = new THREE.Group();
      wheel.position.set(x, 0.35, z);

      const tire = new THREE.Mesh(tireGeometry, wheelMaterial);
      tire.rotation.x = Math.PI / 2;
      tire.castShadow = true;
      wheel.add(tire);

      const rim = new THREE.Mesh(hubGeometry, rimMaterial);
      rim.rotation.x = Math.PI / 2;
      wheel.add(rim);

      // Radios deportistas
      for (let i = 0; i < 5; i++) {
        const spokeGeom = new THREE.BoxGeometry(0.06, 0.5, 0.04);
        const spoke = new THREE.Mesh(spokeGeom, rimMaterial);
        spoke.rotation.z = (i * Math.PI * 2) / 5;
        wheel.add(spoke);
      }

      carGroup.add(wheel);
      return wheel;
    };

    const frontLeft = makeWheel(1.1, 0.95);
    const frontRight = makeWheel(1.1, -0.95);
    const backLeft = makeWheel(-1.1, 0.95);
    const backRight = makeWheel(-1.1, -0.95);

    // Faros delanteros
    const headlightGeom = new THREE.SphereGeometry(0.14, 16, 16);
    const headlightMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.2,
      roughness: 0,
    });

    const headlightL = new THREE.Mesh(headlightGeom, headlightMat);
    headlightL.position.set(1.8, 0.45, 0.6);
    carGroup.add(headlightL);

    const headlightR = new THREE.Mesh(headlightGeom, headlightMat);
    headlightR.position.set(1.8, 0.45, -0.6);
    carGroup.add(headlightR);

    // Luces traseras LED
    const taillightMat = new THREE.MeshPhysicalMaterial({
      color: 0xef4444,
      emissive: 0xef4444,
      emissiveIntensity: 0.8,
    });

    const taillightL = new THREE.Mesh(headlightGeom, taillightMat);
    taillightL.position.set(-1.81, 0.45, 0.6);
    carGroup.add(taillightL);

    const taillightR = new THREE.Mesh(headlightGeom, taillightMat);
    taillightR.position.set(-1.81, 0.45, -0.6);
    carGroup.add(taillightR);

    // Parrilla de carreras
    const grillGeom = new THREE.BoxGeometry(0.1, 0.3, 0.8);
    const grillMat = new THREE.MeshPhysicalMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.3 });
    const grill = new THREE.Mesh(grillGeom, grillMat);
    grill.position.set(1.8, 0.3, 0);
    carGroup.add(grill);

    scene.add(carGroup);

    // Suelo asfáltico reflexivo con cuadrícula de neón azul
    const floorGeometry = new THREE.PlaneGeometry(100, 100);
    const floorMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x070b19,
      roughness: 0.3,
      metalness: 0.8,
      reflectivity: 0.9,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    // Grid de guía azul neón
    const gridHelper = new THREE.GridHelper(40, 40, 0x3b82f6, 0x1e293b);
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);

    // Iluminación cinemática
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(10, 15, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 40;
    scene.add(dirLight);

    // Focos neón para efectos de reflejo deportivo
    const neonBlue = new THREE.PointLight(0x3b82f6, 2.5, 15);
    neonBlue.position.set(3, 4, 3);
    scene.add(neonBlue);

    const neonCyan = new THREE.PointLight(0x06b6d4, 1.5, 15);
    neonCyan.position.set(-3, 3, -3);
    scene.add(neonCyan);

    // Partículas flotando en el aire (Efecto polvo cósmico / chispas)
    const pointsCount = 100;
    const pointsGeom = new THREE.BufferGeometry();
    const positionArray = new Float32Array(pointsCount * 3);

    for (let i = 0; i < pointsCount * 3; i += 3) {
      positionArray[i] = (Math.random() - 0.5) * 20;
      positionArray[i + 1] = Math.random() * 8;
      positionArray[i + 2] = (Math.random() - 0.5) * 20;
    }

    pointsGeom.setAttribute('position', new THREE.BufferAttribute(positionArray, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const floatingParticles = new THREE.Points(pointsGeom, pointsMat);
    scene.add(floatingParticles);

    // Interacciones
    let mouseX = 0;
    let mouseY = 0;
    let targetRotY = 0;
    let targetRotX = 0;

    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      // Auto rotación sutil
      targetRotY += 0.003;
      carGroup.rotation.y += (targetRotY + mouseX * 0.8 - carGroup.rotation.y) * 0.05;
      carGroup.rotation.x += (targetRotX + mouseY * 0.4 - carGroup.rotation.x) * 0.05;

      // Efecto levitación sutil del carro deportivo
      const time = Date.now() * 0.002;
      carGroup.position.y = Math.sin(time) * 0.06 + 0.05;

      // Rotación de las ruedas al "rodar"
      frontLeft.rotation.z += 0.04;
      frontRight.rotation.z += 0.04;
      backLeft.rotation.z += 0.04;
      backRight.rotation.z += 0.04;

      // Parpadeo sutil de faros
      headlightMat.emissiveIntensity = 1.2 + Math.sin(time * 3) * 0.15;

      // Partículas flotando suavemente
      floatingParticles.rotation.y += 0.0008;

      renderer.render(scene, camera);
    };

    animate();

    // Redimensionado del lienzo
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Registro de movimiento del ratón
    const handleMouseMove = (e: MouseEvent) => {
      if (!mountRef.current) return;
      const rect = mountRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseX = x;
      mouseY = y;
    };
    mountRef.current.addEventListener('mousemove', handleMouseMove);

    // Limpieza
    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current) {
        mountRef.current.removeEventListener('mousemove', handleMouseMove);
        if (renderer.domElement.parentNode === mountRef.current) {
          mountRef.current.removeChild(renderer.domElement);
        }
      }
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      renderer.dispose();
      scene.clear();
    };
  }, [vehicleType]);

  return (
    <div 
      ref={mountRef} 
      className={`w-full h-full relative cursor-grab active:cursor-grabbing ${className}`}
      style={{ minHeight: '380px' }}
    />
  );
};

export default ThreeScene;
