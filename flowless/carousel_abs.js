const ABS_CANVAS_WIDTH = 1985;
const ABS_CANVAS_HEIGHT = 963;

const ABS_CANVAS_MIDDLE_W = ABS_CANVAS_WIDTH / 4;
const ABS_CANVAS_MIDDLE_H = ABS_CANVAS_HEIGHT / 4;
const matabsY = 100.8941;
const matabsX = 86.4193;
const matabsOffset = 191.0004 - 94.008;


const constantAbsImages = [
    { id: "layout", src: "./assets/abs/layout.png", x: ABS_CANVAS_MIDDLE_W, y: ABS_CANVAS_MIDDLE_H, zIndex: 3 }
];
const absCarouselViews = [];
const num_abs_mats = [8, 7, 5, 6, 6, 6];


for (let view_idx = 0; view_idx < num_abs_mats.length; view_idx++) {
    let cur_images = [];
    cur_images.push({
        id: "image-" + String(view_idx + 1),
        src: "./assets/abs/image-" + String(view_idx + 1).padStart(2, '0') + ".png",
        x: ABS_CANVAS_MIDDLE_W,
        y: ABS_CANVAS_MIDDLE_H,
        zIndex: 1,
    });

    for (let i = 0; i < num_abs_mats[view_idx]; i++) {
        cur_images.push({
            id: "greenRec-" + String(i),
            src: "./assets/abs/greenRec.png",
            x: matabsX + Math.floor(i / 4) * matabsOffset,
            y: matabsY + (i % 4) * matabsOffset,
            zIndex: 2,
        });
    }


    absCarouselViews.push({
        arrow1Pos: { x: 217.1523, y: 38.7424 },
        images: cur_images,
    })
    console.log("new iamge")
};

