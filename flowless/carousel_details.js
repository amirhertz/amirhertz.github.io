const DETAILS_CANVAS_WIDTH = 1985;
const DETAILS_CANVAS_HEIGHT = 1134;

const DETAILS_CANVAS_MIDDLE_W = DETAILS_CANVAS_WIDTH / 4;
const DETAILS_CANVAS_MIDDLE_H = DETAILS_CANVAS_HEIGHT / 4;
const matY = 68.7368;
const matX = 402.1305;
const matOffset = 197.6821 - 97.2954;
const matScale = 97.2954 / 187.261;
const detailX = 88.063;
const detailY = 183.0322;

const imageX = 251.5524;
const imageY = 233.2262;

const imageOffset = 398.4555 - 197.6834;
const imageScale = 197.6834 / 512;

/**
 * Constant images shared across all views and sub-views.
 * Example:
 * const constantImages = [
 *     { id: "const-bg", src: "./assets/method/data-1.png", x: DETAILS_CANVAS_MIDDLE_W, y: DETAILS_CANVAS_MIDDLE_H, zIndex: 0 },
 * ];
 */
const constantImages = [
    { id: "layout", src: "./assets/details/layout.png", x: DETAILS_CANVAS_MIDDLE_W, y: DETAILS_CANVAS_MIDDLE_H, zIndex: 200 }
    // Add shared images here if any
];

const num_mats = [4, 4, 4, 4];
const num_details = [[4, 4, 3], [3, 4, 4,], [3, 4, 4, 4], [4, 4, 4, 4],];
let mat_counter = 1;
let detail_counter = 1;
const detailsCarouselViews = [];
for (let view_idx = 0; view_idx < num_mats.length; view_idx++) {
    let cur_mat = [];

    for (let i = 0; i < num_mats[view_idx]; i++) {
        cur_mat.push({
            id: "mat" + mat_counter,
            src: "./assets/details/mat-" + String(mat_counter).padStart(2, '0') + ".png",
            x: matX + i * matOffset,
            y: matY,
            wScale: matScale,
            zIndex: 1,
        });
        mat_counter++;
    }
    let cur_details = [];
    for (let sec_view_idx = 0; sec_view_idx < num_details[view_idx].length; sec_view_idx++) {
        let cur_inner_details = []
        for (let i = 0; i < num_details[view_idx][sec_view_idx]; i++) {
            cur_inner_details.push({
                id: "detail-" + String(detail_counter).padStart(2, '0'),
                src: "./assets/details/details-" + String(detail_counter).padStart(2, '0') + ".png",
                x: detailX,
                y: detailY + i * matOffset,
                wScale: matScale,
                zIndex: 1,
            });
            cur_inner_details.push({
                id: "blueRec-" + String(i),
                src: "./assets/details/blue-rec.png",
                x: detailX,
                y: detailY + i * matOffset,
                zIndex: 1,
            });
            detail_counter++;
        }
        for (let i = 0; i < 8; i++) {
            cur_inner_details.push({
                id: "image-detail-" + String(view_idx).padStart(2, '0') + "-" + String(sec_view_idx).padStart(2, '0') + "-" + String(i).padStart(2, '0'),
                src: "./assets/details/image-" + String(1 + view_idx) + "-" + String(sec_view_idx * 8 + i + 1).padStart(2, '0') + ".png",
                x: imageX + (i % 4) * imageOffset,
                y: imageY + Math.floor(i / 4) * imageOffset,
                wScale: imageScale,
                zIndex: 1,
            });
        }

        cur_details.push(cur_inner_details);

    }


    detailsCarouselViews.push({
        arrow1Pos: { x: 771.0272, y: 104.1109 },
        arrow2Pos: { x: 125.7107, y: 119.2477 },
        images: cur_mat,
        sec_images: cur_details,

    })
};


