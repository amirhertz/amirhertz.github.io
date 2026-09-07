const CANVAS_WIDTH = 1985;
const CANVAS_HEIGHT = 1134;

const CANVAS_MIDDLE_W = CANVAS_WIDTH / 4;
const CANVAS_MIDDLE_H = CANVAS_HEIGHT / 4;

const carouselSectionsFixed = [
    {
        title: "Data Preparation",
        caption: "Our training data consists of 150K SVGs and rasterized illustrations.",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 267.9914, y: 269.9115, zIndex: 1 },
            { id: "part2", src: "./assets/method/data-2.png", x: 229.1119, y: 393.7633, zIndex: 2 },
            { id: "part3", src: "./assets/method/data-3.png", x: 329.4951, y: 389.5246, zIndex: 3 },
            { id: "part4", src: "./assets/method/data-4.png", x: 272.261, y: 201.0239, zIndex: 4 },
            { id: "part5", src: "./assets/method/data-5.png", x: 272.261, y: 173.6092, zIndex: 5 },
            { id: "part6", src: "./assets/method/data-6.png", x: 271.261, y: 173.6092, zIndex: 6 },
            { id: "part7", src: "./assets/method/data-7.png", x: 404.3797, y: 173.6092, zIndex: 7 },
            { id: "part8", src: "./assets/method/data-8.png", x: 404.0203, y: 173.6092, zIndex: 8 },
            { id: "part9", src: "./assets/method/data-9.png", x: 211.9583, y: 130.0021, zIndex: 9 },
            { id: "part10", src: "./assets/method/data-10.png", x: 214.4344, y: 156.8559, zIndex: 10 },
        ]
    },
    {
        title: "Data Preparation",
        caption: "First, we decompose each training example into disjoint elements by isolating and clustering the different layers in the image (SVG) or by applying an off-the-shelf image segmenter (rasterized).",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 267.9914, y: 269.9115, zIndex: 1 },
            { id: "part2", src: "./assets/method/data-2.png", x: 98.968, y: 487.2949, zIndex: 2 },
            { id: "part3", src: "./assets/method/data-3.png", x: 446.661, y: 487.1119, zIndex: 3 },
            { id: "part4", src: "./assets/method/data-4.png", x: 101.7031, y: 333.0391, zIndex: 4 },
            { id: "part5", src: "./assets/method/data-5.png", x: 145.0485, y: 210.6763, zIndex: 5 },
            { id: "part6", src: "./assets/method/data-6.png", x: 40.8833, y: 212.1125, zIndex: 6 },
            { id: "part7", src: "./assets/method/data-7.png", x: 428.9399, y: 273.8005, zIndex: 7 },
            { id: "part8", src: "./assets/method/data-8.png", x: 432.1694, y: 99.4036, zIndex: 8 },
            { id: "part9", src: "./assets/method/data-9.png", x: 157.5278, y: 64.5285, zIndex: 9 },
            { id: "part10", src: "./assets/method/data-10.png", x: 93.3506, y: 134.1093, zIndex: 10 },

        ]
    },
    {
        title: "Data Preparation",
        caption: "We augment each element in the set using one of three increasing levels of distortion.",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 267.9914, y: 269.9115, zIndex: 1 },
            { id: "part2", src: "./assets/method/data-2.png", x: 98.968, y: 487.2949, zIndex: 2 },
            { id: "part3", src: "./assets/method/data-3.png", x: 446.661, y: 487.1119, zIndex: 3 },
            { id: "part4", src: "./assets/method/data-4.png", x: 101.7031, y: 333.0391, zIndex: 4 },
            { id: "part5", src: "./assets/method/data-5.png", x: 145.0485, y: 210.6763, zIndex: 5 },
            { id: "part6", src: "./assets/method/data-6.png", x: 40.8833, y: 212.1125, zIndex: 6 },
            { id: "part7", src: "./assets/method/data-7.png", x: 428.9399, y: 273.8005, zIndex: 7 },
            { id: "part8", src: "./assets/method/data-8.png", x: 432.1694, y: 99.4036, zIndex: 8 },
            { id: "part9", src: "./assets/method/data-9.png", x: 157.5278, y: 64.5285, zIndex: 9 },
            { id: "part10", src: "./assets/method/data-10.png", x: 93.3506, y: 134.1093, zIndex: 10 },
            // aug-staff
            { id: "aug-caption", src: "./assets/method/aug.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 10 },
            { id: "aug-1", src: "./assets/method/fixed.png", x: 658.6636, y: 120.921, zIndex: 10 },
            { id: "aug-2", src: "./assets/method/transform.png", x: 658.6636, y: 293.1939, zIndex: 10 },
            { id: "aug-3", src: "./assets/method/free.png", x: 658.6636, y: 465.4668, zIndex: 10 },

            // { id: "bg", src: "./assets/method/data-graph.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 11 },
        ]
    },
    {
        title: "Data Preparation",
        caption: "Finally, the conditioned abstraction set is composed of the augmented elements and close-up crops showing inter-relation details in the image.",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 267.9914, y: 269.9115, zIndex: 1 },
            { id: "part2", src: "./assets/method/data-2.png", x: 98.968, y: 487.2949, zIndex: 2 },
            { id: "part3", src: "./assets/method/data-3.png", x: 446.661, y: 487.1119, zIndex: 3 },
            { id: "part4", src: "./assets/method/data-4.png", x: 101.7031, y: 333.0391, zIndex: 4 },
            { id: "part5", src: "./assets/method/data-5.png", x: 145.0485, y: 210.6763, zIndex: 5 },
            { id: "part6", src: "./assets/method/data-6.png", x: 40.8833, y: 212.1125, zIndex: 6 },
            { id: "part7", src: "./assets/method/data-7.png", x: 428.9399, y: 273.8005, zIndex: 7 },
            { id: "part8", src: "./assets/method/data-8.png", x: 432.1694, y: 99.4036, zIndex: 8 },
            { id: "part9", src: "./assets/method/data-9.png", x: 157.5278, y: 64.5285, zIndex: 9 },
            { id: "part10", src: "./assets/method/data-10.png", x: 93.3506, y: 134.1093, zIndex: 10 },
            // aug-staff
            { id: "aug-caption", src: "./assets/method/aug.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 10 },
            { id: "aug-1", src: "./assets/method/fixed.png", x: 658.6636, y: 120.921, zIndex: 10 },
            { id: "aug-2", src: "./assets/method/transform.png", x: 658.6636, y: 293.1939, zIndex: 10 },
            { id: "aug-3", src: "./assets/method/free.png", x: 658.6636, y: 465.4668, zIndex: 10 },
            // details
            { id: "graph", src: "./assets/method/data-graph.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 11 },
            { id: "detail-1", src: "./assets/method/detail-1.png", x: 884.0927, y: 120.921, zIndex: 11 },
            { id: "detail-2", src: "./assets/method/detail-2.png", x: 884.0927, y: 293.1939, zIndex: 11 },
            { id: "detail-3", src: "./assets/method/detail-3.png", x: 884.0927, y: 465.4668, zIndex: 11 },
        ]
    },
    {
        title: "Training",
        caption: "We fine-tune a text-to-image flow model to denoise the training image, conditioned on its textual description and our extracted abstraction set. In addition, we randomly drop conditioned elements.",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 212.0753, y: 107.3269, zIndex: 1, wScale: 158.5254 / 335.8286 },
            { id: "part2", src: "./assets/method/data-2.png", x: 193.7225, y: 164.9568, zIndex: 2, wScale: 158.5254 / 335.8286 },
            { id: "part3", src: "./assets/method/data-3.png", x: 241.1396, y: 163.0533, zIndex: 3, wScale: 158.5254 / 335.8286 },
            { id: "part4", src: "./assets/method/data-4.png", x: 214.0907, y: 74.809, zIndex: 4, wScale: 158.5254 / 335.8286 },
            { id: "part5", src: "./assets/method/data-5.png", x: 214.0907, y: 61.8681, zIndex: 5, wScale: 158.5254 / 335.8286 },
            { id: "part6", src: "./assets/method/data-6.png", x: 213.6187, y: 61.8681, zIndex: 6, wScale: 158.5254 / 335.8286 },
            { id: "part7", src: "./assets/method/data-7.png", x: 276.4564, y: 61.8681, zIndex: 7, wScale: 158.5254 / 335.8286 },
            { id: "part8", src: "./assets/method/data-8.png", x: 276.2867, y: 61.8681, zIndex: 8, wScale: 158.5254 / 335.8286 },
            { id: "part9", src: "./assets/method/data-9.png", x: 186.6253, y: 41.2837, zIndex: 9, wScale: 158.5254 / 335.8286 },
            { id: "part10", src: "./assets/method/data-10.png", x: 186.7941, y: 53.9598, zIndex: 10, wScale: 158.5254 / 335.8286 },
            // aug-staff
            { id: "aug-1", src: "./assets/method/fixed.png", x: 369.0152, y: 51.5939, zIndex: 10, wScale: 82.6936 / 137.3015 },
            { id: "aug-2", src: "./assets/method/transform.png", x: 369.0152, y: 146.1262, zIndex: 10, wScale: 82.6936 / 137.3015 },
            { id: "aug-3", src: "./assets/method/free.png", x: 551.436, y: 146.1262, zIndex: 10, wScale: 82.6936 / 137.3015 },
            // details
            { id: "detail-1", src: "./assets/method/detail-1.png", x: 462.7165, y: 51.5939, zIndex: 11, wScale: 82.6936 / 137.3015 },
            { id: "detail-2", src: "./assets/method/detail-2.png", x: 551.436, y: 51.5939, zIndex: 11, wScale: 82.6936 / 137.3015 },
            { id: "detail-3", src: "./assets/method/detail-3.png", x: 462.7165, y: 146.1262, zIndex: 11, wScale: 82.6936 / 137.3015 },
            { id: "train-diagram", src: "./assets/method/train-1.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 12 },

        ]
    },
    {
        title: "Training",
        caption: "We pass information about each element's augmentation level via learned residuals that modulate the element embeddings within the DiT modulation blocks.",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 212.0753, y: 107.3269, zIndex: 1, wScale: 158.5254 / 335.8286 },
            { id: "part2", src: "./assets/method/data-2.png", x: 193.7225, y: 164.9568, zIndex: 2, wScale: 158.5254 / 335.8286 },
            { id: "part3", src: "./assets/method/data-3.png", x: 241.1396, y: 163.0533, zIndex: 3, wScale: 158.5254 / 335.8286 },
            { id: "part4", src: "./assets/method/data-4.png", x: 214.0907, y: 74.809, zIndex: 4, wScale: 158.5254 / 335.8286 },
            { id: "part5", src: "./assets/method/data-5.png", x: 214.0907, y: 61.8681, zIndex: 5, wScale: 158.5254 / 335.8286 },
            { id: "part6", src: "./assets/method/data-6.png", x: 213.6187, y: 61.8681, zIndex: 6, wScale: 158.5254 / 335.8286 },
            { id: "part7", src: "./assets/method/data-7.png", x: 276.4564, y: 61.8681, zIndex: 7, wScale: 158.5254 / 335.8286 },
            { id: "part8", src: "./assets/method/data-8.png", x: 276.2867, y: 61.8681, zIndex: 8, wScale: 158.5254 / 335.8286 },
            { id: "part9", src: "./assets/method/data-9.png", x: 186.6253, y: 41.2837, zIndex: 9, wScale: 158.5254 / 335.8286 },
            { id: "part10", src: "./assets/method/data-10.png", x: 186.7941, y: 53.9598, zIndex: 10, wScale: 158.5254 / 335.8286 },
            // aug-staff
            { id: "aug-1", src: "./assets/method/fixed.png", x: 369.0152, y: 51.5939, zIndex: 10, wScale: 82.6936 / 137.3015 },
            { id: "aug-2", src: "./assets/method/transform.png", x: 369.0152, y: 146.1262, zIndex: 10, wScale: 82.6936 / 137.3015 },
            { id: "aug-3", src: "./assets/method/free.png", x: 551.436, y: 146.1262, zIndex: 10, wScale: 82.6936 / 137.3015 },
            // details
            { id: "detail-1", src: "./assets/method/detail-1.png", x: 462.7165, y: 51.5939, zIndex: 11, wScale: 82.6936 / 137.3015 },
            { id: "detail-2", src: "./assets/method/detail-2.png", x: 551.436, y: 51.5939, zIndex: 11, wScale: 82.6936 / 137.3015 },
            { id: "detail-3", src: "./assets/method/detail-3.png", x: 462.7165, y: 146.1262, zIndex: 11, wScale: 82.6936 / 137.3015 },
            // training
            { id: "train-diagram", src: "./assets/method/train-1.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 12 },
            { id: "train-modulation", src: "./assets/method/train-2.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 12 },
        ]
    },
    {
        title: "Training",
        caption: "Lastly, we modulate the image embeddings with an added global <span style='font-style: italic;'>coverage score</span> that represents the coverage fraction of the abstraction set after dropping.",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 212.0753, y: 107.3269, zIndex: 1, wScale: 158.5254 / 335.8286 },
            { id: "part2", src: "./assets/method/data-2.png", x: 193.7225, y: 164.9568, zIndex: 2, wScale: 158.5254 / 335.8286 },
            { id: "part3", src: "./assets/method/data-3.png", x: 241.1396, y: 163.0533, zIndex: 3, wScale: 158.5254 / 335.8286 },
            { id: "part4", src: "./assets/method/data-4.png", x: 214.0907, y: 74.809, zIndex: 4, wScale: 158.5254 / 335.8286 },
            { id: "part5", src: "./assets/method/data-5.png", x: 214.0907, y: 61.8681, zIndex: 5, wScale: 158.5254 / 335.8286 },
            { id: "part6", src: "./assets/method/data-6.png", x: 213.6187, y: 61.8681, zIndex: 6, wScale: 158.5254 / 335.8286 },
            { id: "part7", src: "./assets/method/data-7.png", x: 276.4564, y: 61.8681, zIndex: 7, wScale: 158.5254 / 335.8286 },
            { id: "part8", src: "./assets/method/data-8.png", x: 276.2867, y: 61.8681, zIndex: 8, wScale: 158.5254 / 335.8286 },
            { id: "part9", src: "./assets/method/data-9.png", x: 186.6253, y: 41.2837, zIndex: 9, wScale: 158.5254 / 335.8286 },
            { id: "part10", src: "./assets/method/data-10.png", x: 186.7941, y: 53.9598, zIndex: 10, wScale: 158.5254 / 335.8286 },
            // aug-staff
            { id: "aug-1", src: "./assets/method/fixed.png", x: 369.0152, y: 51.5939, zIndex: 10, wScale: 82.6936 / 137.3015 },
            { id: "aug-2", src: "./assets/method/transform.png", x: 369.0152, y: 146.1262, zIndex: 10, wScale: 82.6936 / 137.3015 },
            { id: "aug-3", src: "./assets/method/free.png", x: 551.436, y: 146.1262, zIndex: 10, wScale: 82.6936 / 137.3015 },
            // details
            { id: "detail-1", src: "./assets/method/detail-1.png", x: 462.7165, y: 51.5939, zIndex: 11, wScale: 82.6936 / 137.3015 },
            { id: "detail-2", src: "./assets/method/detail-2.png", x: 551.436, y: 51.5939, zIndex: 11, wScale: 82.6936 / 137.3015 },
            { id: "detail-3", src: "./assets/method/detail-3.png", x: 462.7165, y: 146.1262, zIndex: 11, wScale: 82.6936 / 137.3015 },
            // training
            { id: "train-diagram", src: "./assets/method/train-1.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 12 },
            { id: "train-modulation", src: "./assets/method/train-2.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 12 },
            { id: "train-modulation2", src: "./assets/method/train-3.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 12 },
        ]
    },
    {
        title: "Inference",
        caption: "During inference, the user provides an abstraction set. Changing the abstraction level of individual elements alters their generative role: (i) Aggressive augmentation (green outline) grants the model freedom to interpret and combine elements loosely. (ii) Mid-level augmentation (yellow outline) instructs the model to strictly preserve shape within the composition. (iii) Soft augmentation (red outline) is the most restrictive; the model must maintain the element's exact position and generate the surrounding image. (iv) Finally, detail specification (blue outline) defines spatial relationships between elements in the generated output.",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 84.8457, y: 98.2607, zIndex: 1, wScale: 62.618 / 335.8286 },
            { id: "part2", src: "./assets/method/data-2.png", x: 409.9789, y: 100.4029, zIndex: 2, wScale: 58.8132 / 118.0533 },
            { id: "part3", src: "./assets/method/data-3.png", x: 84.8457, y: 224.2159, zIndex: 12, wScale: 40.2217 / 99.722 },
            { id: "part4", src: "./assets/method/data-4.png", x: 518.3567, y: 100.6498, zIndex: 4, wScale: 38.7214 / 77.7238 },
            { id: "part6", src: "./assets/method/data-6.png", x: 626.7344, y: 100.4029, zIndex: 6, wScale: 19.7346 / 32.6296 },
            { id: "part7", src: "./assets/method/data-7.png", x: 301.6011, y: 100.5263, zIndex: 7, wScale: 67.9457 / 136 },
            { id: "part8", src: "./assets/method/data-8.png", x: 193.2234, y: 100.2794, zIndex: 8, wScale: 67.9457 / 136 },
            { id: "part9", src: "./assets/method/data-9.png", x: 735.1121, y: 100.6498, zIndex: 9, wScale: 28.1323 / 49.1278 },
            // inference
            { id: "inference-1", src: "./assets/method/inference-1.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 3 },

        ]
    },
    {
        title: "FlowLess!",
        caption: "Increasing the <span style='font-style: italic;'>coverage score</span> increases the abstraction level of the generated image, as the flow model implicitly learns to use fewer elements outside the provided abstraction set.",
        images: [
            { id: "part1", src: "./assets/method/data-1.png", x: 84.8457, y: 98.2607, zIndex: 1, wScale: 62.618 / 335.8286 },
            { id: "part2", src: "./assets/method/data-2.png", x: 409.9789, y: 100.4029, zIndex: 2, wScale: 58.8132 / 118.0533 },
            // { id: "part3", src: "./assets/method/data-3.png", x: 84.8457, y: 224.2159, zIndex: 12, wScale: 40.2217 / 99.722 },
            { id: "part4", src: "./assets/method/data-4.png", x: 518.3567, y: 100.6498, zIndex: 4, wScale: 38.7214 / 77.7238 },
            { id: "part6", src: "./assets/method/data-6.png", x: 626.7344, y: 100.4029, zIndex: 6, wScale: 19.7346 / 32.6296 },
            { id: "part7", src: "./assets/method/data-7.png", x: 301.6011, y: 100.5263, zIndex: 7, wScale: 67.9457 / 136 },
            { id: "part8", src: "./assets/method/data-8.png", x: 193.2234, y: 100.2794, zIndex: 8, wScale: 67.9457 / 136 },
            { id: "part9", src: "./assets/method/data-9.png", x: 735.1121, y: 100.6498, zIndex: 9, wScale: 28.1323 / 49.1278 },
            // inference
            { id: "inference-2", src: "./assets/method/inference-2.png", x: CANVAS_MIDDLE_W, y: CANVAS_MIDDLE_H, zIndex: 3 },

        ]
    },

];
// const carouselSections = [carouselSectionsFixed[carouselSectionsFixed.length - 2], carouselSectionsFixed[carouselSectionsFixed.length - 1]];
const carouselSections = carouselSectionsFixed;
function initMethodCarousel() {
    const stage = document.getElementById('carouselStage');
    const titleEl = document.getElementById('carouselTitle');
    const captionEl = document.getElementById('carouselCaption');
    const indicatorEl = document.getElementById('carouselIndicator');
    const nextBtn = document.getElementById('carouselNextBtn');

    if (!stage || !carouselSections.length) return;

    // 1. Set the aspect ratio of the image section based on CANVAS_WIDTH and CANVAS_HEIGHT
    stage.style.aspectRatio = `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}`;

    let currentIndex = 0;
    // Track active image DOM elements by ID: Map<id, { element, removeTimeout, fadeInTimeout, isLoaded, readyToFade }>
    const activeImages = new Map();

    // 3. Recalculate normalized x and y relative to canvas dimensions (as percentage 0-100%)
    function formatX(val) {
        return ((val / CANVAS_WIDTH) * 200);
    }

    function formatY(val) {
        return ((val / CANVAS_HEIGHT) * 200);
    }

    // 2. Set width based on raw image pixel width / CANVAS_WIDTH (or explicit override)
    function applyImageWidth(el, imgConfig) {
        if (imgConfig.width !== undefined && imgConfig.width !== 'auto') {
            console.error('Image width is defined');
            return;
        }
        let targetX = formatX(imgConfig.x !== undefined ? imgConfig.x : 0);
        let targetY = formatY(imgConfig.y !== undefined ? imgConfig.y : 0);
        let addedScale = imgConfig.wScale !== undefined ? imgConfig.wScale : 1.0;
        // Auto define width (%) as (source_image_width / CANVAS_WIDTH) * 100
        if (el.naturalWidth > 0) {
            let targetWidth = addedScale * el.naturalWidth / CANVAS_WIDTH * 100;
            let targetHeight = addedScale * el.naturalHeight / CANVAS_HEIGHT * 100;
            el.style.width = targetWidth + '%';
            el.style.left = (targetX - targetWidth / 2) + '%';
            el.style.top = (targetY - targetHeight / 2) + '%';
        }
    }

    // Image preloading cache and background loading queue
    const preloadedUrls = new Set();
    let currentRenderToken = 0;
    let isCurrentSlideLoading = false;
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
        if (isBgLoading || isCurrentSlideLoading || bgQueue.length === 0 || token !== currentRenderToken) return;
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

    function scheduleBackgroundPreload(fromIndex, token) {
        const orderedUrls = [];
        for (let offset = 1; offset < carouselSections.length; offset++) {
            const secIdx = (fromIndex + offset) % carouselSections.length;
            const sec = carouselSections[secIdx];
            if (sec && sec.images) {
                sec.images.forEach((img) => {
                    if (img.src && !preloadedUrls.has(img.src) && !orderedUrls.includes(img.src)) {
                        orderedUrls.push(img.src);
                    }
                });
            }
        }
        bgQueue = orderedUrls;
        runBgQueue(token);
    }

    const TRANSLATION_DURATION = 1000; // Duration (ms) for translation and fade-out
    let isInitialRender = true;

    const NEXT_ARROW_SVG = `
        <svg viewBox="0 0 24 24">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
        </svg>`;

    const RESTART_ARROW_SVG = `
        <svg viewBox="0 0 24 24">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
            <polyline points="3 3 3 8 8 8"></polyline>
        </svg>`;

    let previousIndex = null;

    function checkHasTranslation(prevImages, nextImages) {
        if (!prevImages || !nextImages) return false;
        const prevMap = new Map();
        prevImages.forEach((img, i) => {
            const id = img.id || (img.src + '_' + i);
            prevMap.set(id, img);
        });

        for (let i = 0; i < nextImages.length; i++) {
            const nextImg = nextImages[i];
            const id = nextImg.id || (nextImg.src + '_' + i);
            if (prevMap.has(id)) {
                const prevImg = prevMap.get(id);
                const prevX = prevImg.x !== undefined ? prevImg.x : 0;
                const prevY = prevImg.y !== undefined ? prevImg.y : 0;
                const nextX = nextImg.x !== undefined ? nextImg.x : 0;
                const nextY = nextImg.y !== undefined ? nextImg.y : 0;

                if (Math.abs(prevX - nextX) > 0.001 || Math.abs(prevY - nextY) > 0.001) {
                    return true;
                }
            }
        }
        return false;
    }

    function renderSection(index) {
        const section = carouselSections[index];
        if (!section) return;

        const renderToken = ++currentRenderToken;
        isCurrentSlideLoading = true;

        const isRestart = (previousIndex === carouselSections.length - 1 && index === 0);
        const prevSection = (previousIndex !== null) ? carouselSections[previousIndex] : null;
        const hasTranslation = (!isRestart && prevSection) ? checkHasTranslation(prevSection.images, section.images) : false;
        const fadeInDelay = (!isInitialRender && !isRestart && hasTranslation) ? TRANSLATION_DURATION : 0;
        const wasInitialRender = isInitialRender;
        isInitialRender = false;
        previousIndex = index;

        // Update Next / Restart button icon based on whether this is the last slide
        if (nextBtn) {
            const isLastSlide = (index === carouselSections.length - 1);
            nextBtn.innerHTML = isLastSlide ? RESTART_ARROW_SVG : NEXT_ARROW_SVG;
            nextBtn.setAttribute('title', isLastSlide ? 'Restart' : 'Next');
            nextBtn.setAttribute('aria-label', isLastSlide ? 'Restart carousel' : 'Next slide');
        }

        // Update Text
        if (titleEl) {
            titleEl.textContent = section.title || '';
        }
        if (captionEl) {
            captionEl.innerHTML = section.caption || '';
        }
        if (indicatorEl) {
            indicatorEl.textContent = `${index + 1} / ${carouselSections.length}`;
        }

        const nextImageConfigs = section.images || [];
        const nextIds = new Set(nextImageConfigs.map((img, i) => img.id || (img.src + '_' + i)));

        // Prioritize loading current slide images
        const currentSlidePromises = nextImageConfigs.map(img => preloadSingleImage(img.src));
        Promise.all(currentSlidePromises).then(() => {
            if (renderToken === currentRenderToken) {
                isCurrentSlideLoading = false;
                scheduleBackgroundPreload(index, renderToken);
            }
        });

        if (isRestart) {
            // When restarting: fade out all images from the last slide and clear active set
            activeImages.forEach((item) => {
                if (item.fadeInTimeout) {
                    clearTimeout(item.fadeInTimeout);
                    item.fadeInTimeout = null;
                }
                if (item.removeTimeout) {
                    clearTimeout(item.removeTimeout);
                    item.removeTimeout = null;
                }
                item.element.removeAttribute('data-carousel-id');
                item.element.style.opacity = '0';

                setTimeout(() => {
                    if (item.element.parentNode) {
                        item.element.parentNode.removeChild(item.element);
                    }
                }, TRANSLATION_DURATION);
            });
            activeImages.clear();
        } else {
            // 1. Handle outgoing images (images not in next section -> fade out and remove)
            activeImages.forEach((item, id) => {
                if (!nextIds.has(id)) {
                    if (item.fadeInTimeout) {
                        clearTimeout(item.fadeInTimeout);
                        item.fadeInTimeout = null;
                    }
                    if (item.removeTimeout) {
                        clearTimeout(item.removeTimeout);
                        item.removeTimeout = null;
                    }
                    item.element.removeAttribute('data-carousel-id');
                    item.element.style.opacity = '0';
                    activeImages.delete(id); // Immediately remove from active set so it's not reused

                    setTimeout(() => {
                        if (item.element.parentNode) {
                            item.element.parentNode.removeChild(item.element);
                        }
                    }, TRANSLATION_DURATION);
                }
            });
        }

        // 2. Handle incoming and moving images
        nextImageConfigs.forEach((imgConfig, i) => {
            const id = imgConfig.id || (imgConfig.src + '_' + i);
            const targetHeight = imgConfig.height !== undefined ? (typeof imgConfig.height === 'number' ? (imgConfig.height / CANVAS_HEIGHT * 100) + '%' : imgConfig.height) : 'auto';
            const targetZIndex = imgConfig.zIndex !== undefined ? imgConfig.zIndex : 1;
            const targetOpacity = imgConfig.opacity !== undefined ? String(imgConfig.opacity) : '1';
            const targetTransform = imgConfig.transform || 'none';

            if (activeImages.has(id)) {
                // Image already exists: cancel removal/fade-in timers, then animate to new position
                const item = activeImages.get(id);
                if (item.removeTimeout) {
                    clearTimeout(item.removeTimeout);
                    item.removeTimeout = null;
                }
                if (item.fadeInTimeout) {
                    clearTimeout(item.fadeInTimeout);
                    item.fadeInTimeout = null;
                }
                const el = item.element;
                applyImageWidth(el, imgConfig);
                el.style.height = targetHeight;
                el.style.zIndex = targetZIndex;
                el.style.transform = targetTransform;
                el.style.opacity = targetOpacity;
            } else {
                // Remove any lingering element with the exact data-carousel-id
                const oldEl = stage.querySelector(`[data-carousel-id="${id}"]`);
                if (oldEl && oldEl.parentNode) {
                    oldEl.parentNode.removeChild(oldEl);
                }

                // New image: create element hidden to avoid unscaled flash
                const el = document.createElement('img');
                el.className = 'carousel-layer-img';
                el.setAttribute('data-carousel-id', id);
                el.src = imgConfig.src;
                el.alt = imgConfig.alt || '';
                el.style.transition = 'none'; // Ensure no transition during initial placement
                el.style.opacity = '0'; // Keep hidden until loaded and positioned
                el.style.height = targetHeight;
                el.style.zIndex = targetZIndex;
                el.style.transform = targetTransform;
                stage.appendChild(el);

                const itemData = {
                    element: el,
                    removeTimeout: null,
                    fadeInTimeout: null,
                    isLoaded: false,
                    readyToFade: wasInitialRender || fadeInDelay === 0
                };

                function showImageIfReady() {
                    if (!itemData.isLoaded) return;
                    const prevTransition = el.style.transition;
                    el.style.transition = 'none';
                    applyImageWidth(el, imgConfig);
                    void el.offsetWidth; // Force layout to apply dimensions before becoming visible

                    if (wasInitialRender) {
                        el.style.opacity = targetOpacity;
                        requestAnimationFrame(() => {
                            el.style.transition = '';
                        });
                    } else if (itemData.readyToFade) {
                        el.style.transition = ''; // Restore CSS transitions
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

                if (!wasInitialRender && fadeInDelay > 0) {
                    itemData.fadeInTimeout = setTimeout(() => {
                        itemData.readyToFade = true;
                        itemData.fadeInTimeout = null;
                        showImageIfReady();
                    }, fadeInDelay);
                }

                activeImages.set(id, itemData);
            }
        });
    }

    // Next Button Click Event (wraps around to 0 on last slide)
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextBtn.classList.remove('highlight');
            currentIndex = (currentIndex + 1) % carouselSections.length;
            renderSection(currentIndex);
        });
    }

    // Initial render
    renderSection(currentIndex);
}

// Initialize when DOM is loaded or immediately if already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMethodCarousel);
} else {
    initMethodCarousel();
}