function initAbsCarousel() {
    const stage = document.getElementById('carouselAbsStage');
    const container = document.getElementById('absCarouselContainer');

    if (!stage || !absCarouselViews.length) return;

    // Set aspect ratio of the stage
    stage.style.aspectRatio = `${ABS_CANVAS_WIDTH} / ${ABS_CANVAS_HEIGHT}`;

    let currentViewIndex = 0;

    // Track active image DOM elements: Map<id, { element, removeTimeout, fadeInTimeout, isLoaded }>
    const activeImages = new Map();
    const FADE_DURATION = 500; // ms for fade transition
    let isInitialRender = true;

    function formatX(val) {
        return ((val / ABS_CANVAS_WIDTH) * 200);
    }

    function formatY(val) {
        return ((val / ABS_CANVAS_HEIGHT) * 200);
    }

    function applyImagePositionAndSize(el, imgConfig) {
        let targetX = formatX(imgConfig.x !== undefined ? imgConfig.x : 0);
        let targetY = formatY(imgConfig.y !== undefined ? imgConfig.y : 0);
        let addedScale = imgConfig.wScale !== undefined ? imgConfig.wScale : 1.0;

        if (el.naturalWidth > 0) {
            let targetWidth = addedScale * el.naturalWidth / ABS_CANVAS_WIDTH * 100;
            let targetHeight = addedScale * el.naturalHeight / ABS_CANVAS_HEIGHT * 100;
            el.style.width = targetWidth + '%';
            el.style.left = (targetX - targetWidth / 2) + '%';
            el.style.top = (targetY - targetHeight / 2) + '%';
        }
    }

    // Image preloading cache and background loading queue
    const preloadedUrls = new Set();
    let currentRenderToken = 0;
    let isCurrentViewLoading = false;
    let isBgLoading = false;
    let bgQueue = [];

    function preloadSingleImage(src) {
        if (!src) return Promise.resolve();
        if (preloadedUrls.has(src)) return Promise.resolve();
        return new Promise((resolve) => {
            const img = new Image();
            img.src = src;
            if (img.decode) {
                img.decode().then(() => {
                    preloadedUrls.add(src);
                    resolve();
                }).catch(() => {
                    preloadedUrls.add(src);
                    resolve();
                });
            } else {
                img.onload = img.onerror = () => {
                    preloadedUrls.add(src);
                    resolve();
                };
            }
        });
    }

    function runBgQueue(token) {
        if (isBgLoading || isCurrentViewLoading || bgQueue.length === 0 || token !== currentRenderToken) return;
        isBgLoading = true;
        const nextSrc = bgQueue.shift();
        preloadSingleImage(nextSrc).then(() => {
            isBgLoading = false;
            if (token === currentRenderToken) {
                if (window.requestIdleCallback) {
                    window.requestIdleCallback(() => runBgQueue(token), { timeout: 200 });
                } else {
                    setTimeout(() => runBgQueue(token), 30);
                }
            }
        });
    }

    function scheduleBackgroundPreload(curViewIdx, token) {
        const orderedUrls = [];

        function addSrc(src) {
            if (src && !preloadedUrls.has(src) && !orderedUrls.includes(src)) {
                orderedUrls.push(src);
            }
        }

        // 1. Preload constant layout images
        if (Array.isArray(constantAbsImages)) {
            constantAbsImages.forEach(img => addSrc(img.src));
        }

        // 2. Preload other views in cyclic order (next view first)
        const totalViews = absCarouselViews.length;
        for (let viewOffset = 1; viewOffset < totalViews; viewOffset++) {
            const vIdx = (curViewIdx + viewOffset) % totalViews;
            const view = absCarouselViews[vIdx];
            if (view && Array.isArray(view.images)) {
                view.images.forEach(img => addSrc(img.src));
            }
        }

        bgQueue = orderedUrls;
        runBgQueue(token);
    }

    // SVG for Right Arrow
    const RIGHT_ARROW_SVG = `
        <svg viewBox="0 0 24 24">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
        </svg>`;

    // Create Arrow 1 (View Toggle)
    const arrow1Btn = document.createElement('button');
    arrow1Btn.className = 'carousel-arrow-btn carousel-abs-arrow carousel-abs-arrow-view highlight';
    arrow1Btn.id = 'carouselAbsArrowView';
    arrow1Btn.setAttribute('title', 'Next View');
    arrow1Btn.setAttribute('aria-label', 'Next View');
    arrow1Btn.innerHTML = RIGHT_ARROW_SVG;
    arrow1Btn.style.position = 'absolute';
    arrow1Btn.style.zIndex = '100';
    stage.appendChild(arrow1Btn);

    function updateArrowPositions(viewConfig) {
        const pos = viewConfig.arrow1Pos || viewConfig.arrowPos;
        if (pos) {
            let a1X = formatX(pos.x !== undefined ? pos.x : 0);
            let a1Y = formatY(pos.y !== undefined ? pos.y : 0);
            arrow1Btn.style.left = a1X + '%';
            arrow1Btn.style.top = a1Y + '%';
            arrow1Btn.style.transform = 'translate(-50%, -50%)';
            arrow1Btn.style.display = 'flex';
        } else {
            arrow1Btn.style.display = 'none';
        }
    }

    function renderCurrentState() {
        const viewConfig = absCarouselViews[currentViewIndex];
        if (!viewConfig) return;

        const renderToken = ++currentRenderToken;
        isCurrentViewLoading = true;

        updateArrowPositions(viewConfig);

        // Gather all target image configs for current state
        const targetConfigs = [];

        // 1. Constant shared images
        if (Array.isArray(constantAbsImages)) {
            targetConfigs.push(...constantAbsImages);
        }

        // 2. Current view images
        if (Array.isArray(viewConfig.images)) {
            targetConfigs.push(...viewConfig.images);
        }

        const targetIds = new Set(targetConfigs.map((img, i) => img.id || (img.src + '_' + i)));
        const wasInitial = isInitialRender;
        isInitialRender = false;

        // Prioritize loading current view images
        const activeLoadPromises = targetConfigs.map(img => preloadSingleImage(img.src));
        Promise.all(activeLoadPromises).then(() => {
            if (renderToken === currentRenderToken) {
                isCurrentViewLoading = false;
                scheduleBackgroundPreload(currentViewIndex, renderToken);
            }
        });

        // Fade out & remove images not in the target set
        activeImages.forEach((item, id) => {
            if (!targetIds.has(id)) {
                if (item.fadeInTimeout) {
                    clearTimeout(item.fadeInTimeout);
                    item.fadeInTimeout = null;
                }
                if (item.removeTimeout) {
                    clearTimeout(item.removeTimeout);
                    item.removeTimeout = null;
                }

                item.element.removeAttribute('data-carousel-id');
                item.element.style.transition = `opacity ${FADE_DURATION}ms ease`;
                item.element.style.opacity = '0';
                activeImages.delete(id);

                item.removeTimeout = setTimeout(() => {
                    if (item.element.parentNode) {
                        item.element.parentNode.removeChild(item.element);
                    }
                }, FADE_DURATION);
            }
        });

        // Add or update target images with fade-in / fade-out
        targetConfigs.forEach((imgConfig, i) => {
            const id = imgConfig.id || (imgConfig.src + '_' + i);
            const targetHeight = imgConfig.height !== undefined ? (typeof imgConfig.height === 'number' ? (imgConfig.height / ABS_CANVAS_HEIGHT * 100) + '%' : imgConfig.height) : 'auto';
            const targetZIndex = imgConfig.zIndex !== undefined ? imgConfig.zIndex : 1;
            const targetOpacity = imgConfig.opacity !== undefined ? String(imgConfig.opacity) : '1';
            const targetTransform = imgConfig.transform || 'none';

            if (activeImages.has(id)) {
                // Existing active image: keep or update attributes without position re-animation if unchanged
                const item = activeImages.get(id);
                if (item.removeTimeout) {
                    clearTimeout(item.removeTimeout);
                    item.removeTimeout = null;
                }
                const el = item.element;
                applyImagePositionAndSize(el, imgConfig);
                el.style.zIndex = targetZIndex;
                el.style.transform = targetTransform;
                el.style.opacity = targetOpacity;
            } else {
                // Remove any lingering element with the exact data-carousel-id
                const oldEl = stage.querySelector(`[data-carousel-id="${id}"]`);
                if (oldEl && oldEl.parentNode) {
                    oldEl.parentNode.removeChild(oldEl);
                }

                const el = document.createElement('img');
                el.className = 'carousel-layer-img abs-layer-img';
                el.setAttribute('data-carousel-id', id);
                el.src = imgConfig.src;
                el.alt = imgConfig.alt || '';
                el.style.transition = 'none';
                el.style.opacity = '0'; // Keep hidden until loaded and positioned to avoid raw-size artifacts
                el.style.height = targetHeight;
                el.style.zIndex = targetZIndex;
                el.style.transform = targetTransform;
                stage.appendChild(el);

                const itemData = {
                    element: el,
                    removeTimeout: null,
                    fadeInTimeout: null,
                    isLoaded: false
                };

                function showImageIfReady() {
                    if (!itemData.isLoaded) return;
                    const prevTransition = el.style.transition;
                    el.style.transition = 'none';
                    applyImagePositionAndSize(el, imgConfig);
                    void el.offsetWidth; // Force layout reflow before opacity change

                    if (wasInitial) {
                        el.style.opacity = targetOpacity;
                        requestAnimationFrame(() => {
                            el.style.transition = `opacity ${FADE_DURATION}ms ease`;
                        });
                    } else {
                        el.style.transition = `opacity ${FADE_DURATION}ms ease`;
                        el.style.opacity = targetOpacity;
                    }
                }

                function onImgLoad() {
                    itemData.isLoaded = true;
                    showImageIfReady();
                }

                if (el.complete && el.naturalWidth > 0) {
                    onImgLoad();
                } else {
                    el.addEventListener('load', onImgLoad, { once: true });
                    el.addEventListener('error', () => {
                        itemData.isLoaded = true;
                        console.warn('Failed to load image:', imgConfig.src);
                    }, { once: true });
                }

                activeImages.set(id, itemData);
            }
        });
    }

    // Arrow 1: View Toggle (wraps back to first view)
    arrow1Btn.addEventListener('click', () => {
        arrow1Btn.classList.remove('highlight');
        currentViewIndex = (currentViewIndex + 1) % absCarouselViews.length;
        renderCurrentState();
    });

    // Initial render
    renderCurrentState();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAbsCarousel);
} else {
    initAbsCarousel();
}
