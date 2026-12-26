const APP_VERSION = "v3.8.2";
const {
  useState,
  useRef,
  useEffect
} = React;
const initialData = {
  id: 'root',
  text: 'Central Core',
  isCollapsed: false,
  isLocked: false,
  images: [],
  children: [],
  links: []
};
const generateId = () => (Math.random().toString(36) + '0000000').substring(2, 9);
const isSafeMindFlowUrl = raw => {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch (err) {}
  return null;
};
const isSafeMindFlowImageUrl = raw => {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i.test(trimmed)) return true;
  return Boolean(isSafeMindFlowUrl(trimmed));
};
const MINDFLOW_ALLOWED_TAGS = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'DEL', 'BR', 'DIV', 'P', 'SPAN', 'FONT', 'UL', 'OL', 'LI', 'A']);
const MINDFLOW_ALLOWED_STYLE_PROPS = new Set(['color', 'background-color', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-decoration', 'text-align']);
const MINDFLOW_DROP_SUBTREE_TAGS = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'MATH']);
const sanitizeMindFlowStyle = rawStyle => {
  if (typeof rawStyle !== 'string') return '';
  const cleanDecls = [];
  rawStyle.split(';').forEach(part => {
    const idx = part.indexOf(':');
    if (idx === -1) return;
    const prop = part.slice(0, idx).trim().toLowerCase();
    const val = part.slice(idx + 1).trim();
    if (!MINDFLOW_ALLOWED_STYLE_PROPS.has(prop)) return;
    if (!val || /url\s*\(|expression\s*\(|@import|javascript:|data:/i.test(val)) return;
    cleanDecls.push(`${prop}: ${val}`);
  });
  return cleanDecls.join('; ');
};
const sanitizeMindFlowHtml = dirtyHtml => {
  const input = String(dirtyHtml || '');
  if (!input) return '';
  const doc = new DOMParser().parseFromString(input, 'text/html');
  const outDoc = document.implementation.createHTMLDocument('');
  const sanitizeNode = srcNode => {
    if (srcNode.nodeType === Node.TEXT_NODE) {
      return outDoc.createTextNode(srcNode.nodeValue || '');
    }
    if (srcNode.nodeType !== Node.ELEMENT_NODE) return null;
    const tag = srcNode.tagName.toUpperCase();
    if (!MINDFLOW_ALLOWED_TAGS.has(tag)) {
      if (MINDFLOW_DROP_SUBTREE_TAGS.has(tag)) return null;
      const frag = outDoc.createDocumentFragment();
      Array.from(srcNode.childNodes).forEach(child => {
        const cleanChild = sanitizeNode(child);
        if (cleanChild) frag.appendChild(cleanChild);
      });
      return frag;
    }
    if (tag === 'A') {
      const safeHref = isSafeMindFlowUrl(srcNode.getAttribute('href') || '');
      if (!safeHref) {
        const frag = outDoc.createDocumentFragment();
        Array.from(srcNode.childNodes).forEach(child => {
          const cleanChild = sanitizeNode(child);
          if (cleanChild) frag.appendChild(cleanChild);
        });
        return frag;
      }
      const aEl = outDoc.createElement('a');
      aEl.setAttribute('href', safeHref);
      aEl.setAttribute('target', '_blank');
      aEl.setAttribute('rel', 'noopener noreferrer');
      const cls = (srcNode.getAttribute('class') || '').split(/\s+/).filter(t => /^[a-z0-9\-:_/\[\]#]+$/i.test(t)).join(' ');
      if (cls) aEl.setAttribute('class', cls);
      const safeStyle = sanitizeMindFlowStyle(srcNode.getAttribute('style') || '');
      if (safeStyle) aEl.setAttribute('style', safeStyle);
      Array.from(srcNode.childNodes).forEach(child => {
        const cleanChild = sanitizeNode(child);
        if (cleanChild) aEl.appendChild(cleanChild);
      });
      return aEl;
    }
    const cleanEl = outDoc.createElement(tag.toLowerCase());
    const rawClass = srcNode.getAttribute('class') || '';
    if (rawClass) {
      const safeCls = rawClass.split(/\s+/).filter(t => /^[a-z0-9\-:_/\[\]#]+$/i.test(t)).join(' ');
      if (safeCls) cleanEl.setAttribute('class', safeCls);
    }
    const rawStyle = srcNode.getAttribute('style') || '';
    if (rawStyle) {
      const safeStyle = sanitizeMindFlowStyle(rawStyle);
      if (safeStyle) cleanEl.setAttribute('style', safeStyle);
    }
    if (tag === 'FONT') {
      const color = (srcNode.getAttribute('color') || '').trim();
      if (/^(#[0-9a-f]{3,8}|[a-z]{3,20})$/i.test(color)) cleanEl.setAttribute('color', color);
      const face = (srcNode.getAttribute('face') || '').trim();
      if (/^[a-z0-9,\s\-]+$/i.test(face)) cleanEl.setAttribute('face', face);
      const size = (srcNode.getAttribute('size') || '').trim();
      if (/^[1-7]$/.test(size)) cleanEl.setAttribute('size', size);
    }
    Array.from(srcNode.childNodes).forEach(child => {
      const cleanChild = sanitizeNode(child);
      if (cleanChild) cleanEl.appendChild(cleanChild);
    });
    return cleanEl;
  };
  const wrapper = outDoc.createElement('div');
  Array.from(doc.body.childNodes).forEach(child => {
    const cleanChild = sanitizeNode(child);
    if (cleanChild) wrapper.appendChild(cleanChild);
  });
  return wrapper.innerHTML;
};
const BRANCH_COLORS = ['#10b981', '#eab308', '#3b82f6', '#06b6d4', '#ef4444', '#ec4899', '#f97316'];
const TEXT_COLORS = [{
  name: 'White',
  hex: '#ffffff'
}, {
  name: 'Gray',
  hex: '#9ca3af'
}, {
  name: 'Red',
  hex: '#f87171'
}, {
  name: 'Orange',
  hex: '#fb923c'
}, {
  name: 'Green',
  hex: '#4ade80'
}, {
  name: 'Blue',
  hex: '#60a5fa'
}, {
  name: 'Purple',
  hex: '#c084fc'
}];
const FONTS = [{
  name: 'System Sans',
  value: 'system-ui, sans-serif'
}, {
  name: 'Serif',
  value: 'ui-serif, Georgia, serif'
}, {
  name: 'Monospace',
  value: 'ui-monospace, Courier, monospace'
}];
const SIZES = [{
  name: 'Small',
  cmdValue: '2'
}, {
  name: 'Normal',
  cmdValue: '3'
}, {
  name: 'Large',
  cmdValue: '5'
}, {
  name: 'Huge',
  cmdValue: '7'
}];
const DB_NAME = 'MindFlowDB';
const STORE_NAME = 'boards';
const initDB = () => new Promise((resolve, reject) => {
  const request = indexedDB.open(DB_NAME, 1);
  request.onerror = () => reject(request.error);
  request.onsuccess = () => resolve(request.result);
  request.onupgradeneeded = e => {
    if (!e.target.result.objectStoreNames.contains(STORE_NAME)) {
      e.target.result.createObjectStore(STORE_NAME);
    }
  };
});
const saveToDB = async (key, val) => {
  try {
    const db = await initDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(val, key);
  } catch (err) {
    console.warn('Auto-save failed:', err);
  }
};
const loadFromDB = async key => {
  try {
    const db = await initDB();
    return await new Promise((resolve, reject) => {
      const req = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    return null;
  }
};
const processImageToThumbnail = (file, maxWidth = 400) => {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(maxWidth / img.width, 1);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
};
const EditableNode = ({
  node,
  zoom,
  onUpdate,
  onAddImage,
  onRemoveImage,
  onResizeImage,
  onMoveImage,
  onAdd,
  onRemove,
  onMoveNode,
  onToggleCollapse,
  onToggleLock,
  isTutorialActive,
  branchColor,
  linkingSource,
  onNodeLinkClick
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [dropIntent, setDropIntent] = useState('none');
  const [imageDropIntent, setImageDropIntent] = useState({
    id: null,
    position: 'none'
  });
  const [isHovered, setIsHovered] = useState(false);
  const [showToolbar, setShowToolbar] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [textContentWidth, setTextContentWidth] = useState(0);
  const textRef = useRef(null);
  const localWidthsRef = useRef({});
  const [forceRender, setForceRender] = useState(0);
  const measureTextWidth = () => {
    if (!textRef.current) return;
    const el = textRef.current;
    const prevMaxWidth = el.style.maxWidth;
    const prevWhiteSpace = el.style.whiteSpace;
    el.style.maxWidth = 'none';
    el.style.whiteSpace = 'nowrap';
    const w = el.scrollWidth;
    el.style.maxWidth = prevMaxWidth;
    el.style.whiteSpace = prevWhiteSpace;
    setTextContentWidth(w > 0 ? w : 0);
  };
  const maxImgWidth = node.images?.length > 0 ? Math.max(...node.images.map(img => localWidthsRef.current[img.id] || img.width || 150)) : 0;
  const textWidthWithPad = textContentWidth > 0 ? textContentWidth + 48 : 0;
  const calculatedMaxWidth = Math.max(256, maxImgWidth + 48, textWidthWithPad);
  const isRoot = node.id === 'root';
  const isLocked = node.isLocked || false;
  const checkToolbarVisibility = () => {
    if (!textRef.current) return;
    setShowToolbar(true);
    measureTextWidth();
  };
  const handleBlur = e => {
    setTimeout(() => {
      setIsEditing(false);
      setShowToolbar(false);
      setActiveMenu(null);
      if (!textRef.current) return;
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = textRef.current.innerHTML.trim();
      const walker = document.createTreeWalker(tempDiv, NodeFilter.SHOW_TEXT, null, false);
      const textNodes = [];
      let currNode;
      while (currNode = walker.nextNode()) {
        textNodes.push(currNode);
      }
      const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;
      textNodes.forEach(textNode => {
        if (textNode.parentNode && textNode.parentNode.nodeName === 'A') return;
        const text = textNode.nodeValue || '';
        urlRegex.lastIndex = 0;
        let match;
        let lastIndex = 0;
        let hasLink = false;
        const frag = document.createDocumentFragment();
        while ((match = urlRegex.exec(text)) !== null) {
          const rawMatch = match[0];
          const candidate = rawMatch.toLowerCase().startsWith('www.') ? 'https://' + rawMatch : rawMatch;
          const safeHref = isSafeMindFlowUrl(candidate);
          if (!safeHref) continue;
          hasLink = true;
          if (match.index > lastIndex) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
          }
          const aEl = document.createElement('a');
          aEl.href = safeHref;
          aEl.target = '_blank';
          aEl.rel = 'noopener noreferrer';
          aEl.className = 'text-blue-400 hover:text-blue-300 underline pointer-events-auto cursor-pointer';
          aEl.textContent = rawMatch;
          frag.appendChild(aEl);
          lastIndex = match.index + rawMatch.length;
        }
        if (hasLink) {
          if (lastIndex < text.length) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex)));
          }
          textNode.parentNode.replaceChild(frag, textNode);
        }
      });
      const finalHtml = sanitizeMindFlowHtml(tempDiv.innerHTML);
      if (finalHtml !== node.text) {
        onUpdate(node.id, finalHtml || ' ');
      }
      setTimeout(measureTextWidth, 0);
    }, 150);
  };
  const handleKeyDown = e => {
    if (isLocked) {
      e.preventDefault();
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      const selection = window.getSelection();
      const isInsideList = selection.anchorNode && selection.anchorNode.parentNode && selection.anchorNode.parentNode.closest('ul, ol');
      if (!isInsideList) {
        e.preventDefault();
        e.target.blur();
      }
    }
  };
  const handlePaste = e => {
    if (isLocked) {
      e.preventDefault();
      return;
    }
    const items = e.clipboardData?.items;
    if (!items) return;
    let imageProcessed = false;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        e.preventDefault();
        const file = items[i].getAsFile();
        processImageToThumbnail(file).then(base64Thumb => {
          onAddImage(node.id, base64Thumb);
        });
        imageProcessed = true;
      }
    }
    if (imageProcessed) return;
  };
  const enableEditing = e => {
    if (e.metaKey || e.ctrlKey) {
      e.stopPropagation();
      if (onNodeLinkClick) onNodeLinkClick(e, node.id);
      return;
    }
    if (!isEditing) {
      e.stopPropagation();
      setIsEditing(true);
      setTimeout(() => {
        if (textRef.current) {
          textRef.current.focus();
          if (!isLocked) {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(textRef.current);
            if (textRef.current.innerText.trim() !== '') {
              range.collapse(false);
            }
            selection.removeAllRanges();
            selection.addRange(range);
          }
          checkToolbarVisibility();
          measureTextWidth();
        }
      }, 0);
    }
  };
  const execCommand = (command, e, value = null) => {
    e.preventDefault();
    if (isLocked) return;
    if (command === 'createLink') {
      const url = window.prompt('Enter link URL (e.g., https://example.com):');
      if (url) {
        const trimmedUrl = url.trim();
        const formattedUrl = /^https?:\/\//i.test(trimmedUrl) ? trimmedUrl : `https://${trimmedUrl}`;
        const safeUrl = isSafeMindFlowUrl(formattedUrl);
        if (safeUrl) {
          document.execCommand(command, false, safeUrl);
        }
      }
    } else {
      document.execCommand(command, false, value);
    }
    setActiveMenu(null);
    checkToolbarVisibility();
    setTimeout(measureTextWidth, 0);
    if (textRef.current) textRef.current.focus();
  };
  const handleDoubleClick = e => {
    const targetLink = e.target.closest('a');
    if (targetLink && targetLink.href) {
      const safeHref = isSafeMindFlowUrl(targetLink.href);
      if (safeHref) window.open(safeHref, '_blank', 'noopener,noreferrer');
      return;
    }
    const selection = window.getSelection().toString().trim();
    const urlPattern = /^https?:\/\/[^\s]+$/i;
    const wwwPattern = /^www\.[^\s]+$/i;
    if (urlPattern.test(selection)) {
      const safeHref = isSafeMindFlowUrl(selection);
      if (safeHref) window.open(safeHref, '_blank', 'noopener,noreferrer');
    } else if (wwwPattern.test(selection)) {
      const safeHref = isSafeMindFlowUrl('https://' + selection);
      if (safeHref) window.open(safeHref, '_blank', 'noopener,noreferrer');
    }
  };
  const handleDragStart = e => {
    if (isLocked) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', node.id);
    e.dataTransfer.effectAllowed = 'move';
    e.stopPropagation();
  };
  const handleDragOver = e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copyMove';
    e.stopPropagation();
    if (isRoot) {
      setDropIntent('inside');
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX || e.touches && e.touches[0].clientX || 0;
    const x = clientX - rect.left;
    if (x < rect.width * 0.3) setDropIntent('before');else if (x > rect.width * 0.7) setDropIntent('after');else setDropIntent('inside');
  };
  const handleDragEnter = e => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleDragLeave = e => {
    e.preventDefault();
    e.stopPropagation();
    setDropIntent('none');
  };
  const handleDrop = e => {
    e.preventDefault();
    e.stopPropagation();
    setDropIntent('none');
    if (isLocked) return;
    const imgDataStr = e.dataTransfer.getData('mindflow/image');
    if (imgDataStr) {
      try {
        const {
          sourceNodeId,
          imageId
        } = JSON.parse(imgDataStr);
        if (sourceNodeId && imageId) {
          onMoveImage(sourceNodeId, imageId, node.id, null, 'inside');
          return;
        }
      } catch (err) {}
    }
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      let imageProcessed = false;
      for (let i = 0; i < e.dataTransfer.files.length; i++) {
        const file = e.dataTransfer.files[i];
        if (file.type.startsWith('image/')) {
          processImageToThumbnail(file).then(base64Thumb => {
            onAddImage(node.id, base64Thumb);
          });
          imageProcessed = true;
        }
      }
      if (imageProcessed) return;
    }
    const draggedId = e.dataTransfer.getData('text/plain');
    const finalIntent = dropIntent;
    if (draggedId && draggedId !== node.id && draggedId.length === 7) {
      onMoveNode(draggedId, node.id, finalIntent);
    }
  };
  const handleImageDragStart = (e, imageId) => {
    if (isLocked) {
      e.preventDefault();
      return;
    }
    e.stopPropagation();
    e.dataTransfer.setData('mindflow/image', JSON.stringify({
      sourceNodeId: node.id,
      imageId
    }));
    e.dataTransfer.effectAllowed = 'move';
  };
  const handleImageDragOver = (e, targetImageId) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    const rect = e.currentTarget.getBoundingClientRect();
    const y = (e.clientY || e.touches && e.touches[0].clientY || 0) - rect.top;
    const position = y < rect.height / 2 ? 'before' : 'after';
    setImageDropIntent({
      id: targetImageId,
      position
    });
  };
  const handleImageDragLeave = e => {
    e.preventDefault();
    e.stopPropagation();
    setImageDropIntent({
      id: null,
      position: 'none'
    });
  };
  const handleImageDrop = (e, targetImageId) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLocked) return;
    const finalIntent = imageDropIntent;
    setImageDropIntent({
      id: null,
      position: 'none'
    });
    const imgDataStr = e.dataTransfer.getData('mindflow/image');
    if (imgDataStr) {
      try {
        const {
          sourceNodeId,
          imageId
        } = JSON.parse(imgDataStr);
        if (sourceNodeId && imageId && imageId !== targetImageId) {
          onMoveImage(sourceNodeId, imageId, node.id, targetImageId, finalIntent.position);
        }
      } catch (err) {}
    }
  };
  const handleImageResizeStart = (e, imageId, startWidth) => {
    if (isLocked) return;
    e.stopPropagation();
    e.preventDefault();
    const startX = e.clientX || e.touches && e.touches[0].clientX || 0;
    const baseWidth = localWidthsRef.current[imageId] || startWidth || 150;
    const handleMove = moveEvent => {
      const clientX = moveEvent.clientX || moveEvent.touches && moveEvent.touches[0].clientX || 0;
      const deltaX = (clientX - startX) / zoom;
      localWidthsRef.current[imageId] = Math.max(50, baseWidth + deltaX);
      setForceRender(prev => prev + 1);
    };
    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('touchend', handleUp);
      document.body.style.cursor = '';
      if (localWidthsRef.current[imageId]) {
        onResizeImage(node.id, imageId, localWidthsRef.current[imageId]);
      }
    };
    document.body.style.cursor = 'se-resize';
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('touchmove', handleMove, {
      passive: false
    });
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('touchend', handleUp);
  };
  const hasChildren = node.children && node.children.length > 0;
  const activeColor = branchColor || '#333333';
  let dragStyles = 'border-[#222] hover:-translate-y-0.5 hover:border-[#444] shadow-lg';
  let dragInlineStyle = {};
  if (dropIntent === 'inside' && !isLocked) {
    dragStyles = 'scale-105 ring-1';
    dragInlineStyle = {
      boxShadow: `0 0 20px ${activeColor}40`,
      '--tw-ring-color': activeColor
    };
  } else if (dropIntent === 'before' && !isLocked) {
    dragStyles = 'border-l-4 scale-105';
    dragInlineStyle = {
      borderLeftColor: activeColor,
      boxShadow: `-5px 0 15px ${activeColor}40`
    };
  } else if (dropIntent === 'after' && !isLocked) {
    dragStyles = 'border-r-4 scale-105';
    dragInlineStyle = {
      borderRightColor: activeColor,
      boxShadow: `5px 0 15px ${activeColor}40`
    };
  }
  const tutorialNudgeStyles = isRoot && isTutorialActive ? 'ring-2 ring-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.4)]' : '';
  const linkingGlowStyles = linkingSource === node.id ? 'ring-2 ring-purple-500 shadow-[0_0_25px_rgba(168,85,247,0.6)] scale-105' : '';
  const lockedStyles = isLocked ? 'opacity-80 grayscale-[30%] bg-[#080808] border-[#1a1a1a]' : 'bg-[#0a0a0a]';
  const controlsVisibility = isRoot && isTutorialActive ? 'opacity-100 pointer-events-auto' : 'opacity-100 pointer-events-auto md:opacity-0 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:pointer-events-auto';
  const plusIcon = React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.75",
    strokeLinecap: "round"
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
  return React.createElement("div", {
    className: `relative group flex flex-col items-center ${isEditing ? 'z-[100]' : isHovered ? 'z-40' : 'z-10'}`,
    onDragOver: handleDragOver,
    onDragEnter: handleDragEnter,
    onDragLeave: handleDragLeave,
    onDrop: handleDrop
  }, isEditing && showToolbar && React.createElement("div", {
    "data-html2canvas-ignore": "true",
    className: "absolute -top-14 z-50 flex items-center bg-[#181818] border border-[#2a2a2a] rounded-full shadow-2xl animate-fadeIn px-2 py-1.5 min-w-max text-gray-300 pointer-events-auto"
  }, React.createElement("div", {
    className: `flex items-center space-x-1 ${isLocked ? 'opacity-30 pointer-events-none' : ''}`
  }, React.createElement("div", {
    className: "relative"
  }, React.createElement("button", {
    onMouseDown: e => {
      e.preventDefault();
      setActiveMenu(activeMenu === 'color' ? null : 'color');
    },
    className: "flex items-center space-x-1 px-2 py-1 rounded-full hover:bg-[#2a2a2a] transition-colors"
  }, React.createElement("div", {
    className: "w-3.5 h-3.5 rounded-full bg-white border border-[#333]"
  }), React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }))), activeMenu === 'color' && React.createElement("div", {
    className: "absolute top-full left-0 mt-2 bg-[#1a1a1a] border border-[#333] rounded-xl shadow-xl p-1 flex space-x-1 z-50"
  }, TEXT_COLORS.map(c => React.createElement("button", {
    key: c.name,
    onMouseDown: e => execCommand('foreColor', e, c.hex),
    title: c.name,
    className: "w-6 h-6 rounded-full hover:scale-110 transition-transform",
    style: {
      backgroundColor: c.hex,
      border: '1px solid #333'
    }
  })))), React.createElement("div", {
    className: "w-px h-4 bg-[#333] mx-1"
  }), React.createElement("div", {
    className: "relative"
  }, React.createElement("button", {
    onMouseDown: e => {
      e.preventDefault();
      setActiveMenu(activeMenu === 'font' ? null : 'font');
    },
    className: "flex items-center space-x-1 px-2 py-1 rounded-full hover:bg-[#2a2a2a] transition-colors text-sm"
  }, React.createElement("span", {
    className: "font-serif"
  }, "Aa"), React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }))), activeMenu === 'font' && React.createElement("div", {
    className: "absolute top-full left-0 mt-2 bg-[#1a1a1a] border border-[#333] rounded-xl shadow-xl flex flex-col z-50 overflow-hidden w-32"
  }, FONTS.map(f => React.createElement("button", {
    key: f.name,
    onMouseDown: e => execCommand('fontName', e, f.value),
    className: "px-3 py-2 text-xs text-left hover:bg-[#2a2a2a] transition-colors",
    style: {
      fontFamily: f.value
    }
  }, f.name)))), React.createElement("div", {
    className: "w-px h-4 bg-[#333] mx-1"
  }), React.createElement("div", {
    className: "relative"
  }, React.createElement("button", {
    onMouseDown: e => {
      e.preventDefault();
      setActiveMenu(activeMenu === 'size' ? null : 'size');
    },
    className: "flex items-center space-x-1 px-2 py-1 rounded-full hover:bg-[#2a2a2a] transition-colors text-xs font-medium"
  }, React.createElement("span", null, "Size"), React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }))), activeMenu === 'size' && React.createElement("div", {
    className: "absolute top-full left-0 mt-2 bg-[#1a1a1a] border border-[#333] rounded-xl shadow-xl flex flex-col z-50 overflow-hidden w-24"
  }, SIZES.map(s => React.createElement("button", {
    key: s.name,
    onMouseDown: e => execCommand('fontSize', e, s.cmdValue),
    className: "px-3 py-2 text-xs text-left hover:bg-[#2a2a2a] transition-colors"
  }, s.name)))), React.createElement("div", {
    className: "w-px h-4 bg-[#333] mx-1"
  }), React.createElement("div", {
    className: "relative"
  }, React.createElement("button", {
    onMouseDown: e => {
      e.preventDefault();
      setActiveMenu(activeMenu === 'align' ? null : 'align');
    },
    className: "flex items-center space-x-1 px-2 py-1 rounded-full hover:bg-[#2a2a2a] transition-colors"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("line", {
    x1: "3",
    y1: "6",
    x2: "21",
    y2: "6"
  }), React.createElement("line", {
    x1: "3",
    y1: "12",
    x2: "15",
    y2: "12"
  }), React.createElement("line", {
    x1: "3",
    y1: "18",
    x2: "18",
    y2: "18"
  })), React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }))), activeMenu === 'align' && React.createElement("div", {
    className: "absolute top-full left-0 mt-2 bg-[#1a1a1a] border border-[#333] rounded-xl shadow-xl flex space-x-1 p-1 z-50"
  }, React.createElement("button", {
    onMouseDown: e => execCommand('justifyLeft', e),
    className: "p-1.5 rounded hover:bg-[#2a2a2a]",
    title: "Align Left"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("line", {
    x1: "3",
    y1: "6",
    x2: "21",
    y2: "6"
  }), React.createElement("line", {
    x1: "3",
    y1: "12",
    x2: "15",
    y2: "12"
  }), React.createElement("line", {
    x1: "3",
    y1: "18",
    x2: "18",
    y2: "18"
  }))), React.createElement("button", {
    onMouseDown: e => execCommand('justifyCenter', e),
    className: "p-1.5 rounded hover:bg-[#2a2a2a]",
    title: "Align Center"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("line", {
    x1: "3",
    y1: "6",
    x2: "21",
    y2: "6"
  }), React.createElement("line", {
    x1: "3",
    y1: "12",
    x2: "21",
    y2: "12"
  }), React.createElement("line", {
    x1: "3",
    y1: "18",
    x2: "21",
    y2: "18"
  }))), React.createElement("button", {
    onMouseDown: e => execCommand('justifyRight', e),
    className: "p-1.5 rounded hover:bg-[#2a2a2a]",
    title: "Align Right"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, React.createElement("line", {
    x1: "3",
    y1: "6",
    x2: "21",
    y2: "6"
  }), React.createElement("line", {
    x1: "9",
    y1: "12",
    x2: "21",
    y2: "12"
  }), React.createElement("line", {
    x1: "6",
    y1: "18",
    x2: "21",
    y2: "18"
  }))))), React.createElement("div", {
    className: "w-px h-4 bg-[#333] mx-1"
  }), React.createElement("button", {
    onMouseDown: e => execCommand('bold', e),
    className: "w-7 h-7 rounded hover:bg-[#2a2a2a] flex items-center justify-center font-bold",
    title: "Bold"
  }, "B"), React.createElement("button", {
    onMouseDown: e => execCommand('strikeThrough', e),
    className: "w-7 h-7 rounded hover:bg-[#2a2a2a] flex items-center justify-center",
    title: "Strikethrough"
  }, React.createElement("span", {
    className: "line-through text-sm font-medium"
  }, "S")), React.createElement("button", {
    onMouseDown: e => execCommand('createLink', e),
    className: "w-7 h-7 rounded hover:bg-[#2a2a2a] flex items-center justify-center",
    title: "Link"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
  }), React.createElement("path", {
    d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
  }))), React.createElement("button", {
    onMouseDown: e => execCommand('removeFormat', e),
    className: "w-7 h-7 rounded hover:bg-[#2a2a2a] flex items-center justify-center opacity-70 hover:opacity-100",
    title: "Clear Formatting"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M4 7h16M4 12h10M4 17h6"
  }), React.createElement("line", {
    x1: "18",
    y1: "10",
    x2: "22",
    y2: "14"
  }), React.createElement("line", {
    x1: "22",
    y1: "10",
    x2: "18",
    y2: "14"
  }))), React.createElement("button", {
    onMouseDown: e => execCommand('unlink', e),
    className: "w-7 h-7 rounded hover:bg-[#2a2a2a] flex items-center justify-center opacity-60 hover:opacity-100",
    title: "Unlink"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M18.36 6.64a9 9 0 0 1-1.41 11.26s-1.41 1.42-3.53 3.54a5 5 0 0 1-7.07-7.07l1.41-1.42M14.12 14.12A5 5 0 0 0 10.59 10.6M6.64 18.36 18.36 6.64M5.64 5.64l.01-.01M2.12 2.12l19.76 19.76"
  }))), React.createElement("button", {
    onMouseDown: e => execCommand('insertUnorderedList', e),
    className: "w-7 h-7 rounded hover:bg-[#2a2a2a] flex items-center justify-center",
    title: "Bullet List"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("line", {
    x1: "8",
    y1: "6",
    x2: "21",
    y2: "6"
  }), React.createElement("line", {
    x1: "8",
    y1: "12",
    x2: "21",
    y2: "12"
  }), React.createElement("line", {
    x1: "8",
    y1: "18",
    x2: "21",
    y2: "18"
  }), React.createElement("line", {
    x1: "3",
    y1: "6",
    x2: "3.01",
    y2: "6"
  }), React.createElement("line", {
    x1: "3",
    y1: "12",
    x2: "3.01",
    y2: "12"
  }), React.createElement("line", {
    x1: "3",
    y1: "18",
    x2: "3.01",
    y2: "18"
  })))), React.createElement("div", {
    className: "w-px h-5 bg-[#333] mx-2"
  }), React.createElement("div", {
    className: "flex items-center space-x-1"
  }, !isRoot && React.createElement("button", {
    onMouseDown: e => {
      e.preventDefault();
      onRemove(node.id);
    },
    className: "w-7 h-7 rounded hover:bg-rose-900/30 text-gray-400 hover:text-rose-400 flex items-center justify-center transition-colors",
    title: "Delete Node"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("polyline", {
    points: "3 6 5 6 21 6"
  }), React.createElement("path", {
    d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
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
  }))))), React.createElement("div", {
    id: `node-${node.id}`,
    draggable: !isEditing && !isRoot && !isLocked,
    onDragStart: handleDragStart,
    onClick: enableEditing,
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    style: {
      boxShadow: isHovered && !isEditing && linkingSource !== node.id ? `0 0 15px ${activeColor}30` : undefined,
      borderColor: isEditing && !isLocked ? activeColor : undefined,
      maxWidth: `min(${calculatedMaxWidth}px, 90vw)`,
      width: maxImgWidth || textContentWidth > 0 ? 'max-content' : undefined,
      ...dragInlineStyle
    },
    className: `
                  relative z-20 
                  flex flex-col items-center justify-center min-w-[100px] 
                  px-6 py-3 border border-[#222] text-[#e0e0e0]
                  transition-all duration-300 rounded-2xl
                  ${dragStyles}
                  ${tutorialNudgeStyles}
                  ${linkingGlowStyles}
                  ${lockedStyles}
                  ${!isEditing && !isRoot && !isLocked ? 'cursor-grab active:cursor-grabbing' : ''}
                  ${node.isCollapsed ? 'border-dashed border-[#444] text-[#888] bg-[#050505]' : ''}
                `
  }, React.createElement("div", {
    ref: textRef,
    contentEditable: isEditing && !isLocked,
    suppressContentEditableWarning: true,
    onBlur: handleBlur,
    onKeyDown: handleKeyDown,
    onKeyUp: checkToolbarVisibility,
    onMouseUp: checkToolbarVisibility,
    onDoubleClick: handleDoubleClick,
    onPaste: handlePaste,
    className: `node-text-container outline-none w-full text-center font-medium leading-tight text-sm tracking-wide ${isEditing && !isLocked ? 'cursor-text text-white' : 'pointer-events-none'}`,
    style: {
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-word'
    },
    dangerouslySetInnerHTML: {
      __html: sanitizeMindFlowHtml(node.text)
    }
  }), node.images && node.images.length > 0 && React.createElement("div", {
    className: "flex flex-col gap-2 mt-3 w-full items-center"
  }, node.images.map(img => {
    const isDropTarget = imageDropIntent.id === img.id;
    let dropIndicatorClass = "";
    let dropIndicatorStyle = {};
    if (isDropTarget) {
      dropIndicatorClass = imageDropIntent.position === 'before' ? 'border-t-4 scale-105' : 'border-b-4 scale-105';
      dropIndicatorStyle = imageDropIntent.position === 'before' ? {
        borderTopColor: activeColor
      } : {
        borderBottomColor: activeColor
      };
    }
    const displayWidth = localWidthsRef.current[img.id] || img.width || 150;
    return React.createElement("div", {
      key: img.id,
      draggable: !isEditing && !isLocked,
      onDragStart: e => handleImageDragStart(e, img.id),
      onDragOver: e => handleImageDragOver(e, img.id),
      onDragEnter: e => {
        e.preventDefault();
        e.stopPropagation();
      },
      onDragLeave: handleImageDragLeave,
      onDrop: e => handleImageDrop(e, img.id),
      className: `relative group/preview rounded-lg transition-all duration-200 ${!isEditing && !isLocked ? 'cursor-grab active:cursor-grabbing' : ''} ${dropIndicatorClass}`,
      style: {
        width: displayWidth,
        ...dropIndicatorStyle
      }
    }, React.createElement("img", {
      src: img.url,
      alt: "Thumbnail Preview",
      className: "w-full rounded-lg border border-[#222] object-contain select-none shadow-md pointer-events-none",
      draggable: "false"
    }), !isEditing && !isLocked && React.createElement("div", {
      className: "absolute -bottom-2 -right-2 w-5 h-5 bg-[#222] border border-[#444] rounded-full cursor-se-resize opacity-0 group-hover/preview:opacity-100 flex items-center justify-center z-30 shadow-lg hover:bg-[#333] transition-opacity",
      onPointerDown: e => handleImageResizeStart(e, img.id, img.width),
      title: "Resize preview"
    }, React.createElement("span", {
      className: "text-[10px] text-gray-400"
    }, "\u2921")), !isEditing && !isLocked && React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        onRemoveImage(node.id, img.id);
      },
      className: "absolute -top-2 -right-2 w-5 h-5 bg-rose-900 border border-rose-500 rounded-full cursor-pointer opacity-0 group-hover/preview:opacity-100 flex items-center justify-center z-30 shadow-lg text-rose-300 hover:bg-rose-700 transition-opacity",
      title: "Remove image preview"
    }, React.createElement("span", {
      className: "text-[10px] font-bold"
    }, "\u2715")));
  })), node.isCollapsed && hasChildren && React.createElement("div", {
    className: "mt-2 flex gap-1 justify-center pointer-events-none"
  }, React.createElement("div", {
    className: "w-1.5 h-1.5 rounded-full bg-[#555]"
  }), React.createElement("div", {
    className: "w-1.5 h-1.5 rounded-full bg-[#555]"
  }), React.createElement("div", {
    className: "w-1.5 h-1.5 rounded-full bg-[#555]"
  }))), !isLocked && !isEditing && React.createElement(React.Fragment, null, React.createElement("button", {
    "data-html2canvas-ignore": "true",
    "data-add-dir": "above",
    onPointerDown: e => e.stopPropagation(),
    onClick: e => {
      e.stopPropagation();
      onAdd(node.id, 'above');
    },
    className: `${controlsVisibility} absolute -top-4 left-1/2 -translate-x-1/2 z-30 w-6 h-6 rounded-full bg-[#111] border border-[#333] text-gray-300 hover:bg-[#222] hover:text-white hover:border-[#555] hover:scale-110 shadow-lg flex items-center justify-center transition-[transform,color,background-color,border-color,opacity] duration-150`,
    title: isRoot ? "Add Parent Above" : "Add Node Above",
    "aria-label": isRoot ? "Add parent node above" : "Add node above"
  }, plusIcon), !isRoot && React.createElement("button", {
    "data-html2canvas-ignore": "true",
    "data-add-dir": "left",
    onPointerDown: e => e.stopPropagation(),
    onClick: e => {
      e.stopPropagation();
      onAdd(node.id, 'left');
    },
    className: `${controlsVisibility} absolute -left-4 top-1/2 -translate-y-1/2 z-30 w-6 h-6 rounded-full bg-[#111] border border-[#333] text-gray-300 hover:bg-[#222] hover:text-white hover:border-[#555] hover:scale-110 shadow-lg flex items-center justify-center transition-[transform,color,background-color,border-color,opacity] duration-150`,
    title: "Add Sibling Left",
    "aria-label": "Add sibling node left"
  }, plusIcon), !isRoot && React.createElement("button", {
    "data-html2canvas-ignore": "true",
    "data-add-dir": "right",
    onPointerDown: e => e.stopPropagation(),
    onClick: e => {
      e.stopPropagation();
      onAdd(node.id, 'right');
    },
    className: `${controlsVisibility} absolute -right-4 top-1/2 -translate-y-1/2 z-30 w-6 h-6 rounded-full bg-[#111] border border-[#333] text-gray-300 hover:bg-[#222] hover:text-white hover:border-[#555] hover:scale-110 shadow-lg flex items-center justify-center transition-[transform,color,background-color,border-color,opacity] duration-150`,
    title: "Add Sibling Right",
    "aria-label": "Add sibling node right"
  }, plusIcon), !hasChildren ? React.createElement("button", {
    "data-html2canvas-ignore": "true",
    "data-add-dir": "below",
    onPointerDown: e => e.stopPropagation(),
    onClick: e => {
      e.stopPropagation();
      onAdd(node.id, 'below');
    },
    className: `${controlsVisibility} absolute -bottom-4 left-1/2 -translate-x-1/2 z-30 w-6 h-6 rounded-full bg-[#111] border border-[#333] text-gray-300 hover:bg-[#222] hover:text-white hover:border-[#555] hover:scale-110 shadow-lg flex items-center justify-center transition-[transform,color,background-color,border-color,opacity] duration-150`,
    title: "Add Child Below",
    "aria-label": "Add child node below"
  }, plusIcon) : React.createElement("div", {
    "data-html2canvas-ignore": "true",
    className: `${controlsVisibility} absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-0.5 z-30 bg-[#111] p-0.5 rounded-full border border-[#333] shadow-lg transition-[transform,color,background-color,border-color,opacity] duration-150`
  }, React.createElement("button", {
    "data-add-dir": "below",
    onPointerDown: e => e.stopPropagation(),
    onClick: e => {
      e.stopPropagation();
      onAdd(node.id, 'below');
    },
    className: "w-6 h-6 rounded-full bg-[#1a1a1a] text-gray-300 flex items-center justify-center hover:bg-[#2a2a2a] hover:text-white transition-[transform,color,background-color,border-color,opacity] duration-150",
    title: "Add Child Below",
    "aria-label": "Add child node below"
  }, plusIcon), React.createElement("button", {
    onPointerDown: e => e.stopPropagation(),
    onClick: e => {
      e.stopPropagation();
      onToggleCollapse(node.id);
    },
    className: `w-6 h-6 rounded-full flex items-center justify-center text-xs transition-[transform,color,background-color,border-color,opacity] duration-150 ${node.isCollapsed ? 'bg-amber-900/50 text-amber-400 hover:bg-amber-900' : 'bg-[#1a1a1a] text-gray-300 hover:bg-[#2a2a2a] hover:text-white'}`,
    title: node.isCollapsed ? "Expand Branches" : "Collapse Branches",
    "aria-label": node.isCollapsed ? "Expand branches" : "Collapse branches"
  }, node.isCollapsed ? '↓' : '↑'))));
};
const TreeNode = ({
  node,
  zoom,
  index = 0,
  totalSiblings = 1,
  depth = 0,
  inheritedColor,
  onUpdate,
  onAddImage,
  onRemoveImage,
  onResizeImage,
  onMoveImage,
  onAdd,
  onRemove,
  onMoveNode,
  onToggleCollapse,
  onToggleLock,
  isTutorialActive,
  linkingSource,
  onNodeLinkClick
}) => {
  const isFirst = index === 0;
  const isLast = index === totalSiblings - 1;
  const isMiddle = !isFirst && !isLast;
  const isOnlyChild = totalSiblings === 1;
  let currentColor = inheritedColor;
  if (depth === 1) currentColor = BRANCH_COLORS[index % BRANCH_COLORS.length];else if (depth === 0) currentColor = '#333333';
  return React.createElement("li", {
    className: "relative",
    style: {
      '--line-color': currentColor
    }
  }, !isFirst && !isOnlyChild && React.createElement("div", {
    "data-html2canvas-patch": true,
    className: "absolute top-0 left-0 -translate-x-1/2 w-4 h-[2px] z-0 pointer-events-none transition-colors duration-300",
    style: {
      backgroundColor: 'var(--line-color)'
    }
  }), isMiddle && React.createElement("div", {
    "data-html2canvas-patch": true,
    className: "absolute top-0 left-1/2 -translate-x-1/2 w-4 h-[2px] z-0 pointer-events-none transition-colors duration-300",
    style: {
      backgroundColor: 'var(--line-color)'
    }
  }), React.createElement(EditableNode, {
    node: node,
    zoom: zoom,
    branchColor: currentColor,
    onUpdate: onUpdate,
    onAddImage: onAddImage,
    onRemoveImage: onRemoveImage,
    onResizeImage: onResizeImage,
    onMoveImage: onMoveImage,
    onAdd: onAdd,
    onRemove: onRemove,
    onMoveNode: onMoveNode,
    onToggleCollapse: onToggleCollapse,
    onToggleLock: onToggleLock,
    isTutorialActive: isTutorialActive,
    linkingSource: linkingSource,
    onNodeLinkClick: onNodeLinkClick
  }), node.children && node.children.length > 0 && !node.isCollapsed && React.createElement("ul", null, node.children.map((child, childIndex) => React.createElement(TreeNode, {
    key: child.id,
    node: child,
    zoom: zoom,
    index: childIndex,
    totalSiblings: node.children.length,
    depth: depth + 1,
    inheritedColor: currentColor,
    onUpdate: onUpdate,
    onAddImage: onAddImage,
    onRemoveImage: onRemoveImage,
    onResizeImage: onResizeImage,
    onMoveImage: onMoveImage,
    onAdd: onAdd,
    onRemove: onRemove,
    onMoveNode: onMoveNode,
    onToggleCollapse: onToggleCollapse,
    onToggleLock: onToggleLock,
    isTutorialActive: isTutorialActive,
    linkingSource: linkingSource,
    onNodeLinkClick: onNodeLinkClick
  }))));
};
const CustomLinkLines = ({
  links,
  zoom,
  pan,
  data,
  onRemoveLink
}) => {
  const [positions, setPositions] = useState([]);
  useEffect(() => {
    const updatePositions = () => {
      if (!links || links.length === 0) {
        setPositions([]);
        return;
      }
      const container = document.getElementById('tree-wrapper');
      if (!container) return;
      const containerRect = container.getBoundingClientRect();
      const allObstacles = Array.from(document.querySelectorAll('[id^="node-"]')).map(el => {
        const r = el.getBoundingClientRect();
        return {
          id: el.id,
          left: (r.left - containerRect.left) / zoom,
          right: (r.right - containerRect.left) / zoom,
          top: (r.top - containerRect.top) / zoom,
          bottom: (r.bottom - containerRect.top) / zoom
        };
      });
      const newPos = links.map((link, index) => {
        const srcEl = document.getElementById(`node-${link.source}`);
        const tgtEl = document.getElementById(`node-${link.target}`);
        if (!srcEl || !tgtEl) return null;
        const srcColor = getComputedStyle(srcEl.closest('li')).getPropertyValue('--line-color').trim() || '#a855f7';
        const tgtColor = getComputedStyle(tgtEl.closest('li')).getPropertyValue('--line-color').trim() || '#a855f7';
        const srcRect = srcEl.getBoundingClientRect();
        const tgtRect = tgtEl.getBoundingClientRect();
        const sL = (srcRect.left - containerRect.left) / zoom;
        const sR = (srcRect.right - containerRect.left) / zoom;
        const sT = (srcRect.top - containerRect.top) / zoom;
        const sB = (srcRect.bottom - containerRect.top) / zoom;
        const tL = (tgtRect.left - containerRect.left) / zoom;
        const tR = (tgtRect.right - containerRect.left) / zoom;
        const tT = (tgtRect.top - containerRect.top) / zoom;
        const tB = (tgtRect.bottom - containerRect.top) / zoom;
        const srcX = (sL + sR) / 2;
        const srcY = (sT + sB) / 2;
        const tgtX = (tL + tR) / 2;
        const tgtY = (tT + tB) / 2;
        const pad = 25;
        let pathD = "";
        let midX = 0,
          midY = 0;
        const spreadFactor = index % 8;
        const spreadDir = index % 2 === 0 ? 1 : -1;
        const spreadOffset = spreadFactor * 15 * spreadDir;
        const laneOffset = spreadFactor * 12 * spreadDir;
        if (Math.abs(srcY - tgtY) < 50) {
          const directObstacles = allObstacles.filter(o => o.id !== `node-${link.source}` && o.id !== `node-${link.target}` && o.bottom > Math.min(srcY, tgtY) - pad && o.top < Math.max(srcY, tgtY) + pad && o.right > Math.min(srcX, tgtX) && o.left < Math.max(srcX, tgtX));
          if (directObstacles.length === 0) {
            const ctrlY = Math.min(sT, tT) - 30 + spreadOffset;
            pathD = `M ${srcX} ${srcY} Q ${(srcX + tgtX) / 2} ${ctrlY} ${tgtX} ${tgtY}`;
            midX = (srcX + tgtX) / 2;
            midY = (srcY + tgtY) / 2 - 15 + spreadOffset / 2;
          } else {
            const detourY = Math.min(...directObstacles.map(o => o.top)) - 40 - Math.abs(spreadOffset);
            pathD = `M ${srcX} ${srcY} C ${srcX} ${detourY}, ${tgtX} ${detourY}, ${tgtX} ${tgtY}`;
            midX = (srcX + tgtX) / 2;
            midY = detourY;
          }
        } else {
          const directObstacles = allObstacles.filter(o => o.id !== `node-${link.source}` && o.id !== `node-${link.target}` && o.bottom > Math.min(srcY, tgtY) + pad && o.top < Math.max(srcY, tgtY) - pad && o.right > Math.min(srcX, tgtX) - pad && o.left < Math.max(srcX, tgtX) + pad);
          if (directObstacles.length === 0) {
            const sSpread = spreadOffset * 1.5;
            pathD = `M ${srcX} ${srcY} C ${srcX + sSpread} ${(srcY + tgtY) / 2}, ${tgtX - sSpread} ${(srcY + tgtY) / 2}, ${tgtX} ${tgtY}`;
            midX = (srcX + tgtX) / 2;
            midY = (srcY + tgtY) / 2;
          } else {
            const minLeft = Math.min(...directObstacles.map(o => o.left));
            const maxRight = Math.max(...directObstacles.map(o => o.right));
            const laneLeft = minLeft - 40 - Math.abs(laneOffset);
            const laneRight = maxRight + 40 + Math.abs(laneOffset);
            const midTargetX = (srcX + tgtX) / 2;
            const chosenLaneX = Math.abs(midTargetX - laneLeft) < Math.abs(midTargetX - laneRight) ? laneLeft : laneRight;
            const safeSrcY = srcY <= tgtY ? sB + pad : sT - pad;
            const safeTgtY = srcY <= tgtY ? tT - pad : tB + pad;
            const midPointY = (srcY + tgtY) / 2;
            pathD = `M ${srcX} ${srcY} 
                                         C ${srcX} ${safeSrcY}, ${chosenLaneX} ${safeSrcY}, ${chosenLaneX} ${midPointY} 
                                         C ${chosenLaneX} ${safeTgtY}, ${tgtX} ${safeTgtY}, ${tgtX} ${tgtY}`;
            midX = chosenLaneX;
            midY = midPointY;
          }
        }
        return {
          ...link,
          srcX,
          srcY,
          tgtX,
          tgtY,
          srcColor,
          tgtColor,
          pathD,
          midX,
          midY
        };
      }).filter(Boolean);
      setPositions(newPos);
    };
    updatePositions();
    const observer = new MutationObserver(updatePositions);
    const tree = document.getElementById('tree-wrapper');
    if (tree) observer.observe(tree, {
      childList: true,
      subtree: true,
      attributes: true
    });
    window.addEventListener('resize', updatePositions);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePositions);
    };
  }, [links, zoom, pan, data]);
  if (!positions.length) return null;
  return React.createElement("svg", {
    className: "absolute inset-0 w-full h-full pointer-events-none z-0",
    style: {
      overflow: 'visible'
    }
  }, React.createElement("defs", null, positions.map(pos => React.createElement("linearGradient", {
    key: `grad-${pos.id}`,
    id: `grad-${pos.id}`,
    gradientUnits: "userSpaceOnUse",
    x1: pos.srcX,
    y1: pos.srcY,
    x2: pos.tgtX,
    y2: pos.tgtY
  }, React.createElement("stop", {
    offset: "0%",
    stopColor: pos.srcColor
  }), React.createElement("stop", {
    offset: "100%",
    stopColor: pos.tgtColor
  })))), positions.map(pos => {
    return React.createElement("g", {
      key: pos.id,
      className: "group/link pointer-events-auto cursor-pointer"
    }, React.createElement("path", {
      d: pos.pathD,
      fill: "none",
      stroke: "transparent",
      strokeWidth: "40"
    }), React.createElement("path", {
      d: pos.pathD,
      fill: "none",
      stroke: `url(#grad-${pos.id})`,
      strokeWidth: "3",
      strokeDasharray: "8,8",
      className: "opacity-80 transition-all duration-300 group-hover/link:stroke-[4px]",
      style: {
        filter: `drop-shadow(0 0 6px ${pos.srcColor}60)`
      }
    }), React.createElement("g", {
      "data-html2canvas-ignore": "true",
      onClick: e => {
        e.stopPropagation();
        onRemoveLink(pos.id);
      },
      className: "opacity-0 group-hover/link:opacity-100 transition-opacity duration-200 cursor-pointer drop-shadow-xl"
    }, React.createElement("circle", {
      cx: pos.midX,
      cy: pos.midY,
      r: "14",
      fill: "#ef4444",
      className: "transition-colors hover:fill-red-500"
    }), React.createElement("path", {
      d: `M ${pos.midX - 5} ${pos.midY - 5} L ${pos.midX + 5} ${pos.midY + 5} M ${pos.midX + 5} ${pos.midY - 5} L ${pos.midX - 5} ${pos.midY + 5}`,
      stroke: "#ffffff",
      strokeWidth: "2.5",
      strokeLinecap: "round",
      className: "pointer-events-none"
    })));
  }));
};
const App = () => {
  const [state, setState] = useState({
    history: [initialData],
    index: 0
  });
  const data = state.history[state.index];
  const [lastSavedIndex, setLastSavedIndex] = useState(0);
  const isDirty = state.index !== lastSavedIndex;
  const [isRestored, setIsRestored] = useState(false);
  const [isInstructionsCollapsed, setIsInstructionsCollapsed] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [isOnboarding, setIsOnboarding] = useState(true);
  const [linkingSource, setLinkingSource] = useState(null);
  const [showCustomLinks, setShowCustomLinks] = useState(true);
  const hasAutoCollapsed = useRef(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBrowserFullscreen, setIsBrowserFullscreen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({
    x: 0,
    y: 0
  });
  const [isPanning, setIsPanning] = useState(false);
  const fileInputRef = useRef(null);
  const containerRef = useRef(null);
  const panTracker = useRef({
    startX: 0,
    startY: 0,
    initialPanX: 0,
    initialPanY: 0
  });
  const touchZoomTracker = useRef({
    initialDistance: 0,
    initialZoom: 1
  });
  useEffect(() => {
    loadFromDB('autosave_session').then(savedData => {
      if (savedData && savedData.id === 'root') {
        setState({
          history: [migrateLegacyData(savedData)],
          index: 0
        });
        showToast("Session restored from local cache.");
        setTimeout(() => handleZoomFit(), 150);
      }
      setIsRestored(true);
    });
  }, []);
  useEffect(() => {
    if (!isRestored) return;
    const timer = setTimeout(() => {
      saveToDB('autosave_session', data);
    }, 1000);
    return () => clearTimeout(timer);
  }, [data, isRestored]);
  const showToast = msg => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };
  const saveBoard = () => {
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'architecture-flow.board';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setLastSavedIndex(state.index);
    showToast("Board downloaded.");
  };
  useEffect(() => {
    const handleEsc = e => {
      if (e.key === 'Escape') setLinkingSource(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);
  const handleNodeLinkClick = (e, id) => {
    e.stopPropagation();
    if (!showCustomLinks) setShowCustomLinks(true);
    if (!linkingSource) {
      setLinkingSource(id);
      showToast("Select target node to link. (Cmd/Ctrl + Click again to cancel)");
    } else {
      if (linkingSource === id) {
        setLinkingSource(null);
      } else {
        toggleLink(linkingSource, id);
        setLinkingSource(null);
      }
    }
  };
  const toggleLink = (sourceId, targetId) => {
    commitData(prevData => {
      const rootNode = {
        ...prevData
      };
      const links = [...(rootNode.links || [])];
      const existingIdx = links.findIndex(l => l.source === sourceId && l.target === targetId || l.source === targetId && l.target === sourceId);
      if (existingIdx > -1) links.splice(existingIdx, 1);else links.push({
        id: generateId(),
        source: sourceId,
        target: targetId
      });
      rootNode.links = links;
      return rootNode;
    });
  };
  const removeLink = linkId => {
    commitData(prevData => {
      const rootNode = {
        ...prevData
      };
      rootNode.links = (rootNode.links || []).filter(l => l.id !== linkId);
      return rootNode;
    });
  };
  useEffect(() => {
    if (!hasAutoCollapsed.current && (state.history.length > 1 || state.index > 0)) {
      setIsInstructionsCollapsed(true);
      hasAutoCollapsed.current = true;
    }
  }, [state.history.length, state.index]);
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
      setIsBrowserFullscreen(isFS);
    };
    const events = ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange'];
    events.forEach(evt => document.addEventListener(evt, handleFullscreenChange));
    return () => events.forEach(evt => document.removeEventListener(evt, handleFullscreenChange));
  }, []);
  const toggleBrowserFullscreen = () => {
    const docEl = document.documentElement;
    const requestFS = docEl.requestFullscreen || docEl.webkitRequestFullscreen || docEl.mozRequestFullScreen || docEl.msRequestFullscreen;
    const exitFS = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
    if (!isBrowserFullscreen) {
      if (requestFS) {
        const promise = requestFS.call(docEl);
        if (promise !== undefined) {
          promise.catch(err => {
            showToast(`Fullscreen blocked by your browser or hosting environment.`);
          });
        }
      } else showToast('Fullscreen API not supported on this browser.');
    } else {
      if (exitFS) exitFS.call(document);
    }
  };
  const handlePointerDown = e => {
    if (linkingSource && !e.target.closest('[id^="node-"]')) setLinkingSource(null);
    if (!isFullscreen) return;
    if (e.target.closest('.group') || e.target.closest('button') || e.target.closest('[data-html2canvas-ignore="true"]')) return;
    setIsPanning(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    panTracker.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialPanX: pan.x,
      initialPanY: pan.y
    };
  };
  const handlePointerMove = e => {
    if (!isPanning || !isFullscreen) return;
    const dx = e.clientX - panTracker.current.startX;
    const dy = e.clientY - panTracker.current.startY;
    setPan({
      x: panTracker.current.initialPanX + dx / zoom,
      y: panTracker.current.initialPanY + dy / zoom
    });
  };
  const handlePointerUp = e => {
    setIsPanning(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const handleTouchStart = e => {
    if (!isFullscreen || e.touches.length !== 2) return;
    e.preventDefault();
    const rect = containerRef.current.getBoundingClientRect();
    const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
    const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
    const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    touchZoomTracker.current = {
      initialDistance: dist,
      initialZoom: zoom,
      initialPanX: pan.x,
      initialPanY: pan.y,
      cx,
      cy,
      W: rect.width
    };
  };
  const handleTouchMove = e => {
    if (!isFullscreen || e.touches.length !== 2) return;
    e.preventDefault();
    const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    const {
      initialDistance,
      initialZoom,
      initialPanX,
      initialPanY,
      cx,
      cy,
      W
    } = touchZoomTracker.current;
    const scale = dist / initialDistance;
    const newZoom = Math.max(0.15, Math.min(initialZoom * scale, 2.5));
    if (newZoom !== initialZoom) {
      setPan({
        x: initialPanX - (cx - W / 2) * (1 / initialZoom - 1 / newZoom),
        y: initialPanY - cy * (1 / initialZoom - 1 / newZoom)
      });
      setZoom(newZoom);
    }
  };
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleWheel = e => {
      if (!isFullscreen) return;
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const rect = container.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        const zoomDelta = e.deltaY > 0 ? -0.05 : 0.05;
        const newZoom = Math.max(0.15, Math.min(zoom + zoomDelta, 2.5));
        if (newZoom !== zoom) {
          setPan(p => ({
            x: p.x - (cx - rect.width / 2) * (1 / zoom - 1 / newZoom),
            y: p.y - cy * (1 / zoom - 1 / newZoom)
          }));
          setZoom(newZoom);
        }
      } else {
        setPan(p => ({
          x: p.x - e.deltaX / zoom,
          y: p.y - e.deltaY / zoom
        }));
      }
    };
    container.addEventListener('wheel', handleWheel, {
      passive: false
    });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [zoom, isFullscreen]);
  const handleZoomStep = zoomDelta => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cy = rect.height / 2;
    const newZoom = Math.max(0.15, Math.min(zoom + zoomDelta, 2.5));
    if (newZoom !== zoom) {
      setPan(p => ({
        x: p.x,
        y: p.y - cy * (1 / zoom - 1 / newZoom)
      }));
      setZoom(newZoom);
    }
  };
  const handleZoomIn = () => handleZoomStep(0.15);
  const handleZoomOut = () => handleZoomStep(-0.15);
  const handlePanManual = (dx, dy) => {
    setPan(p => ({
      x: p.x + dx / zoom,
      y: p.y + dy / zoom
    }));
  };
  const handleZoomFit = () => {
    const tree = document.getElementById('tree-wrapper');
    if (!tree) return;
    const originalTransform = tree.style.transform;
    tree.style.transform = 'scale(1) translate(0px, 0px)';
    void tree.offsetHeight;
    const treeWidth = tree.scrollWidth;
    const treeHeight = tree.scrollHeight;
    const vpWidth = window.innerWidth;
    const vpHeight = window.innerHeight;
    tree.style.transform = originalTransform;
    const scaleX = vpWidth * 0.85 / treeWidth;
    const scaleY = vpHeight * 0.85 / treeHeight;
    setZoom(Math.max(Math.min(scaleX, scaleY, 1.2), 0.15));
    setPan({
      x: 0,
      y: 0
    });
    showToast("Zoom to Fit Applied");
  };
  const commitData = updater => {
    setState(prev => {
      const currentData = prev.history[prev.index];
      const newData = typeof updater === 'function' ? updater(currentData) : updater;
      let newHistory = prev.history.slice(0, prev.index + 1);
      newHistory.push(newData);
      if (newHistory.length > 50) newHistory = newHistory.slice(newHistory.length - 50);
      return {
        history: newHistory,
        index: newHistory.length - 1
      };
    });
  };
  const undo = () => setState(prev => ({
    ...prev,
    index: Math.max(0, prev.index - 1)
  }));
  const redo = () => setState(prev => ({
    ...prev,
    index: Math.min(prev.history.length - 1, prev.index + 1)
  }));
  const updateNode = (id, newText) => {
    commitData(prevData => {
      const updateTree = node => {
        if (node.id === id) return {
          ...node,
          text: newText
        };
        if (node.children) return {
          ...node,
          children: node.children.map(updateTree)
        };
        return node;
      };
      return updateTree(prevData);
    });
  };
  const addImageToNode = (id, imageUrl) => {
    commitData(prevData => {
      const updateTree = node => {
        if (node.id === id) {
          const newImages = [...(node.images || [])];
          newImages.push({
            id: generateId(),
            url: imageUrl,
            width: 150
          });
          return {
            ...node,
            images: newImages
          };
        }
        if (node.children) return {
          ...node,
          children: node.children.map(updateTree)
        };
        return node;
      };
      return updateTree(prevData);
    });
  };
  const removeImageFromNode = (nodeId, imageId) => {
    commitData(prevData => {
      const updateTree = node => {
        if (node.id === nodeId) return {
          ...node,
          images: (node.images || []).filter(img => img.id !== imageId)
        };
        if (node.children) return {
          ...node,
          children: node.children.map(updateTree)
        };
        return node;
      };
      return updateTree(prevData);
    });
  };
  const resizeNodeImage = (nodeId, imageId, width) => {
    commitData(prevData => {
      const updateTree = node => {
        if (node.id === nodeId) return {
          ...node,
          images: (node.images || []).map(img => img.id === imageId ? {
            ...img,
            width
          } : img)
        };
        if (node.children) return {
          ...node,
          children: node.children.map(updateTree)
        };
        return node;
      };
      return updateTree(prevData);
    });
  };
  const moveImage = (sourceNodeId, sourceImgId, targetNodeId, targetImgId, position) => {
    commitData(prevData => {
      let imgToMove = null;
      const removeAndExtract = node => {
        if (node.id === sourceNodeId) {
          const imgIndex = (node.images || []).findIndex(img => img.id === sourceImgId);
          if (imgIndex > -1) {
            imgToMove = node.images[imgIndex];
            return {
              ...node,
              images: node.images.filter(img => img.id !== sourceImgId)
            };
          }
        }
        if (node.children) return {
          ...node,
          children: node.children.map(removeAndExtract)
        };
        return node;
      };
      const treeWithoutImg = removeAndExtract(prevData);
      if (!imgToMove) return prevData;
      const insertImg = node => {
        if (node.id === targetNodeId) {
          const newImages = [...(node.images || [])];
          if (targetImgId) {
            const targetIndex = newImages.findIndex(img => img.id === targetImgId);
            if (targetIndex > -1) {
              const insertIndex = position === 'before' ? targetIndex : targetIndex + 1;
              newImages.splice(insertIndex, 0, imgToMove);
            } else newImages.push(imgToMove);
          } else newImages.push(imgToMove);
          return {
            ...node,
            images: newImages
          };
        }
        if (node.children) return {
          ...node,
          children: node.children.map(insertImg)
        };
        return node;
      };
      return insertImg(treeWithoutImg);
    });
  };
  const addNode = (targetId, direction = 'below') => {
    if (direction === 'above' && targetId === 'root') {
      const demotedId = generateId();
      if (linkingSource === 'root') setLinkingSource(demotedId);
      commitData(prevData => {
        const {
          links: existingLinks = [],
          ...oldRootProps
        } = prevData;
        const demotedOldRoot = {
          ...oldRootProps,
          id: demotedId
        };
        const remappedLinks = existingLinks.map(l => ({
          ...l,
          source: l.source === 'root' ? demotedId : l.source,
          target: l.target === 'root' ? demotedId : l.target
        }));
        return {
          id: 'root',
          text: 'New Node',
          isCollapsed: false,
          isLocked: false,
          images: [],
          children: [demotedOldRoot],
          links: remappedLinks
        };
      });
      return;
    }
    if ((direction === 'left' || direction === 'right') && targetId === 'root') return;
    const newNode = {
      id: generateId(),
      text: 'New Node',
      isCollapsed: false,
      isLocked: false,
      images: [],
      children: []
    };
    commitData(prevData => {
      const addNodeToTree = node => {
        if (direction === 'below') {
          if (node.id === targetId) return {
            ...node,
            isCollapsed: false,
            children: [...(node.children || []), newNode]
          };
          if (node.children) return {
            ...node,
            children: node.children.map(addNodeToTree)
          };
          return node;
        }
        if (node.children) {
          const targetIndex = node.children.findIndex(c => c.id === targetId);
          if (targetIndex > -1) {
            const newChildren = [...node.children];
            if (direction === 'above') {
              newChildren[targetIndex] = {
                ...newNode,
                children: [newChildren[targetIndex]]
              };
            } else {
              const insertIndex = direction === 'left' ? targetIndex : targetIndex + 1;
              newChildren.splice(insertIndex, 0, newNode);
            }
            return {
              ...node,
              children: newChildren
            };
          }
          return {
            ...node,
            children: node.children.map(addNodeToTree)
          };
        }
        return node;
      };
      return addNodeToTree(prevData);
    });
  };
  const removeNode = idToRemove => {
    commitData(prevData => {
      const removedIds = new Set();
      const collectIds = n => {
        removedIds.add(n.id);
        if (n.children) n.children.forEach(collectIds);
      };
      const removeNodeFromTree = node => {
        if (node.children) {
          const keptChildren = [];
          for (const child of node.children) {
            if (child.id === idToRemove) collectIds(child);else keptChildren.push(removeNodeFromTree(child));
          }
          return {
            ...node,
            children: keptChildren
          };
        }
        return node;
      };
      const updatedTree = removeNodeFromTree(prevData);
      updatedTree.links = (prevData.links || []).filter(l => !removedIds.has(l.source) && !removedIds.has(l.target));
      return updatedTree;
    });
  };
  const toggleCollapse = id => {
    commitData(prevData => {
      const toggleTree = node => {
        if (node.id === id) return {
          ...node,
          isCollapsed: !node.isCollapsed
        };
        if (node.children) return {
          ...node,
          children: node.children.map(toggleTree)
        };
        return node;
      };
      return toggleTree(prevData);
    });
  };
  const toggleLockNode = id => {
    commitData(prevData => {
      const toggleTreeLock = node => {
        if (node.id === id) return {
          ...node,
          isLocked: !(node.isLocked || false)
        };
        if (node.children) return {
          ...node,
          children: node.children.map(toggleTreeLock)
        };
        return node;
      };
      return toggleTreeLock(prevData);
    });
  };
  const moveNode = (draggedId, targetId, position = 'inside') => {
    if (draggedId === targetId || draggedId === 'root') return;
    commitData(prevData => {
      const isDescendant = (tree, sourceId, targetDropId) => {
        let sourceNode = null;
        const findSource = n => {
          if (n.id === sourceId) sourceNode = n;
          if (n.children) n.children.forEach(findSource);
        };
        findSource(tree);
        if (!sourceNode) return false;
        let foundInSource = false;
        const searchTarget = n => {
          if (n.id === targetDropId) foundInSource = true;
          if (n.children) n.children.forEach(searchTarget);
        };
        searchTarget(sourceNode);
        return foundInSource;
      };
      if (isDescendant(prevData, draggedId, targetId)) return prevData;
      let draggedNode = null;
      const removeAndCapture = node => {
        if (node.children) {
          const targetIndex = node.children.findIndex(c => c.id === draggedId);
          if (targetIndex > -1) {
            draggedNode = node.children[targetIndex];
            return {
              ...node,
              children: node.children.filter(c => c.id !== draggedId)
            };
          }
          return {
            ...node,
            children: node.children.map(removeAndCapture)
          };
        }
        return node;
      };
      let treeWithoutDraggedNode = removeAndCapture(prevData);
      if (!draggedNode) return prevData;
      const insertNode = node => {
        if (node.id === targetId && (position === 'inside' || targetId === 'root')) {
          return {
            ...node,
            isCollapsed: false,
            children: [...(node.children || []), draggedNode]
          };
        }
        if (node.children && position !== 'inside') {
          const targetIndex = node.children.findIndex(c => c.id === targetId);
          if (targetIndex > -1) {
            const newChildren = [...node.children];
            const insertIndex = position === 'before' ? targetIndex : targetIndex + 1;
            newChildren.splice(insertIndex, 0, draggedNode);
            return {
              ...node,
              children: newChildren.map(insertNode)
            };
          }
        }
        if (node.children) return {
          ...node,
          children: node.children.map(insertNode)
        };
        return node;
      };
      return insertNode(treeWithoutDraggedNode);
    });
  };
  const captureCanvas = async () => {
    if (!window.html2canvas) {
      showToast("Renderer is still loading. Please try again in a few seconds.");
      return null;
    }
    const treeWrapper = document.getElementById('tree-wrapper');
    const originalTransform = treeWrapper.style.transform;
    const originalTransition = treeWrapper.style.transition;
    const originalWidth = treeWrapper.style.width;
    const originalHeight = treeWrapper.style.height;
    treeWrapper.classList.add('exporting');
    treeWrapper.style.transform = 'scale(1) translate(0px, 0px)';
    treeWrapper.style.transition = 'none';
    treeWrapper.style.width = 'max-content';
    treeWrapper.style.height = 'max-content';
    void treeWrapper.offsetHeight;
    try {
      const canvas = await window.html2canvas(treeWrapper, {
        backgroundColor: '#000000',
        scale: 2,
        logging: false,
        useCORS: true
      });
      return canvas;
    } catch (err) {
      console.error("Capture failed: ", err);
      return null;
    } finally {
      treeWrapper.style.width = originalWidth;
      treeWrapper.style.height = originalHeight;
      treeWrapper.style.transform = originalTransform;
      treeWrapper.style.transition = originalTransition;
      treeWrapper.classList.remove('exporting');
    }
  };
  const exportToPNG = async () => {
    const canvas = await captureCanvas();
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'architecture-flow.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };
  const exportToPDF = async () => {
    if (!window.jspdf) {
      showToast("PDF Renderer is still loading. Please try again.");
      return;
    }
    const canvas = await captureCanvas();
    if (canvas) {
      try {
        const imgData = canvas.toDataURL('image/jpeg', 0.8);
        const {
          jsPDF
        } = window.jspdf;
        const pdf = new jsPDF({
          orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
        pdf.save('architecture-flow.pdf');
      } catch (err) {
        console.error("PDF generation failed:", err);
        showToast("Failed to generate PDF document.");
      }
    }
  };
  const exportToCSV = () => {
    const rows = [];
    const traverseTree = (node, depth, currentPath) => {
      const newPath = [...currentPath];
      while (newPath.length < depth) newPath.push("");
      const rawText = node.text.replace(/<[^>]*>?/gm, '');
      let safeText = rawText.replace(/"/g, '""');
      if (node.images && node.images.length > 0) safeText += ` [Includes ${node.images.length} Image(s)]`;
      newPath[depth] = '"' + safeText + '"';
      if (!node.children || node.children.length === 0) rows.push(newPath.join(","));else node.children.forEach(child => traverseTree(child, depth + 1, newPath));
    };
    let maxDepth = 0;
    const findMaxDepth = (n, d) => {
      if (d > maxDepth) maxDepth = d;
      if (n.children) n.children.forEach(c => findMaxDepth(c, d + 1));
    };
    findMaxDepth(data, 1);
    const headerRow = Array.from({
      length: maxDepth
    }, (_, i) => `"Level ${i + 1}"`).join(",");
    rows.push(headerRow);
    traverseTree(data, 0, []);
    const csvContent = rows.join("\n");
    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "architecture-flow.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  const migrateLegacyData = treeNode => {
    const upgradedNode = {
      ...treeNode
    };
    upgradedNode.text = sanitizeMindFlowHtml(upgradedNode.text);
    if (upgradedNode.id === 'root' && !upgradedNode.links) upgradedNode.links = [];
    if (upgradedNode.isLocked === undefined) upgradedNode.isLocked = false;
    if (upgradedNode.previewImage) {
      upgradedNode.images = upgradedNode.images || [];
      if (isSafeMindFlowImageUrl(upgradedNode.previewImage)) {
        upgradedNode.images.push({
          id: generateId(),
          url: upgradedNode.previewImage,
          width: upgradedNode.previewWidth || 150
        });
      }
      delete upgradedNode.previewImage;
      delete upgradedNode.previewWidth;
    }
    upgradedNode.images = Array.isArray(upgradedNode.images) ? upgradedNode.images.filter(img => img && isSafeMindFlowImageUrl(img.url)) : [];
    if (upgradedNode.children) upgradedNode.children = upgradedNode.children.map(migrateLegacyData);
    return upgradedNode;
  };
  const loadBoard = event => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const parsedData = JSON.parse(e.target.result);
        if (parsedData && parsedData.id === 'root') {
          const migratedData = migrateLegacyData(parsedData);
          setState({
            history: [migratedData],
            index: 0
          });
          setLastSavedIndex(0);
          showToast("MindFlow loaded successfully!");
          handleZoomFit();
        } else showToast('Invalid structure. Cannot load this file.');
      } catch (error) {
        console.error('Error parsing file:', error);
        showToast('Failed to read the .board file. Corrupted data.');
      }
    };
    reader.readAsText(file);
    event.target.value = null;
  };
  return React.createElement("div", null, React.createElement("div", {
    id: "flowchart-container-inner",
    ref: containerRef,
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onPointerLeave: handlePointerUp,
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    className: `w-full h-screen relative font-sans text-slate-100 bg-black ${isFullscreen ? isDirty ? 'infinite-grid-dirty' : 'infinite-grid' : ''} select-none ${isPanning ? 'cursor-grabbing' : isFullscreen ? 'cursor-grab' : 'cursor-default'}`,
    style: {
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    }
  }, React.createElement("style", {
    dangerouslySetInnerHTML: {
      __html: `
                    .css-tree ul { padding-top: 48px; position: relative; display: flex; justify-content: center; align-items: flex-start; padding-left: 0; margin: 0; transition: all 0.3s; }
                    .css-tree li { display: flex; flex-direction: column; align-items: center; text-align: center; list-style-type: none; position: relative; padding: 40px 26px 0 26px; transition: all 0.3s; }
                    .css-tree li::before, .css-tree li::after { content: ''; position: absolute; top: 0; width: 50%; height: 42px; border-top: 2px solid var(--line-color); z-index: 0; transition: border-color 0.3s; }
                    .css-tree li::before { right: 50%; }
                    .css-tree li::after { left: 50%; border-left: 2px solid var(--line-color); border-top-left-radius: 16px; }
                    .css-tree li:last-child::before { right: auto; left: 0; width: calc(50% + 2px); border-right: 2px solid var(--line-color); border-top-right-radius: 16px; }
                    .css-tree li:only-child::after, .css-tree li:only-child::before { display: none; }
                    .css-tree li:only-child { padding-top: 0; }
                    .css-tree li:first-child::before, .css-tree li:last-child::after { display: none; }
                    .css-tree li:first-child::after { left: 50%; border-top-left-radius: 16px; }
                    .css-tree ul ul::before { content: ''; position: absolute; top: -2px; left: 50%; border-left: 2px solid var(--line-color); width: 0; height: 52px; z-index: 0; transition: border-color 0.3s; }
                    .exporting, .exporting * { transition: none !important; animation: none !important; }
                    @keyframes fadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }
                    .animate-fadeIn { animation: fadeIn 0.2s ease-out forwards; }
                    @keyframes slideUpFade { from { opacity: 0; transform: translate(-50%, 20px); } to { opacity: 1; transform: translate(-50%, 0); } }
                    .animate-toast { animation: slideUpFade 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                    @keyframes subtleFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
                    .animate-subtleFloat { animation: subtleFloat 3s ease-in-out infinite; }
                  `
    }
  }), toastMessage && React.createElement("div", {
    "data-html2canvas-ignore": "true",
    className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-[#111] border border-[#333] text-white rounded-full shadow-2xl font-medium text-sm animate-toast tracking-wide"
  }, toastMessage), React.createElement("div", {
    "data-html2canvas-ignore": "true",
    className: "absolute md:fixed top-4 right-4 mb-4 md:mb-0 flex flex-wrap gap-2 z-50 w-full md:w-auto justify-end pr-4 md:pr-0 animate-fadeIn"
  }, React.createElement("input", {
    type: "file",
    accept: ".board",
    ref: fileInputRef,
    onChange: loadBoard,
    className: "hidden"
  }), isFullscreen && React.createElement("div", {
    className: "flex gap-2"
  }, React.createElement("button", {
    onClick: toggleBrowserFullscreen,
    className: "bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 font-medium py-1.5 px-4 rounded-xl transition-colors text-xs tracking-wide flex items-center gap-1.5 shadow-lg"
  }, React.createElement("span", {
    className: "text-base leading-none mb-0.5"
  }, isBrowserFullscreen ? '🗗' : '⛶'), " ", isBrowserFullscreen ? 'Exit Full Screen' : 'Full Screen')), !isFullscreen && React.createElement("button", {
    onClick: () => setIsFullscreen(true),
    className: "bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 font-medium py-1.5 px-4 rounded-xl transition-colors text-xs tracking-wide flex items-center gap-1.5 shadow-lg"
  }, React.createElement("span", {
    className: "text-base leading-none mb-0.5"
  }, "\u26F6"), " Canvas Mode"), React.createElement("div", {
    className: "flex bg-[#111] border border-[#222] rounded-xl overflow-hidden shadow-lg p-1 ml-2 items-center"
  }, React.createElement("button", {
    onClick: () => fileInputRef.current.click(),
    className: "text-gray-400 hover:text-white hover:bg-[#222] font-medium py-1.5 px-3 rounded-lg transition-colors text-xs tracking-wide"
  }, "Open"), React.createElement("button", {
    onClick: saveBoard,
    className: "text-gray-400 hover:text-white hover:bg-[#222] font-medium py-1.5 px-3 rounded-lg transition-colors text-xs tracking-wide"
  }, "Save"), React.createElement("div", {
    className: "w-px bg-[#333] mx-1 my-1"
  }), React.createElement("button", {
    onClick: exportToCSV,
    className: "text-gray-400 hover:text-white hover:bg-[#222] font-medium py-1.5 px-3 rounded-lg transition-colors text-xs tracking-wide"
  }, "CSV"), React.createElement("button", {
    onClick: exportToPNG,
    className: "text-gray-400 hover:text-white hover:bg-[#222] font-medium py-1.5 px-3 rounded-lg transition-colors text-xs tracking-wide"
  }, "PNG"), React.createElement("button", {
    onClick: exportToPDF,
    className: "text-gray-400 hover:text-white hover:bg-[#222] font-medium py-1.5 px-3 rounded-lg transition-colors text-xs tracking-wide"
  }, "PDF"))), React.createElement("div", {
    "data-html2canvas-ignore": "true",
    className: "fixed bottom-6 left-6 z-50 flex bg-[#111] border border-[#333] rounded-full shadow-2xl p-1 items-center animate-fadeIn"
  }, React.createElement("button", {
    onClick: undo,
    disabled: state.index === 0,
    className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed rounded-full transition-colors font-medium",
    title: "Undo"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M3 7v6h6"
  }), React.createElement("path", {
    d: "M21 17a9 9 0 00-9-9 9 9 0 00-6 2.3L3 13"
  }))), React.createElement("button", {
    onClick: redo,
    disabled: state.index === state.history.length - 1,
    className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed rounded-full transition-colors font-medium",
    title: "Redo"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M21 7v6h-6"
  }), React.createElement("path", {
    d: "M3 17a9 9 0 019-9 9 9 0 016 2.3l3 2.7"
  }))), React.createElement("div", {
    className: "w-px bg-[#333] mx-1.5 h-4"
  }), React.createElement("button", {
    onClick: handleZoomOut,
    className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] rounded-full transition-colors font-medium",
    title: "Zoom Out"
  }, "-"), React.createElement("button", {
    onClick: handleZoomFit,
    className: "px-3 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] rounded-full transition-colors text-[10px] font-bold tracking-widest",
    title: "Zoom to Fit"
  }, "FIT"), React.createElement("button", {
    onClick: handleZoomIn,
    className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] rounded-full transition-colors font-medium",
    title: "Zoom In"
  }, "+"), React.createElement("div", {
    className: "w-px bg-[#333] mx-1.5 h-4"
  }), React.createElement("button", {
    onClick: () => setShowCustomLinks(prev => !prev),
    className: `px-3 h-8 flex items-center justify-center rounded-full transition-colors text-[10px] font-bold tracking-widest ${showCustomLinks ? 'text-purple-400 hover:text-purple-300 hover:bg-[#222]' : 'text-gray-500 hover:text-gray-400 hover:bg-[#222]'}`,
    title: "Toggle Custom Links"
  }, "LINKS ", showCustomLinks ? 'ON' : 'OFF'), React.createElement("div", {
    className: "w-px bg-[#333] mx-1.5 h-4"
  }), React.createElement("button", {
    onClick: () => handlePanManual(100, 0),
    className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] rounded-full transition-colors",
    title: "Pan Left"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("polyline", {
    points: "15 18 9 12 15 6"
  }))), React.createElement("button", {
    onClick: () => handlePanManual(0, 100),
    className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] rounded-full transition-colors",
    title: "Pan Up"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("polyline", {
    points: "18 15 12 9 6 15"
  }))), React.createElement("button", {
    onClick: () => handlePanManual(0, -100),
    className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] rounded-full transition-colors",
    title: "Pan Down"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("polyline", {
    points: "6 9 12 15 18 9"
  }))), React.createElement("button", {
    onClick: () => handlePanManual(-100, 0),
    className: "w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] rounded-full transition-colors",
    title: "Pan Right"
  }, React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("polyline", {
    points: "9 18 15 12 9 6"
  }))), isFullscreen && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "w-px bg-[#333] mx-1.5 h-4"
  }), React.createElement("button", {
    onClick: () => {
      setIsFullscreen(false);
      if (document.fullscreenElement) document.exitFullscreen();
    },
    className: "px-4 h-8 flex items-center justify-center text-amber-400 hover:text-amber-300 hover:bg-[#222] rounded-full transition-colors text-[10px] font-bold tracking-widest",
    title: "Exit Canvas Mode"
  }, "EXIT"))), isOnboarding && React.createElement("div", {
    "data-html2canvas-ignore": "true",
    className: "fixed inset-0 z-[60] flex flex-col items-center"
  }, React.createElement("div", {
    className: "absolute inset-0 z-0 bg-black/20 backdrop-blur-[2px]",
    onPointerDown: () => setIsOnboarding(false)
  }), React.createElement("div", {
    className: "absolute bottom-10 z-10"
  }, React.createElement("button", {
    onClick: () => setIsOnboarding(false),
    className: "bg-[#111] text-gray-300 border border-[#333] px-6 py-2 rounded-full shadow-2xl hover:bg-[#222] hover:text-white transition-colors text-sm font-medium tracking-wide"
  }, "Got It (Skip)")), React.createElement("div", {
    className: "absolute top-[210px] md:top-[260px] left-1/2 -translate-x-1/2 max-w-sm bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border border-[#333] text-gray-200 p-5 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] animate-subtleFloat pointer-events-none text-center z-10"
  }, React.createElement("p", {
    className: "text-sm font-semibold mb-3 text-white tracking-wide"
  }, "\u2728 Architecture Core"), React.createElement("ul", {
    className: "text-xs space-y-2 opacity-80 text-left list-disc pl-4 inline-block tracking-wide"
  }, React.createElement("li", null, React.createElement("strong", null, "Click a node"), " to edit text, format, or delete (\uD83D\uDDD1\uFE0F)."), React.createElement("li", null, React.createElement("strong", null, "Use (+) on any side"), " to add nodes above, below, left, or right."), React.createElement("li", null, React.createElement("strong", null, "Drag & Drop"), " to restructure nodes."), React.createElement("li", {
    className: "text-purple-400/90 list-none font-medium ml-[-1rem] mt-2"
  }, "\uD83D\uDD17 ", React.createElement("strong", null, "Cmd/Ctrl + Click"), " two nodes to link them."), React.createElement("li", {
    className: "pt-2 text-amber-400/90 list-none font-medium ml-[-1rem]"
  }, "\u26F6 Enter ", React.createElement("strong", null, "Canvas Mode"), " to pan & zoom infinitely.")), React.createElement("div", {
    className: "mt-4 pt-3 border-t border-[#333] text-[10px] uppercase tracking-widest text-gray-500"
  }, "Click anywhere to build"), React.createElement("div", {
    className: "absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#1a1a1a] border-t border-l border-[#333] transform rotate-45"
  }))), !isFullscreen && React.createElement("div", {
    "data-html2canvas-ignore": "true",
    className: "relative md:fixed md:top-6 md:left-6 mb-8 md:mb-0 bg-[#0a0a0a]/80 p-5 rounded-2xl border border-[#222] shadow-2xl text-gray-300 text-sm z-40 backdrop-blur-xl font-sans w-full md:w-auto max-w-sm transition-all duration-300 animate-fadeIn"
  }, React.createElement("div", {
    className: "flex justify-between items-center cursor-pointer select-none",
    onClick: () => setIsInstructionsCollapsed(!isInstructionsCollapsed)
  }, React.createElement("strong", {
    className: "block text-sm font-semibold tracking-wide text-white m-0"
  }, "MindFlow ", APP_VERSION), React.createElement("button", {
    className: "text-gray-500 hover:text-white focus:outline-none p-1 rounded-md hover:bg-[#222] transition-colors",
    title: isInstructionsCollapsed ? "Expand Instructions" : "Collapse Instructions"
  }, isInstructionsCollapsed ? '▼' : '▲')), !isInstructionsCollapsed && React.createElement("div", {
    className: "mt-4 animate-fadeIn"
  }, React.createElement("ul", {
    className: "space-y-2 text-xs text-gray-400 mb-4 tracking-wide"
  }, React.createElement("li", {
    className: "flex items-center"
  }, React.createElement("span", {
    className: "text-gray-500 mr-2"
  }, "\u270F\uFE0F"), " Tap/Click to edit text & view formatting toolbar"), React.createElement("li", {
    className: "flex items-center"
  }, React.createElement("span", {
    className: "text-gray-500 mr-2"
  }, "\u2795"), " Hover a node to add above, below, left, or right"), React.createElement("li", {
    className: "flex items-start"
  }, React.createElement("span", {
    className: "text-gray-500 mr-2 mt-0.5"
  }, "\uD83D\uDD90\uFE0F"), " ", React.createElement("span", null, React.createElement("strong", null, "Drag & Drop"), " to restructure:", React.createElement("br", null), "Center = Child, Edge = Reorder")), React.createElement("li", {
    className: "flex items-center"
  }, React.createElement("span", {
    className: "text-gray-500 mr-2"
  }, "\uD83D\uDD12"), " Lock nodes to prevent accidental edits or drags"), React.createElement("li", {
    className: "flex items-center"
  }, React.createElement("span", {
    className: "text-gray-500 mr-2"
  }, "\uD83D\uDD17"), " ", React.createElement("strong", null, "Cmd/Ctrl + Click"), " two nodes to custom link")), React.createElement("div", {
    className: "pt-3 border-t border-[#222] text-[10px] text-gray-500 space-y-1 tracking-wider uppercase"
  }, React.createElement("p", null, "Local execution only. Data remains secure.")))), React.createElement("div", {
    id: "tree-wrapper",
    style: {
      transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
      transformOrigin: 'top center',
      transition: isPanning ? 'none' : 'transform 0.15s ease-out'
    },
    className: "w-full relative flex justify-center pt-32 pb-64 px-12 will-change-transform"
  }, showCustomLinks && React.createElement(CustomLinkLines, {
    links: data.links,
    zoom: zoom,
    pan: pan,
    data: data,
    onRemoveLink: removeLink
  }), React.createElement("div", {
    className: "css-tree flex justify-center w-full z-10 relative"
  }, React.createElement("ul", null, React.createElement(TreeNode, {
    node: data,
    zoom: zoom,
    onUpdate: updateNode,
    onAddImage: addImageToNode,
    onRemoveImage: removeImageFromNode,
    onResizeImage: resizeNodeImage,
    onMoveImage: moveImage,
    onAdd: addNode,
    onRemove: removeNode,
    onMoveNode: moveNode,
    onToggleCollapse: toggleCollapse,
    onToggleLock: toggleLockNode,
    isTutorialActive: isOnboarding,
    linkingSource: linkingSource,
    onNodeLinkClick: handleNodeLinkClick
  }))))));
};
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App, null));
