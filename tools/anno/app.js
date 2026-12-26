const {
  useState,
  useRef,
  useEffect,
  useCallback
} = React;
const Download = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("path", {
  d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
}), React.createElement("polyline", {
  points: "7 10 12 15 17 10"
}), React.createElement("line", {
  x1: "12",
  y1: "15",
  x2: "12",
  y2: "3"
}));
const Trash2 = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("path", {
  d: "M3 6h18"
}), React.createElement("path", {
  d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"
}), React.createElement("path", {
  d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"
}), React.createElement("line", {
  x1: "10",
  y1: "11",
  x2: "10",
  y2: "17"
}), React.createElement("line", {
  x1: "14",
  y1: "11",
  x2: "14",
  y2: "17"
}));
const MousePointer2 = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("path", {
  d: "m4 4 7.07 17 2.51-7.39L21 11.07z"
}));
const Plus = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("line", {
  x1: "12",
  y1: "5",
  x2: "12",
  y2: "19"
}), React.createElement("line", {
  x1: "5",
  y1: "12",
  x2: "19",
  y2: "12"
}));
const ImageIcon = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("rect", {
  x: "3",
  y: "3",
  width: "18",
  height: "18",
  rx: "2",
  ry: "2"
}), React.createElement("circle", {
  cx: "8.5",
  cy: "8.5",
  r: "1.5"
}), React.createElement("polyline", {
  points: "21 15 16 10 5 21"
}));
const Undo2 = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("path", {
  d: "M9 14 4 9l5-5"
}), React.createElement("path", {
  d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"
}));
const Redo2 = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("path", {
  d: "m15 14 5-5-5-5"
}), React.createElement("path", {
  d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"
}));
const Lightbulb = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("line", {
  x1: "9",
  y1: "18",
  x2: "15",
  y2: "18"
}), React.createElement("line", {
  x1: "10",
  y1: "22",
  x2: "14",
  y2: "22"
}), React.createElement("path", {
  d: "M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"
}));
const X = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("line", {
  x1: "18",
  y1: "6",
  x2: "6",
  y2: "18"
}), React.createElement("line", {
  x1: "6",
  y1: "6",
  x2: "18",
  y2: "18"
}));
const Mail = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("rect", {
  width: "20",
  height: "16",
  x: "2",
  y: "4",
  rx: "2"
}), React.createElement("path", {
  d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
}));
const Check = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "3",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className
}, React.createElement("polyline", {
  points: "20 6 9 17 4 12"
}));
const COLORS = ['#ffffff', '#ff4444', '#eab308', '#000000', '#3b82f6', '#22c55e'];
const App = () => {
  const [image, setImage] = useState(null);
  const [imageName, setImageName] = useState('');
  const [annotations, setAnnotations] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [mode, setMode] = useState('IDLE');
  const [textInput, setTextInput] = useState('');
  const [typingState, setTypingState] = useState(null);
  const [activeColor, setActiveColor] = useState(COLORS[0]);
  const [showHelp, setShowHelp] = useState(false);
  const [showColorPalette, setShowColorPalette] = useState(false);
  const [activeThickness, setActiveThickness] = useState(3);
  const [showFooterInstructions, setShowFooterInstructions] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({
    x: 0,
    y: 0
  });
  const [canvasSize, setCanvasSize] = useState({
    width: 800,
    height: 600
  });
  const isDraggingRef = useRef(false);
  const mouseDownPosRef = useRef(null);
  const currentActionRef = useRef(null);
  const spacePressedRef = useRef(false);
  const isPanningRef = useRef(false);
  const lastPanPosRef = useRef({
    x: 0,
    y: 0
  });
  const pinchRef = useRef({
    dist: null,
    center: null
  });
  const objectUrlRef = useRef(null);
  const lastTouchDownTimeRef = useRef(0);
  const lastClickPosRef = useRef(null);
  const defaultSettingsRef = useRef({
    fontSize: 20,
    thickness: 3,
    colorIndex: 0
  });
  const settingsRef = useRef({
    ...defaultSettingsRef.current
  });
  const mainWrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);
  const MIN_ZOOM = 0.2;
  const MAX_ZOOM = 5.0;
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  useEffect(() => {
    if (!mainWrapperRef.current) return;
    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        setCanvasSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        });
      }
    });
    resizeObserver.observe(mainWrapperRef.current);
    return () => {
      resizeObserver.disconnect();
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);
  const handleFileChange = e => {
    const file = e.target.files?.[0];
    if (file) loadImage(file);
  };
  const handleDrop = e => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) loadImage(file);
  };
  const loadImage = file => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    const objectUrl = URL.createObjectURL(file);
    objectUrlRef.current = objectUrl;
    const img = new Image();
    img.onload = () => {
      setImage(img);
      setImageName(file.name.split('.')[0]);
      setAnnotations([]);
      setRedoStack([]);
      setMode('IDLE');
      currentActionRef.current = null;
      setTypingState(null);
      settingsRef.current = {
        ...defaultSettingsRef.current
      };
      setActiveColor(COLORS[defaultSettingsRef.current.colorIndex]);
      setActiveThickness(defaultSettingsRef.current.thickness);
      const containerW = mainWrapperRef.current?.clientWidth || window.innerWidth;
      const containerH = mainWrapperRef.current?.clientHeight || window.innerHeight;
      const ratio = Math.min(1, containerW / img.width, containerH / img.height);
      setZoom(ratio);
      setOffset({
        x: (containerW - img.width * ratio) / 2,
        y: (containerH - img.height * ratio) / 2
      });
    };
    img.src = objectUrl;
  };
  const getCanvasCoords = e => {
    if (!canvasRef.current) return {
      x: 0,
      y: 0
    };
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / dpr / rect.width;
    const scaleY = canvasRef.current.height / dpr / rect.height;
    let clientX = e.clientX;
    let clientY = e.clientY;
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if (e.changedTouches && e.changedTouches.length > 0) {
      clientX = e.changedTouches[0].clientX;
      clientY = e.changedTouches[0].clientY;
    }
    const canvasX = (clientX - rect.left) * scaleX;
    const canvasY = (clientY - rect.top) * scaleY;
    return {
      x: (canvasX - offset.x) / zoom,
      y: (canvasY - offset.y) / zoom
    };
  };
  const commitText = useCallback(() => {
    if (mode !== 'TYPING' || !typingState) return;
    if (!textInput.trim()) {
      if (typingState.type !== 'text_only') {
        setAnnotations(prev => [...prev, {
          type: 'arrow',
          points: typingState.points,
          thickness: typingState.thickness,
          colorIndex: typingState.colorIndex
        }]);
        setRedoStack([]);
      }
      currentActionRef.current = null;
      setTypingState(null);
      setMode('IDLE');
      setTextInput('');
      renderCanvas();
      return;
    }
    setAnnotations(prev => [...prev, {
      type: typingState.type || 'arrow',
      points: typingState.points,
      fontSize: typingState.fontSize,
      thickness: typingState.thickness,
      colorIndex: typingState.colorIndex,
      text: textInput
    }]);
    setRedoStack([]);
    currentActionRef.current = null;
    setTypingState(null);
    setMode('IDLE');
    setTextInput('');
  }, [mode, typingState, textInput]);
  const drawArrow = (ctx, start, end, thickness, color, isOutline = false) => {
    const headLength = 15 + thickness * 2;
    const angle = Math.atan2(end.y - start.y, end.x - start.x);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(start.x + headLength * Math.cos(angle - Math.PI / 6), start.y + headLength * Math.sin(angle - Math.PI / 6));
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(start.x + headLength * Math.cos(angle + Math.PI / 6), start.y + headLength * Math.sin(angle + Math.PI / 6));
    ctx.stroke();
  };
  const renderCanvas = useCallback(() => {
    if (!image || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    requestAnimationFrame(() => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.translate(offset.x, offset.y);
      ctx.scale(zoom, zoom);
      ctx.drawImage(image, 0, 0);
      const itemsToDraw = [...annotations];
      if (currentActionRef.current) itemsToDraw.push(currentActionRef.current);
      itemsToDraw.forEach(ann => {
        const thickness = ann.thickness || settingsRef.current.thickness;
        const colorIndex = ann.colorIndex !== undefined ? ann.colorIndex : settingsRef.current.colorIndex;
        const color = COLORS[colorIndex % COLORS.length];
        const outlineColor = color === '#000000' || color === '#ff4444' ? '#ffffff' : '#0f172a';
        const outlineThickness = thickness + 4;
        if (ann.type === 'pen' && ann.points.length >= 2) {
          ctx.beginPath();
          ctx.moveTo(ann.points[0].x, ann.points[0].y);
          ann.points.forEach(p => ctx.lineTo(p.x, p.y));
          ctx.strokeStyle = outlineColor;
          ctx.lineWidth = outlineThickness;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
          ctx.strokeStyle = color;
          ctx.lineWidth = thickness;
          ctx.stroke();
        } else if (ann.type === 'arrow' && ann.points.length === 2) {
          drawArrow(ctx, ann.points[0], ann.points[1], outlineThickness, outlineColor, true);
          drawArrow(ctx, ann.points[0], ann.points[1], thickness, color, false);
        }
        if (ann.text && ann.points.length > 0) {
          const pt = ann.type === 'text_only' || !ann.points[1] ? ann.points[0] : ann.points[1];
          const fontSize = ann.fontSize || settingsRef.current.fontSize;
          ctx.font = `bold ${fontSize}px "JetBrains Mono", monospace`;
          const lines = ann.text.split('\n');
          const maxTextWidth = Math.max(...lines.map(l => ctx.measureText(l).width));
          let startX = pt.x + (ann.type === 'text_only' ? 0 : 10);
          let startY = pt.y;
          if (pt.x >= 0 && pt.x <= image.width) startX = Math.max(10, Math.min(startX, image.width - maxTextWidth - 10));
          if (pt.y >= 0 && pt.y <= image.height) startY = Math.max(fontSize, Math.min(startY, image.height - lines.length * fontSize * 1.2 - 10));
          lines.forEach((line, i) => {
            const yPos = startY + i * fontSize * 1.2 + fontSize * 0.8;
            ctx.lineWidth = fontSize * 0.2;
            ctx.strokeStyle = outlineColor;
            ctx.lineJoin = 'round';
            ctx.strokeText(line, startX, yPos);
            ctx.fillStyle = color;
            ctx.fillText(line, startX, yPos);
          });
        }
      });
      ctx.restore();
    });
  }, [image, annotations, zoom, offset]);
  useEffect(() => {
    renderCanvas();
  }, [renderCanvas]);
  const handleTouchDown = e => {
    if (!hasInteracted) setHasInteracted(true);
    if (!image || mode === 'TYPING') return;
    if (e.touches && e.touches.length === 2) {
      isDraggingRef.current = false;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchRef.current = {
        dist: Math.hypot(dx, dy),
        center: {
          x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          y: (e.touches[0].clientY + e.touches[1].clientY) / 2
        }
      };
      return;
    }
    if (spacePressedRef.current || e.button === 1) {
      isPanningRef.current = true;
      lastPanPosRef.current = {
        x: e.clientX || e.touches[0].clientX,
        y: e.clientY || e.touches[0].clientY
      };
      return;
    }
    const coords = getCanvasCoords(e);
    const now = Date.now();
    let isDoubleTap = false;
    if (now - lastTouchDownTimeRef.current < 300 && lastClickPosRef.current) {
      const dist = Math.hypot(coords.x - lastClickPosRef.current.x, coords.y - lastClickPosRef.current.y);
      if (dist < 30) {
        isDoubleTap = true;
      }
    }
    lastTouchDownTimeRef.current = now;
    lastClickPosRef.current = coords;
    if (isDoubleTap) {
      e.preventDefault();
      currentActionRef.current = null;
      setTypingState({
        type: 'text_only',
        points: [coords, coords],
        fontSize: settingsRef.current.fontSize,
        thickness: settingsRef.current.thickness,
        colorIndex: settingsRef.current.colorIndex
      });
      setMode('TYPING');
      setTextInput('');
      setTimeout(() => textareaRef.current?.focus(), 50);
      renderCanvas();
      return;
    }
    mouseDownPosRef.current = coords;
    isDraggingRef.current = false;
  };
  const handleTouchMove = e => {
    if (!image || mode === 'TYPING') return;
    if (e.touches && e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const center = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2
      };
      if (pinchRef.current.dist) {
        const zoomDelta = (dist - pinchRef.current.dist) * 0.01;
        setZoom(z => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z + zoomDelta)));
        const rect = canvasRef.current.getBoundingClientRect();
        const scaleX = canvasRef.current.width / dpr / rect.width;
        const scaleY = canvasRef.current.height / dpr / rect.height;
        const panX = (center.x - pinchRef.current.center.x) * scaleX;
        const panY = (center.y - pinchRef.current.center.y) * scaleY;
        setOffset(prev => ({
          x: prev.x + panX,
          y: prev.y + panY
        }));
        pinchRef.current = {
          dist,
          center
        };
      }
      return;
    }
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    if (isPanningRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      setOffset(prev => ({
        x: prev.x + (clientX - lastPanPosRef.current.x) * (canvasRef.current.width / dpr / rect.width),
        y: prev.y + (clientY - lastPanPosRef.current.y) * (canvasRef.current.height / dpr / rect.height)
      }));
      lastPanPosRef.current = {
        x: clientX,
        y: clientY
      };
      return;
    }
    const coords = getCanvasCoords(e);
    if (mouseDownPosRef.current && !isDraggingRef.current && !pinchRef.current.dist) {
      const dist = Math.sqrt(Math.pow(coords.x - mouseDownPosRef.current.x, 2) + Math.pow(coords.y - mouseDownPosRef.current.y, 2));
      if (dist > 5) {
        isDraggingRef.current = true;
        setMode('DRAWING_PEN');
        currentActionRef.current = {
          type: 'pen',
          points: [mouseDownPosRef.current, coords],
          thickness: settingsRef.current.thickness,
          fontSize: settingsRef.current.fontSize,
          colorIndex: settingsRef.current.colorIndex
        };
        renderCanvas();
      }
    } else if (isDraggingRef.current && currentActionRef.current?.type === 'pen') {
      currentActionRef.current.points.push(coords);
      renderCanvas();
    } else if (mode === 'PLACING_ARROW' && currentActionRef.current) {
      currentActionRef.current.points[1] = coords;
      renderCanvas();
    }
  };
  const handleTouchUp = e => {
    if (!image || mode === 'TYPING') return;
    pinchRef.current = {
      dist: null,
      center: null
    };
    if (isPanningRef.current) {
      isPanningRef.current = false;
      return;
    }
    const coords = getCanvasCoords(e);
    if (mode === 'DRAWING_PEN') {
      const completedPenStroke = currentActionRef.current;
      setAnnotations(prev => [...prev, completedPenStroke]);
      setRedoStack([]);
      const endPoint = completedPenStroke.points[completedPenStroke.points.length - 1];
      currentActionRef.current = {
        type: 'arrow',
        points: [endPoint, endPoint],
        thickness: settingsRef.current.thickness,
        fontSize: settingsRef.current.fontSize,
        colorIndex: settingsRef.current.colorIndex
      };
      setMode('PLACING_ARROW');
    } else if (mode === 'PLACING_ARROW') {
      const finalAction = {
        ...currentActionRef.current
      };
      setTypingState({
        type: 'arrow',
        points: finalAction.points,
        fontSize: finalAction.fontSize,
        thickness: finalAction.thickness,
        colorIndex: finalAction.colorIndex
      });
      setMode('TYPING');
      setTextInput('');
      setTimeout(() => textareaRef.current?.focus(), 50);
    } else if (!isDraggingRef.current && mode === 'IDLE' && mouseDownPosRef.current) {
      currentActionRef.current = {
        type: 'arrow',
        points: [coords, coords],
        thickness: settingsRef.current.thickness,
        fontSize: settingsRef.current.fontSize,
        colorIndex: settingsRef.current.colorIndex
      };
      setMode('PLACING_ARROW');
    }
    mouseDownPosRef.current = null;
    isDraggingRef.current = false;
  };
  const handleContextMenu = e => {
    if (mode !== 'IDLE' || currentActionRef.current || isDraggingRef.current || isPanningRef.current) {
      e.preventDefault();
      currentActionRef.current = null;
      setTypingState(null);
      setMode('IDLE');
      setTextInput('');
      isDraggingRef.current = false;
      isPanningRef.current = false;
      renderCanvas();
    }
  };
  const handleUndoAction = useCallback(() => {
    setAnnotations(prev => {
      if (prev.length === 0 || mode !== 'IDLE') return prev;
      setRedoStack(r => [...r, prev[prev.length - 1]]);
      return prev.slice(0, -1);
    });
  }, [mode]);
  const handleRedoAction = useCallback(() => {
    setRedoStack(prev => {
      if (prev.length === 0 || mode !== 'IDLE') return prev;
      setAnnotations(a => [...a, prev[prev.length - 1]]);
      return prev.slice(0, -1);
    });
  }, [mode]);
  useEffect(() => {
    const handleKeyDown = e => {
      const isCmd = e.metaKey || e.ctrlKey;
      const isShift = e.shiftKey;
      if (mode !== 'TYPING') {
        if (e.key.toLowerCase() === 'c' && !isCmd) {
          e.preventDefault();
          settingsRef.current.colorIndex = (settingsRef.current.colorIndex + 1) % COLORS.length;
          setActiveColor(COLORS[settingsRef.current.colorIndex]);
          if (currentActionRef.current) currentActionRef.current.colorIndex = settingsRef.current.colorIndex;
          renderCanvas();
          return;
        }
        if (e.key.toLowerCase() === 'd' && !isCmd) {
          e.preventDefault();
          defaultSettingsRef.current = {
            ...settingsRef.current
          };
          setActiveColor(COLORS[defaultSettingsRef.current.colorIndex]);
          return;
        }
      }
      if (!image) return;
      if (e.code === 'Space' && mode !== 'TYPING') {
        e.preventDefault();
        spacePressedRef.current = true;
        if (canvasRef.current) canvasRef.current.style.cursor = 'grab';
        return;
      }
      if (mode !== 'TYPING' && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const mvX = image.width * zoom * (isShift ? 0.03 : 0.25);
        const mvY = image.height * zoom * (isShift ? 0.03 : 0.25);
        setOffset(p => ({
          x: p.x + (e.key === 'ArrowLeft' ? mvX : e.key === 'ArrowRight' ? -mvX : 0),
          y: p.y + (e.key === 'ArrowUp' ? mvY : e.key === 'ArrowDown' ? -mvY : 0)
        }));
        return;
      }
      if (isShift && ['=', '+', '-', '_'].includes(e.key) && mode === 'IDLE') {
        e.preventDefault();
        setZoom(z => e.key === '=' || e.key === '+' ? Math.min(MAX_ZOOM, z + 0.1) : Math.max(MIN_ZOOM, z - 0.1));
        return;
      }
      if (isCmd && ['=', '+', '-', '_'].includes(e.key)) {
        e.preventDefault();
        const sign = e.key === '=' || e.key === '+' ? 1 : -1;
        const newFontSize = Math.max(8, Math.min(100, settingsRef.current.fontSize + 2 * sign));
        const newThickness = Math.max(1, Math.min(20, settingsRef.current.thickness + 1 * sign));
        settingsRef.current.fontSize = newFontSize;
        settingsRef.current.thickness = newThickness;
        setActiveThickness(newThickness);
        if (mode === 'TYPING' || mode === 'PLACING_ARROW') {
          if (currentActionRef.current) {
            currentActionRef.current.fontSize = newFontSize;
            currentActionRef.current.thickness = newThickness;
          }
          if (typingState) setTypingState(p => ({
            ...p,
            fontSize: newFontSize,
            thickness: newThickness
          }));
          renderCanvas();
        }
      }
      if (mode === 'TYPING' && e.key === 'Enter' && isCmd) {
        e.preventDefault();
        commitText();
      }
      if (isCmd && e.key.toLowerCase() === 'z' && mode === 'IDLE') {
        e.preventDefault();
        isShift ? handleRedoAction() : handleUndoAction();
      }
      if (e.key === 'Escape') {
        currentActionRef.current = null;
        setTypingState(null);
        setMode('IDLE');
        setTextInput('');
        renderCanvas();
      }
    };
    const handleKeyUp = e => {
      if (e.code === 'Space') {
        spacePressedRef.current = false;
        if (canvasRef.current) canvasRef.current.style.cursor = mode === 'TYPING' ? 'text' : 'crosshair';
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [mode, image, zoom, commitText, handleUndoAction, handleRedoAction]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handleWheel = e => {
      if (mode !== 'IDLE') return;
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / dpr / rect.width;
      const scaleY = canvas.height / dpr / rect.height;
      if (e.ctrlKey) {
        const zoomFactor = e.deltaY * -0.01;
        const newZoom = Math.min(Math.max(MIN_ZOOM, zoom + zoomFactor), MAX_ZOOM);
        const mouseX = (e.clientX - rect.left) * scaleX;
        const mouseY = (e.clientY - rect.top) * scaleY;
        const imgX = (mouseX - offset.x) / zoom;
        const imgY = (mouseY - offset.y) / zoom;
        setOffset({
          x: mouseX - imgX * newZoom,
          y: mouseY - imgY * newZoom
        });
        setZoom(newZoom);
      } else {
        setOffset(prev => ({
          x: prev.x - e.deltaX * scaleX,
          y: prev.y - e.deltaY * scaleY
        }));
      }
    };
    canvas.addEventListener('wheel', handleWheel, {
      passive: false
    });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, [mode, zoom, offset, dpr]);
  const handleExport = () => {
    if (!image) return;
    let minX = 0;
    let minY = 0;
    let maxX = image.width;
    let maxY = image.height;
    const PAD = 40;
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    annotations.forEach(ann => {
      const thickness = ann.thickness || settingsRef.current.thickness;
      const headLength = 15 + thickness * 2;
      if (ann.type !== 'text_only') {
        ann.points.forEach(p => {
          minX = Math.min(minX, p.x - headLength);
          minY = Math.min(minY, p.y - headLength);
          maxX = Math.max(maxX, p.x + headLength);
          maxY = Math.max(maxY, p.y + headLength);
        });
      }
      if (ann.text && ann.points.length > 0) {
        const pt = ann.type === 'text_only' || !ann.points[1] ? ann.points[0] : ann.points[1];
        const fontSize = ann.fontSize || settingsRef.current.fontSize;
        tempCtx.font = `bold ${fontSize}px "JetBrains Mono", monospace`;
        const lines = ann.text.split('\n');
        const textHeight = lines.length * fontSize * 1.2;
        const maxTextWidth = Math.max(...lines.map(l => tempCtx.measureText(l).width));
        let startX = pt.x + (ann.type === 'text_only' ? 0 : 10);
        let startY = pt.y;
        if (pt.x >= 0 && pt.x <= image.width) startX = Math.max(10, Math.min(startX, image.width - maxTextWidth - 10));
        if (pt.y >= 0 && pt.y <= image.height) startY = Math.max(fontSize, Math.min(startY, image.height - textHeight - 10));
        minX = Math.min(minX, startX);
        minY = Math.min(minY, startY - fontSize);
        maxX = Math.max(maxX, startX + maxTextWidth);
        maxY = Math.max(maxY, startY + textHeight);
      }
    });
    const finalMinX = minX < 0 ? minX - PAD : 0;
    const finalMinY = minY < 0 ? minY - PAD : 0;
    const finalMaxX = maxX > image.width ? maxX + PAD : image.width;
    const finalMaxY = maxY > image.height ? maxY + PAD : image.height;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = (finalMaxX - finalMinX) * dpr;
    exportCanvas.height = (finalMaxY - finalMinY) * dpr;
    const ctx = exportCanvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.translate(-finalMinX, -finalMinY);
    ctx.drawImage(image, 0, 0);
    annotations.forEach(ann => {
      const thickness = ann.thickness || settingsRef.current.thickness;
      const colorIndex = ann.colorIndex !== undefined ? ann.colorIndex : settingsRef.current.colorIndex;
      const color = COLORS[colorIndex % COLORS.length];
      const outlineColor = color === '#000000' || color === '#ff4444' ? '#ffffff' : '#0f172a';
      const outlineThickness = thickness + 4;
      if (ann.type === 'pen' && ann.points.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(ann.points[0].x, ann.points[0].y);
        ann.points.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = outlineThickness;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.strokeStyle = color;
        ctx.lineWidth = thickness;
        ctx.stroke();
      } else if (ann.type === 'arrow' && ann.points.length === 2) {
        drawArrow(ctx, ann.points[0], ann.points[1], outlineThickness, outlineColor, true);
        drawArrow(ctx, ann.points[0], ann.points[1], thickness, color, false);
      }
      if (ann.text && ann.points.length > 0) {
        const pt = ann.type === 'text_only' || !ann.points[1] ? ann.points[0] : ann.points[1];
        const fontSize = ann.fontSize || settingsRef.current.fontSize;
        ctx.font = `bold ${fontSize}px "JetBrains Mono", monospace`;
        const lines = ann.text.split('\n');
        const maxTextWidth = Math.max(...lines.map(l => ctx.measureText(l).width));
        let startX = pt.x + (ann.type === 'text_only' ? 0 : 10);
        let startY = pt.y;
        if (pt.x >= 0 && pt.x <= image.width) startX = Math.max(10, Math.min(startX, image.width - maxTextWidth - 10));
        if (pt.y >= 0 && pt.y <= image.height) startY = Math.max(fontSize, Math.min(startY, image.height - lines.length * fontSize * 1.2 - 10));
        lines.forEach((line, i) => {
          const yPos = startY + i * fontSize * 1.2 + fontSize * 0.8;
          ctx.lineWidth = fontSize * 0.2;
          ctx.strokeStyle = outlineColor;
          ctx.lineJoin = 'round';
          ctx.strokeText(line, startX, yPos);
          ctx.fillStyle = color;
          ctx.fillText(line, startX, yPos);
        });
      }
    });
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    link.download = `${imageName}_anno_${timestamp}.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  };
  let textAreaLeft = 0;
  let textAreaTop = 0;
  let textInputShadow = 'none';
  let textInputColor = '#ffffff';
  if (mode === 'TYPING' && typingState?.points && typingState.points.length > 0 && canvasRef.current) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const pt = typingState.type === 'text_only' || !typingState.points[1] ? typingState.points[0] : typingState.points[1];
    const estWidth = Math.max(150, textInput.length * 10);
    const estHeight = (textInput.split('\n').length || 1) * (typingState.fontSize * zoom) + 40;
    const scaleX = canvas.width / dpr / rect.width;
    const scaleY = canvas.height / dpr / rect.height;
    const viewX = (pt.x * zoom + offset.x) / scaleX;
    const viewY = (pt.y * zoom + offset.y) / scaleY;
    textAreaLeft = Math.max(10, Math.min(viewX + (typingState.type === 'text_only' ? 0 : 10), rect.width - estWidth - 60));
    textAreaTop = Math.max(10, Math.min(viewY, rect.height - estHeight - 10));
    textInputColor = COLORS[typingState.colorIndex % COLORS.length];
    const shadowOutlineColor = textInputColor === '#000000' || textInputColor === '#ff4444' ? '#ffffff' : '#0f172a';
    textInputShadow = `1px 1px 0px ${shadowOutlineColor}, -1px -1px 0px ${shadowOutlineColor}, 1px -1px 0px ${shadowOutlineColor}, -1px 1px 0px ${shadowOutlineColor}, 0px 4px 6px rgba(0,0,0,0.5)`;
  }
  return React.createElement("div", {
    className: "flex flex-col h-screen bg-slate-900 text-slate-100 font-sans overflow-hidden"
  }, showHelp && React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4",
    onClick: () => setShowHelp(false)
  }, React.createElement("div", {
    className: "bg-slate-900 border border-slate-700 p-5 md:p-6 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col",
    onClick: e => e.stopPropagation()
  }, React.createElement("div", {
    className: "flex justify-between items-start mb-4 shrink-0"
  }, React.createElement("h2", {
    className: "text-xl md:text-2xl font-bold text-white flex items-center gap-3"
  }, React.createElement("div", {
    className: "p-2 bg-yellow-400/20 rounded-xl text-yellow-400"
  }, React.createElement(Lightbulb, {
    size: 28
  })), " App Navigation"), React.createElement("button", {
    onClick: () => setShowHelp(false),
    className: "text-slate-400 hover:text-white transition-colors p-1"
  }, React.createElement(X, {
    size: 24
  }))), React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-6 text-xs md:text-sm text-slate-300 font-medium overflow-y-auto pr-2 flex-1"
  }, React.createElement("div", {
    className: "space-y-4"
  }, React.createElement("h3", {
    className: "text-indigo-400 font-bold uppercase tracking-wider text-[10px] md:text-xs border-b border-slate-800 pb-2"
  }, "Drawing & Tools"), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Draw Arrow"), React.createElement("span", {
    className: "text-white text-right"
  }, "Click ", React.createElement("span", {
    className: "text-slate-500"
  }, "\u2192"), " Click / Tap ", React.createElement("span", {
    className: "text-slate-500"
  }, "\u2192"), " Tap")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Freehand Pen"), React.createElement("span", {
    className: "text-white text-right"
  }, "Click/Touch & Drag")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Text Only"), React.createElement("span", {
    className: "text-white text-right"
  }, "Double Click/Tap")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Choose Color"), React.createElement("span", {
    className: "text-white text-right"
  }, "Click/Tap App Icon")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Cycle Color"), React.createElement("span", {
    className: "text-white font-mono bg-slate-800 px-2 py-0.5 rounded"
  }, "C")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Save Default Tools"), React.createElement("span", {
    className: "text-white font-mono bg-slate-800 px-2 py-0.5 rounded"
  }, "D")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Text/Line Size"), React.createElement("span", {
    className: "text-white font-mono bg-slate-800 px-2 py-0.5 rounded"
  }, "Cmd/Ctrl \xB1")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Save Text"), React.createElement("span", {
    className: "text-white font-mono bg-slate-800 px-2 py-0.5 rounded"
  }, "Cmd/Ctrl+Enter / \u2705"))), React.createElement("div", {
    className: "space-y-4"
  }, React.createElement("h3", {
    className: "text-indigo-400 font-bold uppercase tracking-wider text-[10px] md:text-xs border-b border-slate-800 pb-2"
  }, "Canvas Control"), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Pan Canvas"), React.createElement("span", {
    className: "text-white text-right"
  }, "Space+Drag / 2-Fingers")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Zoom In/Out"), React.createElement("span", {
    className: "text-white text-right"
  }, "Shift \xB1 / Pinch")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Undo Action"), React.createElement("span", {
    className: "text-white font-mono bg-slate-800 px-2 py-0.5 rounded"
  }, "Cmd/Ctrl Z")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Redo Action"), React.createElement("span", {
    className: "text-white font-mono bg-slate-800 px-2 py-0.5 rounded"
  }, "Cmd/Ctrl Shift Z")), React.createElement("div", {
    className: "flex justify-between items-center"
  }, React.createElement("span", null, "Cancel / Escape"), React.createElement("span", {
    className: "text-white font-mono bg-slate-800 px-2 py-0.5 rounded"
  }, "Esc / Right-Click")))), React.createElement("button", {
    onClick: () => setShowHelp(false),
    className: "mt-4 w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold tracking-wide shadow-lg shrink-0"
  }, "Continue Annotating"))), React.createElement("header", {
    className: "flex items-center justify-between px-3 md:px-6 py-2 md:py-3 bg-slate-800 border-b border-slate-700 shadow-lg z-10 flex-shrink-0"
  }, React.createElement("div", {
    className: "flex items-center gap-3 md:gap-4 relative"
  }, React.createElement("div", {
    onClick: () => {
      setShowColorPalette(!showColorPalette);
      setHasInteracted(true);
    },
    className: "p-2 rounded-xl shadow-inner cursor-pointer hover:ring-2 hover:ring-white/50",
    style: {
      backgroundColor: activeColor
    },
    title: "Choose Color"
  }, React.createElement(MousePointer2, {
    size: 24,
    className: activeColor === '#000000' ? "text-white fill-white" : "text-slate-900 fill-slate-900"
  })), showColorPalette && React.createElement("div", {
    className: "absolute top-full left-0 mt-2 p-2 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl flex gap-2 z-50 flex-wrap w-40 sm:w-auto"
  }, COLORS.map((c, idx) => React.createElement("button", {
    key: c,
    className: `w-6 h-6 rounded-full border-2 ${activeColor === c ? 'border-white scale-110' : 'border-transparent'}`,
    style: {
      backgroundColor: c
    },
    onClick: () => {
      settingsRef.current.colorIndex = idx;
      setActiveColor(c);
      if (currentActionRef.current) {
        currentActionRef.current.colorIndex = idx;
        renderCanvas();
      }
      setShowColorPalette(false);
    }
  }))), React.createElement("div", null, React.createElement("h1", {
    className: "text-lg md:text-xl font-bold tracking-tight leading-none"
  }, "anno"), React.createElement("div", {
    className: "flex items-center gap-1 mt-0.5"
  }, React.createElement("span", {
    className: "text-[9px] md:text-[10px] text-indigo-400 font-bold uppercase tracking-widest"
  }, "v4.6.6"), React.createElement("span", {
    className: "text-[9px] md:text-[10px] text-slate-600"
  }, "|"), React.createElement("a", {
    href: "https://www.abhikism.com",
    target: "_blank",
    rel: "noreferrer",
    className: "text-[9px] md:text-[10px] text-slate-400 hover:text-indigo-400 transition-colors uppercase tracking-widest hidden sm:inline-block"
  }, "abhikism.com")))), React.createElement("div", {
    className: "flex items-center gap-2 md:gap-6"
  }, React.createElement("div", {
    className: "flex items-center gap-2 bg-slate-700/50 px-2 md:px-4 py-1 md:py-1.5 rounded-full border border-slate-600"
  }, React.createElement("span", {
    className: "text-[10px] md:text-xs font-medium text-slate-400 hidden sm:inline"
  }, "Thickness"), React.createElement("input", {
    type: "range",
    min: "1",
    max: "20",
    step: "1",
    value: activeThickness,
    className: "w-16 md:w-24 accent-indigo-500",
    onChange: e => {
      const val = parseInt(e.target.value, 10);
      setActiveThickness(val);
      settingsRef.current.thickness = val;
      if (currentActionRef.current) currentActionRef.current.thickness = val;
      if (typingState) setTypingState(prev => ({
        ...prev,
        thickness: val
      }));
      renderCanvas();
    }
  })), React.createElement("div", {
    className: "flex items-center gap-1 md:gap-2"
  }, React.createElement("button", {
    onClick: () => {
      setShowHelp(true);
      setHasInteracted(true);
    },
    className: `p-2 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-lg hidden sm:block ${!hasInteracted ? 'animate-nudge text-yellow-400' : 'text-slate-400'}`,
    title: "Keyboard Shortcuts"
  }, React.createElement(Lightbulb, {
    size: 20
  })), React.createElement("div", {
    className: "w-px h-6 bg-slate-700 mx-1 hidden sm:block"
  }), React.createElement("button", {
    onClick: () => {
      fileInputRef.current?.click();
      setHasInteracted(true);
    },
    className: "flex items-center justify-center p-2 md:px-4 md:py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium",
    title: "New Image"
  }, React.createElement(ImageIcon, {
    size: 18
  }), " ", React.createElement("span", {
    className: "hidden md:inline ml-2"
  }, "New")), React.createElement("button", {
    onClick: handleExport,
    disabled: !image,
    className: "flex items-center justify-center p-2 md:px-4 md:py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 rounded-lg text-sm font-medium shadow-md",
    title: "Export"
  }, React.createElement(Download, {
    size: 18
  }), " ", React.createElement("span", {
    className: "hidden md:inline ml-2"
  }, "Export")), React.createElement("div", {
    className: "flex bg-slate-800 border border-slate-700 rounded-lg overflow-hidden ml-1"
  }, React.createElement("button", {
    onClick: handleUndoAction,
    disabled: annotations.length === 0 || mode !== 'IDLE',
    className: "p-1.5 md:p-2 text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-30"
  }, React.createElement(Undo2, {
    size: 18
  })), React.createElement("div", {
    className: "w-px bg-slate-700"
  }), React.createElement("button", {
    onClick: handleRedoAction,
    disabled: redoStack.length === 0 || mode !== 'IDLE',
    className: "p-1.5 md:p-2 text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-30"
  }, React.createElement(Redo2, {
    size: 18
  }))), React.createElement("button", {
    onClick: () => {
      setAnnotations([]);
      setRedoStack([]);
      setMode('IDLE');
      renderCanvas();
    },
    disabled: annotations.length === 0,
    className: "p-1.5 md:p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg ml-0.5"
  }, React.createElement(Trash2, {
    size: 18
  }))))), React.createElement("main", {
    ref: mainWrapperRef,
    className: "flex-1 relative overflow-hidden bg-slate-950 flex items-start justify-center w-full h-full",
    onDragOver: e => e.preventDefault(),
    onDrop: handleDrop
  }, React.createElement("input", {
    type: "file",
    ref: fileInputRef,
    className: "hidden",
    accept: "image/*",
    onChange: handleFileChange
  }), !image ? React.createElement("div", {
    onClick: () => {
      fileInputRef.current?.click();
      setHasInteracted(true);
    },
    className: "w-[90%] max-w-2xl aspect-[4/3] md:aspect-video border-2 border-dashed border-slate-700 rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-indigo-500 hover:bg-indigo-500/5 transition-all cursor-pointer group mt-10 md:mt-20"
  }, React.createElement("div", {
    className: "p-6 bg-slate-800 rounded-full group-hover:scale-110 transition-transform shadow-xl"
  }, React.createElement(Plus, {
    size: 48,
    className: "text-indigo-400"
  })), React.createElement("div", {
    className: "text-center"
  }, React.createElement("p", {
    className: "text-lg md:text-xl font-semibold italic uppercase tracking-tighter"
  }, "drop to start anno"), React.createElement("p", {
    className: "text-slate-500 mt-1 text-[10px] md:text-sm font-mono tracking-widest"
  }, "SUPERFAST IMAGE ANNOTATION"))) : React.createElement("div", {
    className: "relative w-full h-full",
    style: {
      cursor: mode === 'TYPING' ? 'text' : 'crosshair'
    }
  }, React.createElement("canvas", {
    ref: canvasRef,
    width: canvasSize.width * dpr,
    height: canvasSize.height * dpr,
    onMouseDown: handleTouchDown,
    onMouseMove: handleTouchMove,
    onMouseUp: handleTouchUp,
    onTouchStart: handleTouchDown,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchUp,
    onContextMenu: handleContextMenu,
    style: {
      width: '100%',
      height: '100%',
      display: 'block',
      touchAction: 'none'
    }
  }), mode === 'TYPING' && typingState && React.createElement("div", {
    className: "absolute z-20 flex gap-2 items-start",
    style: {
      left: textAreaLeft,
      top: textAreaTop
    }
  }, React.createElement("div", {
    className: "relative"
  }, React.createElement("textarea", {
    ref: textareaRef,
    value: textInput,
    onChange: e => setTextInput(e.target.value),
    placeholder: "Type here...",
    className: "bg-slate-800/90 border-2 border-indigo-500 p-2 rounded shadow-2xl outline-none resize-none font-bold",
    style: {
      fontSize: typingState.fontSize * zoom,
      minWidth: '120px',
      width: `${Math.max(120, textInput.length * 10)}px`,
      color: textInputColor,
      textShadow: textInputShadow
    },
    rows: textInput.split('\n').length || 1
  }), React.createElement("div", {
    className: "absolute -bottom-6 left-0 text-[9px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded backdrop-blur-sm uppercase tracking-tighter hidden sm:block whitespace-nowrap"
  }, "Cmd+Enter to Save")), React.createElement("button", {
    onClick: commitText,
    className: "bg-indigo-600 hover:bg-indigo-500 text-white p-2.5 rounded-lg shadow-xl shrink-0 transition-transform active:scale-95",
    title: "Save Annotation"
  }, React.createElement(Check, {
    size: 20
  }))))), React.createElement("footer", {
    className: "px-4 md:px-6 py-1.5 md:py-2 bg-slate-800 border-t border-slate-700 text-[9px] md:text-[10px] text-slate-500 flex justify-between items-center font-mono uppercase tracking-widest flex-shrink-0 z-10 relative"
  }, React.createElement("div", {
    className: "flex-1 overflow-hidden flex items-center h-full"
  }, showFooterInstructions && React.createElement("div", {
    className: "w-full flex items-center overflow-hidden cursor-pointer",
    title: "Click to view shortcuts",
    onClick: () => {
      setShowHelp(true);
      setHasInteracted(true);
    }
  }, React.createElement("div", {
    className: "animate-scroll text-indigo-300 hover:text-indigo-200"
  }, React.createElement("span", {
    className: "mr-12 md:mr-16"
  }, "'c': Cycle Color"), React.createElement("span", {
    className: "mr-12 md:mr-16"
  }, "'d': Save Defaults"), React.createElement("span", {
    className: "mr-12 md:mr-16"
  }, "Click on Bulb Icon for all shortcuts")))), React.createElement("div", {
    className: "flex-shrink-0 z-10 bg-slate-800 pl-2 md:pl-4 relative flex items-center gap-2 md:gap-3"
  }, React.createElement("a", {
    href: "https://abhikism.com/work/#contact",
    target: "_blank",
    rel: "noopener noreferrer",
    title: "Send Feedback",
    className: "text-slate-600 hover:text-slate-400"
  }, React.createElement(Mail, {
    size: 12
  })), React.createElement("span", null, "built by #abhikism"))));
};
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App, null));
