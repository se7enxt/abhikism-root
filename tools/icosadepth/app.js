const {
  useState,
  useEffect,
  useRef
} = React;
const BASE_RESOLUTION = 100;
const DEPTH_SCALE = 15;
const SPHERICAL_WEIGHT = 0.6;
function App() {
  const mountRef = useRef(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasModel, setHasModel] = useState(false);
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [resolutionMultiplier, setResolutionMultiplier] = useState(8);
  const [imageSrc, setImageSrc] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDensityExpanded, setIsDensityExpanded] = useState(true);
  const [isControlsExpanded, setIsControlsExpanded] = useState(true);
  const DEFAULT_AMBIENT = 0.6;
  const DEFAULT_MAIN = 0.8;
  const DEFAULT_FILL = 0.5;
  const [ambientIntensity, setAmbientIntensity] = useState(DEFAULT_AMBIENT);
  const [mainLightIntensity, setMainLightIntensity] = useState(DEFAULT_MAIN);
  const [fillLightIntensity, setFillLightIntensity] = useState(DEFAULT_FILL);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const meshRef = useRef(null);
  const skeletonRef = useRef(null);
  const controlsRef = useRef(null);
  const ambientLightRef = useRef(null);
  const mainLightRef = useRef(null);
  const fillLightRef = useRef(null);
  const isResettingCamera = useRef(false);
  const resetTargetPos = new THREE.Vector3(0, 0, 80);
  const resetTargetLook = new THREE.Vector3(0, 0, 0);
  useEffect(() => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0f172a');
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 80);
    cameraRef.current = camera;
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;
    const ambientLight = new THREE.AmbientLight(0xffffff, ambientIntensity);
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;
    const dirLight = new THREE.DirectionalLight(0xffffff, mainLightIntensity);
    dirLight.position.set(50, 50, 50);
    scene.add(dirLight);
    mainLightRef.current = dirLight;
    const dirLight2 = new THREE.DirectionalLight(0x93c5fd, fillLightIntensity);
    dirLight2.position.set(-50, -20, 20);
    scene.add(dirLight2);
    fillLightRef.current = dirLight2;
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.5;
    controlsRef.current = controls;
    controls.addEventListener('change', () => {
      if (!isResettingCamera.current) {
        const angleReadout = document.getElementById('camera-angle-readout');
        if (angleReadout) {
          let angleDeg = (controls.getAzimuthalAngle() * (180 / Math.PI)).toFixed(0);
          angleReadout.innerText = `Yaw: ${angleDeg}°`;
        }
      }
    });
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (isResettingCamera.current) {
        camera.position.lerp(resetTargetPos, 0.08);
        controls.target.lerp(resetTargetLook, 0.08);
        if (camera.position.distanceTo(resetTargetPos) < 0.1) {
          camera.position.copy(resetTargetPos);
          controls.target.copy(resetTargetLook);
          isResettingCamera.current = false;
          controls.enabled = true;
          const angleReadout = document.getElementById('camera-angle-readout');
          if (angleReadout) angleReadout.innerText = `Yaw: 0°`;
        }
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = isAutoRotate;
    }
  }, [isAutoRotate]);
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);
  useEffect(() => {
    if (ambientLightRef.current) ambientLightRef.current.intensity = ambientIntensity;
  }, [ambientIntensity]);
  useEffect(() => {
    if (mainLightRef.current) mainLightRef.current.intensity = mainLightIntensity;
  }, [mainLightIntensity]);
  useEffect(() => {
    if (fillLightRef.current) fillLightRef.current.intensity = fillLightIntensity;
  }, [fillLightIntensity]);
  useEffect(() => {
    if (!imageSrc) return;
    setIsProcessing(true);
    setTimeout(() => {
      const img = new Image();
      img.onload = () => {
        const maxRes = BASE_RESOLUTION * resolutionMultiplier;
        processImageData(img, maxRes);
      };
      img.src = imageSrc;
    }, 50);
  }, [imageSrc, resolutionMultiplier]);
  const handleImageUpload = e => {
    const file = e.target.files[0];
    if (!file) return;
    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = event => setImageSrc(event.target.result);
    reader.readAsDataURL(file);
  };
  const processImageData = (img, maxResolution) => {
    let width = img.width;
    let height = img.height;
    const aspect = width / height;
    if (width > height && width > maxResolution) {
      width = maxResolution;
      height = Math.round(width / aspect);
    } else if (height > maxResolution) {
      height = maxResolution;
      width = Math.round(height * aspect);
    }
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);
    build3DModel(ctx.getImageData(0, 0, width, height).data, width, height);
  };
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(err => console.log(err));else document.exitFullscreen();
  };
  const resetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      setIsAutoRotate(false);
      controlsRef.current.enabled = false;
      isResettingCamera.current = true;
    }
  };
  const build3DModel = (pixels, width, height) => {
    const scene = sceneRef.current;
    if (meshRef.current) scene.remove(meshRef.current);
    if (skeletonRef.current) skeletonRef.current.dispose();
    const planeWidth = 40;
    const planeHeight = planeWidth * (height / width);
    const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight, width - 1, height - 1);
    const vertices = geometry.attributes.position.array;
    const centerX = width / 2;
    const centerY = height / 2;
    const maxDist = Math.sqrt(centerX * centerX + centerY * centerY);
    const validInstances = [];
    for (let i = 0; i < vertices.length; i += 3) {
      const vertexIndex = i / 3;
      const x = vertexIndex % width;
      const y = Math.floor(vertexIndex / width);
      const pixelIndex = vertexIndex * 4;
      const r = pixels[pixelIndex];
      const g = pixels[pixelIndex + 1];
      const b = pixels[pixelIndex + 2];
      const a = pixels[pixelIndex + 3];
      if (a > 10) {
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const distFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
        const normalizedDist = 1 - distFromCenter / maxDist;
        const zDepth = (luminance * (1 - SPHERICAL_WEIGHT) + normalizedDist * SPHERICAL_WEIGHT) * DEPTH_SCALE;
        vertices[i + 2] = zDepth;
        validInstances.push({
          vertexIndex: vertexIndex,
          color: new THREE.Color(r / 255, g / 255, b / 255)
        });
      } else {
        vertices[i + 2] = 0;
      }
    }
    geometry.computeVertexNormals();
    skeletonRef.current = geometry;
    const gridSpacing = planeWidth / width;
    const radius = gridSpacing / 2 * 1.5;
    const icosaGeometry = new THREE.IcosahedronGeometry(radius, 0);
    const material = new THREE.MeshStandardMaterial({
      roughness: 0.4,
      metalness: 0.1
    });
    const instancedMesh = new THREE.InstancedMesh(icosaGeometry, material, validInstances.length);
    const dummy = new THREE.Object3D();
    const v3Pos = new THREE.Vector3();
    const v3Normal = new THREE.Vector3();
    validInstances.forEach((instance, i) => {
      v3Pos.fromBufferAttribute(geometry.attributes.position, instance.vertexIndex);
      v3Normal.fromBufferAttribute(geometry.attributes.normal, instance.vertexIndex);
      dummy.position.copy(v3Pos);
      dummy.lookAt(v3Pos.clone().add(v3Normal));
      dummy.updateMatrix();
      instancedMesh.setMatrixAt(i, dummy.matrix);
      instancedMesh.setColorAt(i, instance.color);
    });
    instancedMesh.instanceMatrix.needsUpdate = true;
    if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;
    instancedMesh.position.set(0, 0, -DEPTH_SCALE / 2);
    scene.add(instancedMesh);
    meshRef.current = instancedMesh;
    setHasModel(true);
    setIsProcessing(false);
  };
  return React.createElement("div", {
    className: "w-full h-screen font-sans"
  }, React.createElement("div", {
    id: "canvas-container",
    ref: mountRef
  }), React.createElement("div", {
    className: "ui-layer flex flex-col h-full justify-between p-6"
  }, React.createElement("header", {
    className: "flex justify-between items-start"
  }, React.createElement("div", null, React.createElement("h1", {
    className: "text-3xl font-bold tracking-tighter text-white drop-shadow-md"
  }, "IcosaDepth ", React.createElement("span", {
    className: "text-blue-400"
  }, "v1.9")), React.createElement("p", {
    className: "text-slate-400 text-sm mt-1 max-w-sm"
  }, "Physics & Topology Aligned. Upload a transparent PNG to generate a continuous 3D surface."), React.createElement("div", {
    className: "mt-4 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-lg pointer-events-auto w-max overflow-hidden transition-all duration-300"
  }, React.createElement("div", {
    className: "flex items-center justify-between p-2 px-3 cursor-pointer hover:bg-slate-800 transition-colors",
    onClick: () => setIsDensityExpanded(!isDensityExpanded)
  }, React.createElement("span", {
    className: "text-[10px] text-slate-400 font-bold uppercase tracking-wider"
  }, "Voxel Density"), React.createElement("svg", {
    className: `w-4 h-4 text-slate-500 transform transition-transform ${isDensityExpanded ? 'rotate-180' : ''}`,
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M19 9l-7 7-7-7"
  }))), React.createElement("div", {
    className: `collapsible-content flex items-center gap-1.5 px-3 ${isDensityExpanded ? 'expanded pb-2' : 'collapsed'}`
  }, [0.25, 0.5, 1, 2, 4, 8, 16].map(mult => React.createElement("button", {
    key: mult,
    onClick: () => setResolutionMultiplier(mult),
    disabled: isProcessing || !imageSrc,
    className: `px-2 py-1 text-xs font-bold rounded transition-colors ${resolutionMultiplier === mult ? 'bg-blue-600 text-white shadow' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'} disabled:opacity-50 disabled:cursor-not-allowed`
  }, mult, "x"))))), React.createElement("div", {
    className: "flex gap-3 pointer-events-auto"
  }, React.createElement("label", {
    className: "cursor-pointer bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg flex items-center gap-2"
  }, isProcessing ? 'Processing...' : 'Upload Base Image', React.createElement("input", {
    type: "file",
    accept: "image/png, image/jpeg",
    className: "hidden",
    onChange: handleImageUpload,
    disabled: isProcessing
  })), React.createElement("button", {
    onClick: toggleFullscreen,
    title: isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen",
    className: "bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2.5 rounded-lg transition-colors shadow-lg flex items-center justify-center border border-slate-700"
  }, isFullscreen ? React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"
  })) : React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
  }))))), hasModel && React.createElement("div", {
    className: "bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-xl max-w-sm pointer-events-auto overflow-hidden transition-all duration-300"
  }, React.createElement("div", {
    className: "flex justify-between items-center p-4 cursor-pointer hover:bg-slate-800 transition-colors",
    onClick: () => setIsControlsExpanded(!isControlsExpanded)
  }, React.createElement("h3", {
    className: "text-sm font-semibold text-slate-300 uppercase tracking-wider"
  }, "Controls"), React.createElement("div", {
    className: "flex items-center gap-3"
  }, React.createElement("svg", {
    className: `w-4 h-4 text-slate-500 transform transition-transform ${isControlsExpanded ? 'rotate-180' : ''}`,
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24"
  }, React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
    d: "M19 9l-7 7-7-7"
  })))), React.createElement("div", {
    className: `collapsible-content px-4 ${isControlsExpanded ? 'expanded pb-4' : 'collapsed'}`
  }, React.createElement("div", {
    className: "flex items-center gap-2 mb-3"
  }, React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      resetCamera();
    },
    title: "Reset Camera to Head-On",
    className: "text-slate-400 hover:text-white transition-colors p-1 bg-slate-800 rounded border border-slate-700"
  }, React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
  }), React.createElement("path", {
    d: "M3 3v5h5"
  }))), React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      setIsAutoRotate(!isAutoRotate);
    },
    className: `text-[10px] uppercase font-bold tracking-wider px-2 py-1.5 rounded transition-colors border ${isAutoRotate ? 'bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/30' : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'}`
  }, isAutoRotate ? 'Auto-Spin: ON' : 'Auto-Spin: OFF'), React.createElement("span", {
    id: "camera-angle-readout",
    className: "text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded w-20 text-center"
  }, "Yaw: 0\xB0")), React.createElement("ul", {
    className: "text-sm text-slate-400 space-y-1 mb-4"
  }, React.createElement("li", null, React.createElement("span", {
    className: "text-blue-400 font-bold"
  }, "Left Click + Drag:"), " Orbit/Rotate"), React.createElement("li", null, React.createElement("span", {
    className: "text-blue-400 font-bold"
  }, "Scroll:"), " Zoom in/out"), React.createElement("li", null, React.createElement("span", {
    className: "text-blue-400 font-bold"
  }, "Right Click + Drag:"), " Pan")), React.createElement("div", {
    className: "pt-3 border-t border-slate-700"
  }, React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, React.createElement("h3", {
    className: "text-sm font-semibold text-slate-300 uppercase tracking-wider"
  }, "Light Systems"), React.createElement("span", {
    className: "text-[9px] text-slate-500 uppercase font-bold"
  }, "(Double-click to reset)")), React.createElement("div", {
    className: "space-y-4"
  }, React.createElement("div", {
    className: "flex flex-col gap-1.5",
    onDoubleClick: () => setAmbientIntensity(DEFAULT_AMBIENT)
  }, React.createElement("div", {
    className: "flex justify-between text-xs text-slate-400 font-medium"
  }, React.createElement("span", null, "Ambient Output"), React.createElement("span", null, ambientIntensity.toFixed(2))), React.createElement("input", {
    type: "range",
    min: "0",
    max: "2",
    step: "0.05",
    value: ambientIntensity,
    onChange: e => setAmbientIntensity(parseFloat(e.target.value)),
    className: "w-full accent-slate-400 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
  })), React.createElement("div", {
    className: "flex flex-col gap-1.5",
    onDoubleClick: () => setMainLightIntensity(DEFAULT_MAIN)
  }, React.createElement("div", {
    className: "flex justify-between text-xs text-slate-400 font-medium"
  }, React.createElement("span", null, "Main Source (White)"), React.createElement("span", null, mainLightIntensity.toFixed(2))), React.createElement("input", {
    type: "range",
    min: "0",
    max: "3",
    step: "0.1",
    value: mainLightIntensity,
    onChange: e => setMainLightIntensity(parseFloat(e.target.value)),
    className: "w-full accent-white h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
  })), React.createElement("div", {
    className: "flex flex-col gap-1.5",
    onDoubleClick: () => setFillLightIntensity(DEFAULT_FILL)
  }, React.createElement("div", {
    className: "flex justify-between text-xs text-slate-400 font-medium"
  }, React.createElement("span", null, "Fill Source (Blue)"), React.createElement("span", null, fillLightIntensity.toFixed(2))), React.createElement("input", {
    type: "range",
    min: "0",
    max: "3",
    step: "0.1",
    value: fillLightIntensity,
    onChange: e => setFillLightIntensity(parseFloat(e.target.value)),
    className: "w-full accent-blue-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
  }))))))));
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App, null));