function initDetailsCarousel() {
    const stage = document.getElementById('carouselDetailsStage');
    const container = document.getElementById('detailsCarouselContainer');

    if (!stage || !detailsCarouselViews.length) return;

    // Set aspect ratio of the stage
    stage.style.aspectRatio = `${DETAILS_CANVAS_WIDTH} / ${DETAILS_CANVAS_HEIGHT}`;

    let currentViewIndex = 0;
    let currentSecIndex = 0;

    // Track active image DOM elements: Map<id, { element, removeTimeout, fadeInTimeout }>
    const activeImages = new Map();
    const FADE_DURATION = 500; // ms for fade transition
    let isInitialRender = true;

    function formatX(val) {
        return ((val / DETAILS_CANVAS_WIDTH) * 200);
    }

    function formatY(val) {
        return ((val / DETAILS_CANVAS_HEIGHT) * 200);
    }

    function applyImagePositionAndSize(el, imgConfig) {
        let targetX = formatX(imgConfig.x !== undefined ? imgConfig.x : 0);
        let targetY = formatY(imgConfig.y !== undefined ? imgConfig.y : 0);
        let addedScale = imgConfig.wScale !== undefined ? imgConfig.wScale : 1.0;

        if (el.naturalWidth > 0) {
            let targetWidth = addedScale * el.naturalWidth / DETAILS_CANVAS_WIDTH * 100;
            let targetHeight = addedScale * el.naturalHeight / DETAILS_CANVAS_HEIGHT * 100;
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

    function scheduleBackgroundPreload(curViewIdx, curSecIdx, token) {
        const orderedUrls = [];

        function addSrc(src) {
            if (src && !preloadedUrls.has(src) && !orderedUrls.includes(src)) {
                orderedUrls.push(src);
            }
        }

        // 1. Preload constant layout images
        if (Array.isArray(constantImages)) {
            constantImages.forEach(img => addSrc(img.src));
        }

        // 2. Preload remaining subsets of current view (highest probability of next click)
        const currentView = detailsCarouselViews[curViewIdx];
        if (currentView && currentView.sec_images) {
            const secLen = currentView.sec_images.length;
            for (let offset = 1; offset < secLen; offset++) {
                const sIdx = (curSecIdx + offset) % secLen;
                const subImgs = currentView.sec_images[sIdx] || [];
                subImgs.forEach(img => addSrc(img.src));
            }
        }

        // 3. Preload other views in cyclic order (next view first)
        const totalViews = detailsCarouselViews.length;
        for (let viewOffset = 1; viewOffset < totalViews; viewOffset++) {
            const vIdx = (curViewIdx + viewOffset) % totalViews;
            const view = detailsCarouselViews[vIdx];
            if (view) {
                if (view.images) {
                    view.images.forEach(img => addSrc(img.src));
                }
                if (view.sec_images) {
                    view.sec_images.forEach(subList => {
                        if (Array.isArray(subList)) {
                            subList.forEach(img => addSrc(img.src));
                        }
                    });
                }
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
    arrow1Btn.className = 'carousel-arrow-btn carousel-details-arrow carousel-details-arrow-view highlight';
    arrow1Btn.id = 'carouselDetailsArrowView';
    arrow1Btn.setAttribute('title', 'Next View');
    arrow1Btn.setAttribute('aria-label', 'Next View');
    arrow1Btn.innerHTML = RIGHT_ARROW_SVG;
    arrow1Btn.style.position = 'absolute';
    arrow1Btn.style.zIndex = '100';
    stage.appendChild(arrow1Btn);

    // Create Arrow 2 (Subset / Sec-view Toggle)
    const arrow2Btn = document.createElement('button');
    arrow2Btn.className = 'carousel-arrow-btn2 carousel-details-arrow carousel-details-arrow-subset highlight';
    arrow2Btn.id = 'carouselDetailsArrowSubset';
    arrow2Btn.setAttribute('title', 'Next Subset');
    arrow2Btn.setAttribute('aria-label', 'Next Subset');
    arrow2Btn.innerHTML = RIGHT_ARROW_SVG;
    arrow2Btn.style.position = 'absolute';
    arrow2Btn.style.zIndex = '100';
    stage.appendChild(arrow2Btn);

    function updateArrowPositions(viewConfig) {
        if (viewConfig.arrow1Pos) {
            let a1X = formatX(viewConfig.arrow1Pos.x !== undefined ? viewConfig.arrow1Pos.x : 0);
            let a1Y = formatY(viewConfig.arrow1Pos.y !== undefined ? viewConfig.arrow1Pos.y : 0);
            arrow1Btn.style.left = a1X + '%';
            arrow1Btn.style.top = a1Y + '%';
            arrow1Btn.style.transform = 'translate(-50%, -50%)';
            arrow1Btn.style.display = 'flex';
        } else {
            arrow1Btn.style.display = 'none';
        }

        const secList = viewConfig.sec_images || [];
        if (viewConfig.arrow2Pos && secList.length > 1) {
            let a2X = formatX(viewConfig.arrow2Pos.x !== undefined ? viewConfig.arrow2Pos.x : 0);
            let a2Y = formatY(viewConfig.arrow2Pos.y !== undefined ? viewConfig.arrow2Pos.y : 0);
            arrow2Btn.style.left = a2X + '%';
            arrow2Btn.style.top = a2Y + '%';
            arrow2Btn.style.transform = 'translate(-50%, -50%)';
            arrow2Btn.style.display = 'flex';
        } else {
            // Hide secondary arrow if no or single sub-view
            arrow2Btn.style.display = (secList.length > 1 && viewConfig.arrow2Pos) ? 'flex' : 'none';
        }
    }

    function renderCurrentState() {
        const viewConfig = detailsCarouselViews[currentViewIndex];
        if (!viewConfig) return;

        const renderToken = ++currentRenderToken;
        isCurrentViewLoading = true;

        updateArrowPositions(viewConfig);

        // Gather all target image configs for current state
        const targetConfigs = [];

        // 1. Constant shared images
        if (Array.isArray(constantImages)) {
            targetConfigs.push(...constantImages);
        }

        // 2. Current view base images
        if (Array.isArray(viewConfig.images)) {
            targetConfigs.push(...viewConfig.images);
        }

        // 3. Current sub-view images
        const secList = viewConfig.sec_images || [];
        if (secList.length > 0) {
            const safeSecIndex = currentSecIndex % secList.length;
            const currentSubImages = secList[safeSecIndex] || [];
            if (Array.isArray(currentSubImages)) {
                targetConfigs.push(...currentSubImages);
            }
        }

        const targetIds = new Set(targetConfigs.map((img, i) => img.id || (img.src + '_' + i)));
        const wasInitial = isInitialRender;
        isInitialRender = false;

        // Prioritize loading current view images
        const activeLoadPromises = targetConfigs.map(img => preloadSingleImage(img.src));
        Promise.all(activeLoadPromises).then(() => {
            if (renderToken === currentRenderToken) {
                isCurrentViewLoading = false;
                scheduleBackgroundPreload(currentViewIndex, currentSecIndex, renderToken);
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
            const targetHeight = imgConfig.height !== undefined ? (typeof imgConfig.height === 'number' ? (imgConfig.height / DETAILS_CANVAS_HEIGHT * 100) + '%' : imgConfig.height) : 'auto';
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
                el.className = 'carousel-layer-img details-layer-img';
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
        currentViewIndex = (currentViewIndex + 1) % detailsCarouselViews.length;
        currentSecIndex = 0; // Reset secondary view on view switch
        renderCurrentState();
    });

    // Arrow 2: Subset Toggle within current view (wraps back to first sec-view)
    arrow2Btn.addEventListener('click', () => {
        arrow2Btn.classList.remove('highlight');
        const viewConfig = detailsCarouselViews[currentViewIndex];
        const secList = (viewConfig && viewConfig.sec_images) ? viewConfig.sec_images : [];
        if (secList.length > 0) {
            currentSecIndex = (currentSecIndex + 1) % secList.length;
            renderCurrentState();
        }
    });

    // Initial render
    renderCurrentState();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDetailsCarousel);
} else {
    initDetailsCarousel();
}
