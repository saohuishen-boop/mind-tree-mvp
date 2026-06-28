/* =========================================
   配置参数与完整数据库
   ========================================= */
const VISUAL_CONFIG = {
    colors: {
        firstHandInfo: 0x2B271F,
        secondHandInfo: 0x9370db,
        leafActive: '#2e8b57',
        flowerPositive: '#ff7f50',
        flowerNegative: '#6a5acd',
    },
    soilRadius: 240,
    soilParticleCount: 140000,
    soilParticleSize: 1.0,
    treeParticleSize: 1.5,
    growthDuration: 4.5,
    baseNodeScale: 14,
    hoverScaleMultiplier: 1.8
};

const scriptDatabase = [
    {"id":"A_s_1","text":"我本身很喜欢做研究，觉得学术很有意思——看到新产品、好点子时会由衷地兴奋，掌握新技术也让我特别爽。","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":48},
    {"id":"A_s_2","text":"我希望在现在的领域深耕下去，因为有意义，而且我热爱这个领域。","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":28},
    {"id":"A_s_3","text":"实验数据漂亮、文章被接收时那种幸福感，很让我向往。","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":24},
    {"id":"A_s_4","text":"学术工作有自由度，可以自己决定研究方向，和有趣的人交流想法，甚至能去全球各地开会旅行。","dimension":"深造","subDimension":"生活方式","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":39},
    {"id":"A_s_5","text":"我也认可深造后的社会地位。","dimension":"深造","subDimension":"未来发展","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":12},
    {"id":"A_s_6","text":"同时我想测试一下自己到底适不适合做学术，只有真正走进去才知道。","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":25},
    {"id":"A_s_7","text":"另一方面，我很想去深度体验别的国家，接着读书是一个好机会，还能和很多朋友一起。","dimension":"深造","subDimension":"生活方式","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":33},
    {"id":"A_s_8","text":"我还想挑战更独立地生活，锻炼英文水平。","dimension":"深造","subDimension":"生活方式","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":19},
    {"id":"A_s_9","text":"另外，来UIC读书本身就有留学意向，不去总觉得有点亏。","dimension":"深造","subDimension":"经济","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":23},
    {"id":"A_s_10","text":"加上老师和家长的期待，高学历以后找工作也更有竞争力。","dimension":"深造","subDimension":"人际关系","source":"二手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":24},
    {"id":"A_s_11","text":"身边很多人去留学，自己不去好像也不知道该干什么。","dimension":"深造","subDimension":"人际关系","source":"二手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":22},
    {"id":"A_s_12","text":"而且留学拿工签或移民也是很不错的结果。","dimension":"深造","subDimension":"未来发展","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":17},
    {"id":"A_s_13","text":"我喜欢做研究","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":7},
    {"id":"A_s_14","text":"希望听到一些refreshing的学术信息","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":14},
    {"id":"A_s_15","text":"想测试自己到底适不适合做学术","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":13},
    {"id":"A_s_16","text":"想去深度体验别的国家","dimension":"深造","subDimension":"生活方式","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":10},
    {"id":"A_s_17","text":"更方便去别的国家玩","dimension":"深造","subDimension":"生活方式","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":9},
    {"id":"A_s_18","text":"很多朋友也去 一起去就可以继续一起玩","dimension":"深造","subDimension":"人际关系","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":18},
    {"id":"A_s_19","text":"想挑战一下更独立面对生活","dimension":"深造","subDimension":"生活方式","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":12},
    {"id":"A_s_20","text":"锻炼英文水平","dimension":"深造","subDimension":"未来发展","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":6},
    {"id":"A_s_21","text":"沉没成本 来uic读书本身就是有留学的意向 而且本身就比别的学校留学更方便 如果不去/不利用上这个机会感觉很亏","dimension":"深造","subDimension":"经济","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":41},
    {"id":"A_s_22","text":"老师 家长的期待","dimension":"深造","subDimension":"人际关系","source":"二手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":8},
    {"id":"A_s_23","text":"高学历以后可能找工作更有竞争力","dimension":"深造","subDimension":"未来发展","source":"二手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":14},
    {"id":"A_s_24","text":"因为大家都去留学了 感觉不去的话不知道要干什么","dimension":"深造","subDimension":"人际关系","source":"二手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":21},
    {"id":"A_s_25","text":"想通过留学拿工签或移民","dimension":"深造","subDimension":"未来发展","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":11},
    {"id":"A_s_26","text":"想在学术圈深耕，投入研究事业，认为这样有意义","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":20},
    {"id":"A_s_27","text":"做研究本身是一件很有意思的事情，看到新产品，好的idea让人感到兴奋","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":28},
    {"id":"A_s_28","text":"有funding可以支持继续做研究","dimension":"深造","subDimension":"经济","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":12},
    {"id":"A_s_29","text":"相对而言有一定的自由性，比如决定自己的研究方向和研究topic","dimension":"深造","subDimension":"生活方式","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":25},
    {"id":"A_s_30","text":"可以和很多很有意思的人交流很多很有意思的idea","dimension":"深造","subDimension":"人际关系","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":20},
    {"id":"A_s_31","text":"拿着报销全球公费旅游","dimension":"深造","subDimension":"经济","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":9},
    {"id":"A_s_32","text":"所谓社会地位高（如高校老师，x博）","dimension":"深造","subDimension":"未来发展","source":"二手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":16},
    {"id":"A_s_33","text":"如果发了顶刊幸福感会满满","dimension":"深造","subDimension":"心理状态","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":12},
    {"id":"A_s_34","text":"如果实验结果好也会幸福感满满","dimension":"深造","subDimension":"心理状态","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":13},
    {"id":"A_s_35","text":"掌握一项新技术很爽","dimension":"深造","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":9},
    {"id":"A_w_1","text":"有时我不想只停留在纯理论研究，更想做落地的具体事务。","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":23},
    {"id":"A_w_2","text":"一步步完成任务会收获成就感，而学术需要长期延迟满足。","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":24},
    {"id":"A_w_3","text":"我希望看到自己的工作成果。","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":11},
    {"id":"A_w_4","text":"做策划或设计产品，能及时看到大众反馈，从中肯定自身价值。","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":24},
    {"id":"A_w_5","text":"同时有机会直接去做人们真正需要的事情，这是我的梦想。","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":23},
    {"id":"A_w_6","text":"我也想靠自己的能力独立生活，经济独立会很有成就感。","dimension":"工作","subDimension":"经济","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":22},
    {"id":"A_w_7","text":"工作是获取收入最直接的途径，有经济基础之后甚至可以自给自足继续做学术。","dimension":"工作","subDimension":"经济","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":29},
    {"id":"A_w_8","text":"我也希望在工作中结识各行各业的人，拥有全新的人际体验。","dimension":"工作","subDimension":"人际关系","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":24},
    {"id":"A_w_9","text":"父母常说读书就是还没有真正接触社会，很多事只有亲身经历才知道。","dimension":"工作","subDimension":"人际关系","source":"二手信息","type":"leaf","emotionTone":"中性","timeState":"过去发生","weight":27},
    {"id":"A_w_10","text":"投身工作可以跳出固有视角，不带滤镜地去感受真实社会。","dimension":"工作","subDimension":"人际关系","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":22},
    {"id":"A_w_11","text":"职场经历可以帮助我慢慢认清自己适合什么职业方向。","dimension":"工作","subDimension":"未来发展","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":20},
    {"id":"A_w_12","text":"我从未正式工作过，所以对职场生活充满好奇，也期待看到自己的真实表现。","dimension":"工作","subDimension":"生活方式","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":27},
    {"id":"A_w_13","text":"工作也能带来另一种生活自由，即便上班时间固定，也能拥有属于自己的空闲时间。","dimension":"工作","subDimension":"生活方式","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":29},
    {"id":"A_w_14","text":"想做一些具体的事 感觉一步一步完成任务会很有成就感","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":21},
    {"id":"A_w_15","text":"想看到自己的'产出'直接被使用/落地：论文可能只有对该话题感兴趣的人看，而且想让更多人看到就需要发表这个过程好累。但我做的策划，设计的产品，能立刻看到结果和反馈，这种'有用'的感觉很幸福。","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":74},
    {"id":"A_w_16","text":"想get in touch with real life 我爹经常说 读书就是还没有真正接触社会 但是有很多东西是只有亲身经历才会知道的 这让我很好奇","dimension":"工作","subDimension":"人际关系","source":"二手信息","type":"flower","emotionTone":"积极","timeState":"过去发生","weight":44},
    {"id":"A_w_17","text":"从来没有正儿八经的上班 感觉很好奇 很期待自己的工作表现嘻嘻","dimension":"工作","subDimension":"生活方式","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":24},
    {"id":"A_w_18","text":"想靠自己活下来，不用花父母的钱，感觉会很有成就感","dimension":"工作","subDimension":"经济","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":21},
    {"id":"A_w_19","text":"想搞清楚自己到底喜欢什么工作，多多探索可能性","dimension":"工作","subDimension":"未来发展","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":19},
    {"id":"A_w_20","text":"想遇到完全不同的人 感觉很好玩","dimension":"工作","subDimension":"人际关系","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":13},
    {"id":"A_w_21","text":"缺钱，我要经济独立，向父母要钱不爽，能大手大脚花钱爽，能给亲友大手大脚花钱更爽，钱能满足大部分需求，钱不止帮助自己也可以帮助别人，钱可以让所有人过上好生活。。。。。工作是离赚钱最接近的方式。有钱甚至可以自给自足做研究","dimension":"工作","subDimension":"经济","source":"一手信息","type":"flower","emotionTone":"积极","timeState":"正在发生","weight":111},
    {"id":"A_w_22","text":"父母期望","dimension":"工作","subDimension":"人际关系","source":"二手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":4},
    {"id":"A_w_23","text":"另一种方式的自由，如可支配的自由时间，上班的时间是固定的","dimension":"工作","subDimension":"生活方式","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":25},
    {"id":"A_w_24","text":"可以不带滤镜看社会，相对真实的体验","dimension":"工作","subDimension":"人际关系","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":16},
    {"id":"A_w_25","text":"实用，人们真正需要的，真正能用到的","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":15},
    {"id":"A_w_26","text":"太精致，做研究好多是精致的垃圾","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"flower","emotionTone":"消极","timeState":"正在发生","weight":14},
    {"id":"A_w_27","text":"看似自由实则并非，topic不好发表将不被支持","dimension":"工作","subDimension":"未来发展","source":"一手信息","type":"flower","emotionTone":"消极","timeState":"正在发生","weight":19},
    {"id":"A_w_28","text":"太多故事家，需要更多实干家","dimension":"工作","subDimension":"兴趣","source":"一手信息","type":"leaf","emotionTone":"中性","timeState":"正在发生","weight":11},
    {"id":"A_w_29","text":"及时反馈太少，很容易倦怠","dimension":"工作","subDimension":"心理状态","source":"一手信息","type":"flower","emotionTone":"消极","timeState":"正在发生","weight":11},
    {"id":"A_w_30","text":"自我怀疑太多，容易推进不下去项目","dimension":"工作","subDimension":"心理状态","source":"一手信息","type":"flower","emotionTone":"消极","timeState":"正在发生","weight":14},
    {"id":"A_w_31","text":"毕业压力大，找工作压力大（年龄，etc.）","dimension":"工作","subDimension":"心理状态","source":"一手信息","type":"flower","emotionTone":"消极","timeState":"正在发生","weight":18},
    {"id":"A_w_32","text":"孤独，无助","dimension":"工作","subDimension":"心理状态","source":"一手信息","type":"flower","emotionTone":"消极","timeState":"正在发生","weight":6},
    {"id":"A_w_33","text":"听说会和朋友越走越远","dimension":"工作","subDimension":"人际关系","source":"二手信息","type":"flower","emotionTone":"消极","timeState":"过去发生","weight":9}
];

function createCircleTexture(size = 64, color = '#ffffff') {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const center = size / 2;
    const radius = size * 0.45;
    const gradient = ctx.createRadialGradient(center, center, radius * 0.1, center, center, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.fill();
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    return texture;
}
const globalParticleTexture = createCircleTexture(64, '#ffffff');

/* =========================================
   Three.js 核心环境与骨架构建
   ========================================= */
window.isHoveringTree = false;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xa8d9ff, 0.0018);
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 60, 320);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setClearColor(0x000000, 0);
renderer.domElement.style.background = 'transparent';
renderer.domElement.style.display = 'block';
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.getElementById('canvas-container').appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.5;
controls.maxPolarAngle = Math.PI / 2 + 0.1;
controls.target.set(0, 80, 0);
controls.update();

let treeGroup = new THREE.Group();
scene.add(treeGroup);

let friendTreeGroup = new THREE.Group();
friendTreeGroup.position.set(300, 0, 0);
scene.add(friendTreeGroup);

let pollenConnections = [];
let interactableNodes = [];
let branchTips = [];
let leftTips = [];
let rightTips = [];
let leftTipIndex = 0;
let rightTipIndex = 0;

let treeParticlesPoints = null;
let treeParticlesTargetPositions = null;
let treeParticlesStartPositions = null;
let treeParticleDelays = null;
let trunkGrowthStart = null;
let trunkGrowthDuration = VISUAL_CONFIG.growthDuration;
let treeBuilt = false;

function buildSoil() {
    const soilGeo = new THREE.BufferGeometry();
    const soilParticleCount = VISUAL_CONFIG.soilParticleCount;
    const positions = new Float32Array(soilParticleCount * 3);
    const colors = new Float32Array(soilParticleCount * 3);

    const colorBrown = new THREE.Color(VISUAL_CONFIG.colors.firstHandInfo);
    const colorPurple = new THREE.Color(VISUAL_CONFIG.colors.secondHandInfo);

    for (let i = 0; i < soilParticleCount; i++) {
        const featherDegree = 4;
        const r = Math.pow(Math.random(), featherDegree) * VISUAL_CONFIG.soilRadius;
        const theta = Math.random() * Math.PI * 2;
        const x = Math.cos(theta) * r;
        const z = Math.sin(theta) * r;
        const y = -3 + Math.random() * 2.5;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        let mixRatio = (x + VISUAL_CONFIG.soilRadius) / (VISUAL_CONFIG.soilRadius * 2);
        const mixedColor = colorBrown.clone().lerp(colorPurple, mixRatio);
        colors[i * 3] = mixedColor.r;
        colors[i * 3 + 1] = mixedColor.g;
        colors[i * 3 + 2] = mixedColor.b;
    }

    soilGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    soilGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const soilMat = new THREE.PointsMaterial({
        size: VISUAL_CONFIG.soilParticleSize,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        map: globalParticleTexture,
        depthWrite: false,
        alphaTest: 0.05,
        blending: THREE.NormalBlending
    });
    const soilPointsObj = new THREE.Points(soilGeo, soilMat);
    soilPointsObj.userData = { type: 'soil' };
    treeGroup.add(soilPointsObj);
}

function buildTreeStructure(text) {
    branchTips = [];
    window.dimensionNodes = [];

    const sentenceCount = Math.max(1, text.split(/[。专！？?!；；]/).filter(Boolean).length);
    const textFactor = Math.min(1.35, Math.max(1, text.length / 120));
    const baseLength = 48 * textFactor;
    const baseThickness = 8.5;

    let allPoints = [];
    let allColors = [];
    let allDirs = [];

    const colorBrown = new THREE.Color(VISUAL_CONFIG.colors.firstHandInfo);
    const colorPurple = new THREE.Color(VISUAL_CONFIG.colors.secondHandInfo);

    function sampleCylinderDoubleTrack(pointsArr, colorsArr, dirsArr, colorA, colorB, start, dir, len, rBot, rTop, count) {
        let vUp = new THREE.Vector3(0, 1, 0);
        if (Math.abs(dir.y) > 0.99) vUp.set(1, 0, 0);
        let quaternion = new THREE.Quaternion().setFromUnitVectors(vUp, dir);
        let vX = new THREE.Vector3(1, 0, 0).applyQuaternion(quaternion);
        let vZ = new THREE.Vector3(0, 0, 1).applyQuaternion(quaternion);

        for (let i = 0; i < count; i++) {
            let hVal = Math.random();
            let h = hVal * len;
            let rMax = rBot + (rTop - rBot) * hVal;
            let twistH = hVal < 0.75 ? hVal : 0.75 + (hVal - 0.75) * 0.2;
            let twistAngle = twistH * Math.PI * 2.5;

            let sepDir = vX.clone().applyAxisAngle(dir, twistAngle).normalize();
            let base = start.clone().add(dir.clone().multiplyScalar(h));

            let splitForce = Math.pow(hVal, 6) * 2.2;
            let trackSep = rMax * (0.3 + splitForce);

            let subR = Math.sqrt(Math.random()) * (rMax * 0.35);

            let subTheta = Math.random() * Math.PI * 2;
            let subOffsetVec = vX.clone().multiplyScalar(Math.cos(subTheta) * subR).add(vZ.clone().multiplyScalar(Math.sin(subTheta) * subR));

            let posA = base.clone().add(sepDir.clone().multiplyScalar(trackSep)).add(subOffsetVec);
            pointsArr.push(posA.x, posA.y, posA.z);
            colorsArr.push(colorA.r, colorA.g, colorA.b);
            dirsArr.push(dir.x, dir.y, dir.z);

            let posB = base.clone().add(sepDir.clone().multiplyScalar(-trackSep)).add(subOffsetVec);
            pointsArr.push(posB.x, posB.y, posB.z);
            colorsArr.push(colorB.r, colorB.g, colorB.b);
            dirsArr.push(dir.x, dir.y, dir.z);
        }
    }

    const trunkHeight = 65;
    const splitPoint = new THREE.Vector3(0, trunkHeight, 0);

    const trunkParticleCount = 70000;
    for (let i = 0; i < trunkParticleCount; i++) {
        let hVal = 1 - Math.pow(Math.random(), 1.2);
        let y = hVal * trunkHeight;

        let trackSep = 8 * (1 - hVal) + 4 * hVal;
        let subRadius = 12 * (1 - hVal) + 5;
        let twistAngle = hVal * Math.PI * 2.0;

        let coreX_A = Math.cos(twistAngle) * trackSep;
        let coreZ_A = Math.sin(twistAngle) * trackSep;
        let coreX_B = Math.cos(twistAngle + Math.PI) * trackSep;
        let coreZ_B = Math.sin(twistAngle + Math.PI) * trackSep;

        let rA = Math.sqrt(Math.random()) * subRadius;
        let thetaA = Math.random() * Math.PI * 2;
        allPoints.push(coreX_A + Math.cos(thetaA) * rA, y + (Math.random() - 0.5) * subRadius, coreZ_A + Math.sin(thetaA) * rA);
        allColors.push(colorBrown.r, colorBrown.g, colorBrown.b);
        allDirs.push(0, 1, 0);

        let rB = Math.sqrt(Math.random()) * subRadius;
        let thetaB = Math.random() * Math.PI * 2;
        allPoints.push(coreX_B + Math.cos(thetaB) * rB, y + (Math.random() - 0.5) * subRadius, coreZ_B + Math.sin(thetaB) * rB);
        allColors.push(colorPurple.r, colorPurple.g, colorPurple.b);
        allDirs.push(0, 1, 0);
    }

    const leftWeight = scriptDatabase.filter(d => d.dimension === '深造').reduce((sum, d) => sum + d.weight, 0);
    const rightWeight = scriptDatabase.filter(d => d.dimension === '工作').reduce((sum, d) => sum + d.weight, 0);
    const leftThickness = baseThickness * Math.max(0.6, leftWeight / 250);
    const rightThickness = baseThickness * Math.max(0.6, rightWeight / 250);

    let majorLeftDir = new THREE.Vector3(-0.95, 0.65, 0).normalize();
    let majorRightDir = new THREE.Vector3(0.95, 0.65, 0).normalize();
    let majorBranchLen = baseLength * 0.95;

    let leftMajorCount = Math.floor(majorBranchLen * leftThickness * 15);
    sampleCylinderDoubleTrack(allPoints, allColors, allDirs, colorBrown, colorPurple, splitPoint, majorLeftDir, majorBranchLen, leftThickness * 0.6, leftThickness * 0.3, leftMajorCount);

    let rightMajorCount = Math.floor(majorBranchLen * rightThickness * 15);
    sampleCylinderDoubleTrack(allPoints, allColors, allDirs, colorBrown, colorPurple, splitPoint, majorRightDir, majorBranchLen, rightThickness * 0.6, rightThickness * 0.3, rightMajorCount);

    const subDimensionsList = ["兴趣", "心理状态", "经济", "人际关系", "生活方式", "未来发展"];
    let upVec = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < subDimensionsList.length; i++) {
        let subDim = subDimensionsList[i];
        let nodeFrac = 0.15 + (i * 0.15);

        let leftDimStart = splitPoint.clone().add(majorLeftDir.clone().multiplyScalar(majorBranchLen * nodeFrac));
        let rightDimStart = splitPoint.clone().add(majorRightDir.clone().multiplyScalar(majorBranchLen * nodeFrac));

        let phi = i * 2.4;
        let coneSpread = 0.95;

        let leftOrtho = new THREE.Vector3().crossVectors(majorLeftDir, upVec).normalize();
        let leftOrthoB = new THREE.Vector3().crossVectors(majorLeftDir, leftOrtho).normalize();
        let leftDimDir = majorLeftDir.clone().add(leftOrtho.multiplyScalar(Math.cos(phi) * coneSpread)).add(leftOrthoB.multiplyScalar(Math.sin(phi) * coneSpread)).add(new THREE.Vector3(0, 0.35, 0)).normalize();

        let rightOrtho = new THREE.Vector3().crossVectors(majorRightDir, upVec).normalize();
        let rightOrthoB = new THREE.Vector3().crossVectors(majorRightDir, rightOrtho).normalize();
        let rightDimDir = majorRightDir.clone().add(rightOrtho.multiplyScalar(Math.cos(phi) * coneSpread)).add(rightOrthoB.multiplyScalar(Math.sin(phi) * coneSpread)).add(new THREE.Vector3(0, 0.35, 0)).normalize();

        let dimBranchLen = baseLength * 1.35;
        let dimThickLeft = leftThickness * 0.45;
        let dimThickRight = rightThickness * 0.45;

        let leftDimCount = Math.floor(dimBranchLen * dimThickLeft * 12);
        sampleCylinderDoubleTrack(allPoints, allColors, allDirs, colorBrown, colorPurple, leftDimStart, leftDimDir, dimBranchLen, dimThickLeft, dimThickLeft * 0.15, leftDimCount);
        let leftTipPos = leftDimStart.clone().add(leftDimDir.clone().multiplyScalar(dimBranchLen * 0.95));
        window.dimensionNodes.push({ isLeft: true, subDimension: subDim, pos: leftTipPos, startPos: leftDimStart, baseDir: leftDimDir, length: dimBranchLen, thickness: dimThickLeft });

        let rightDimCount = Math.floor(dimBranchLen * dimThickRight * 12);
        sampleCylinderDoubleTrack(allPoints, allColors, allDirs, colorBrown, colorPurple, rightDimStart, rightDimDir, dimBranchLen, dimThickRight, dimThickRight * 0.15, rightDimCount);
        let rightTipPos = rightDimStart.clone().add(rightDimDir.clone().multiplyScalar(dimBranchLen * 0.95));
        window.dimensionNodes.push({ isLeft: false, subDimension: subDim, pos: rightTipPos, startPos: rightDimStart, baseDir: rightDimDir, length: dimBranchLen, thickness: dimThickRight });
    }

    treeParticlesTargetPositions = new Float32Array(allPoints);
    treeParticlesStartPositions = new Float32Array(allPoints.length);
    treeParticleDelays = new Float32Array(allPoints.length / 3);

    let maxDist = 0;
    for (let i = 0; i < allPoints.length; i += 3) {
        let dist = Math.sqrt(allPoints[i]**2 + allPoints[i+1]**2 + allPoints[i+2]**2);
        if (dist > maxDist) maxDist = dist;
    }

    const slideDistance = 35;
    for (let i = 0, pIndex = 0; i < allPoints.length; i += 3, pIndex++) {
        let targetX = allPoints[i];
        let targetY = allPoints[i+1];
        let targetZ = allPoints[i+2];
        let dirX = allDirs[i];
        let dirY = allDirs[i+1];
        let dirZ = allDirs[i+2];

        treeParticlesStartPositions[i] = targetX - dirX * slideDistance;
        treeParticlesStartPositions[i + 1] = targetY - dirY * slideDistance;
        treeParticlesStartPositions[i + 2] = targetZ - dirZ * slideDistance;

        let dist = Math.sqrt(targetX**2 + targetY**2 + targetZ**2);
        treeParticleDelays[pIndex] = Math.min(0.85, Math.max(0, (dist / (maxDist || 1)) * 0.75 + Math.random() * 0.08));
    }

    const hiddenPositions = new Float32Array(allPoints.length);
    for (let i = 0; i < hiddenPositions.length; i += 3) {
        hiddenPositions[i] = 0;
        hiddenPositions[i+1] = -9999;
        hiddenPositions[i+2] = 0;
    }

    const treeParticlesGeo = new THREE.BufferGeometry();
    treeParticlesGeo.setAttribute('position', new THREE.Float32BufferAttribute(hiddenPositions, 3));
    treeParticlesGeo.setAttribute('color', new THREE.Float32BufferAttribute(allColors, 3));

    treeParticlesGeo.boundingBox = new THREE.Box3(
        new THREE.Vector3(-200, -50, -200),
        new THREE.Vector3(200, 200, 200)
    );
    treeParticlesGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 80, 0), 250);

    const treeParticlesMat = new THREE.PointsMaterial({
        size: VISUAL_CONFIG.treeParticleSize,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        map: globalParticleTexture,
        depthWrite: false,
        blending: THREE.NormalBlending
    });

    treeParticlesPoints = new THREE.Points(treeParticlesGeo, treeParticlesMat);
    treeParticlesPoints.frustumCulled = false;
    treeParticlesPoints.userData = { growing: true, type: 'trunk' };
    treeGroup.add(treeParticlesPoints);
}

function createTextTexture(text, bgColor) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    const gradient = ctx.createRadialGradient(128, 128, 20, 128, 128, 120);
    gradient.addColorStop(0, bgColor);
    gradient.addColorStop(0.5, bgColor.replace(')', ', 0.6)').replace('rgb', 'rgba'));
    gradient.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    ctx.font = "bold 80px 'Segoe UI'";
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text.charAt(0), 128, 128);

    return new THREE.CanvasTexture(canvas);
}

function initBareTree() {
    buildSoil();
    branchTips = [];
    leftTips = [];
    rightTips = [];
}

async function mockAIAnalysis(inputText) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const cleanInput = inputText.replace(/[^\u4e00-\u9fa5a-zA-Z]/g, '');

            const matchedResults = scriptDatabase.filter(item => {
                const cleanItem = item.text.replace(/[^\u4e00-\u9fa5a-zA-Z]/g, '');
                return cleanInput.includes(cleanItem) || cleanItem.includes(cleanInput);
            });

            if (matchedResults.length === 0 && cleanInput.length > 0) {
                matchedResults.push({
                    dimension: "深造",
                    subDimension: "兴趣",
                    source: "一手信息",
                    type: "flower",
                    emotionTone: "积极",
                    timeState: "正在发生",
                    weight: 20,
                    text: inputText.substring(0, 20) + "..."
                });
            }
            resolve(matchedResults);
        }, 600);
    });
}

const clock = new THREE.Clock();

// 💡 核心暴露方法：由 UI 页面的 sowing.js 最后一步调用！
window.start3DTree = async function(text) {
    if (!text) text = "默认种子生长";

    const parsedDataArray = await mockAIAnalysis(text);

    if (!treeBuilt) {
        buildTreeStructure(text);
        treeBuilt = true;
        trunkGrowthStart = clock.getElapsedTime();
        await new Promise(resolve => setTimeout(resolve, Math.ceil(trunkGrowthDuration * 1000) + 50));
    }

    parsedDataArray.forEach((parsedData, index) => {
        setTimeout(() => {
            const isLeft = parsedData.dimension === '深造';
            const isFirstHand = parsedData.source === '一手信息';
            const targetColorHex = isFirstHand ? VISUAL_CONFIG.colors.firstHandInfo : VISUAL_CONFIG.colors.secondHandInfo;
            const twigColorObj = new THREE.Color(targetColorHex);

            let dimNode = window.dimensionNodes.find(n => n.isLeft === isLeft && n.subDimension === parsedData.subDimension);
            if (!dimNode) dimNode = window.dimensionNodes.find(n => n.isLeft === isLeft);
            if (!dimNode) return;

            let branchHVal = 0.35 + Math.random() * 0.6;
            let spawnBasePos = dimNode.startPos.clone().add(dimNode.baseDir.clone().multiplyScalar(dimNode.length * branchHVal));

            let twistH = branchHVal < 0.75 ? branchHVal : 0.75 + (branchHVal - 0.75) * 0.2;
            let twistAngle = twistH * Math.PI * 2.5;
            let vUp = new THREE.Vector3(0, 1, 0);
            if (Math.abs(dimNode.baseDir.y) > 0.99) vUp.set(1, 0, 0);
            let quaternion = new THREE.Quaternion().setFromUnitVectors(vUp, dimNode.baseDir);
            let vX = new THREE.Vector3(1, 0, 0).applyQuaternion(quaternion);
            let sepDir = vX.clone().applyAxisAngle(dimNode.baseDir, twistAngle).normalize();

            let rBot = dimNode.thickness;
            let rTop = dimNode.thickness * 0.15;
            let rMax = rBot + (rTop - rBot) * branchHVal;
            let splitForce = Math.pow(branchHVal, 6) * 2.2;
            let trackSep = rMax * (0.3 + splitForce);

            if (isFirstHand) {
                spawnBasePos.add(sepDir.clone().multiplyScalar(trackSep));
            } else {
                spawnBasePos.add(sepDir.clone().multiplyScalar(-trackSep));
            }

            let deviationX = (Math.random() - 0.5) * 1.1;
            let deviationZ = (Math.random() - 0.5) * 1.1;
            let twigDir = dimNode.baseDir.clone()
                .applyAxisAngle(new THREE.Vector3(1,0,0), deviationX)
                .applyAxisAngle(new THREE.Vector3(0,0,1), deviationZ)
                .add(new THREE.Vector3(0, 0.5, 0))
                .add(isFirstHand ? sepDir.clone().multiplyScalar(0.4) : sepDir.clone().multiplyScalar(-0.4))
                .normalize();

            let dataWeight = parsedData.weight || 20;
            let twigThick = Math.max(1.3, dataWeight / 14);
            let twigLength = 14 + Math.max(4, dataWeight / 4);

            let twigPoints = [];
            let twigColors = [];
            let targetPoints = [];
            let twigHVals = [];

            let vUpTwig = new THREE.Vector3(0, 1, 0);
            if (Math.abs(twigDir.y) > 0.99) vUpTwig.set(1, 0, 0);
            let quaternionTwig = new THREE.Quaternion().setFromUnitVectors(vUpTwig, twigDir);
            let vXTwig = new THREE.Vector3(1, 0, 0).applyQuaternion(quaternionTwig);
            let vZTwig = new THREE.Vector3(0, 0, 1).applyQuaternion(quaternionTwig);

            let twigParticleCount = Math.floor(twigLength * twigThick * 20.0);

            for (let k = 0; k < twigParticleCount; k++) {
                let hVal = Math.random();
                let rVal = Math.sqrt(Math.random());
                let theta = Math.random() * Math.PI * 2;

                let thicknessModifier = 1.0 - hVal * 0.6;
                let r = rVal * (twigThick * thicknessModifier);

                let wPos = spawnBasePos.clone()
                    .add(twigDir.clone().multiplyScalar(hVal * twigLength))
                    .add(vXTwig.clone().multiplyScalar(r * Math.cos(theta)))
                    .add(vZTwig.clone().multiplyScalar(r * Math.sin(theta)));

                targetPoints.push(wPos.x, wPos.y, wPos.z);
                twigPoints.push(spawnBasePos.x, spawnBasePos.y, spawnBasePos.z);
                twigColors.push(twigColorObj.r, twigColorObj.g, twigColorObj.b);
                twigHVals.push(hVal);
            }

            const twigGeo = new THREE.BufferGeometry();
            twigGeo.setAttribute('position', new THREE.Float32BufferAttribute(twigPoints, 3));
            twigGeo.setAttribute('color', new THREE.Float32BufferAttribute(twigColors, 3));

            const twigMat = new THREE.PointsMaterial({
                size: VISUAL_CONFIG.treeParticleSize,
                vertexColors: true,
                transparent: true,
                opacity: 0.95,
                map: globalParticleTexture,
                depthWrite: false,
                blending: THREE.NormalBlending
            });
            const twigPointsObj = new THREE.Points(twigGeo, twigMat);
            twigPointsObj.userData = {
                type: 'twig',
                text: parsedData.text,
                dimension: parsedData.dimension,
                subDimension: parsedData.subDimension,
                source: parsedData.source
            };
            treeGroup.add(twigPointsObj);

            let startTime = null;
            let growDuration = 1200;

            function animateTwig(time) {
                if (!startTime) startTime = time;
                let elapsed = time - startTime;
                let globalProgress = Math.min(1, elapsed / growDuration);

                const positions = twigGeo.getAttribute('position').array;
                let finished = true;

                for(let i=0; i < twigParticleCount; i++) {
                    let idx = i * 3;
                    let targetX = targetPoints[idx];
                    let targetY = targetPoints[idx+1];
                    let targetZ = targetPoints[idx+2];
                    let hVal = twigHVals[i];

                    let startT = hVal * 0.7;
                    let localProgress = Math.max(0, Math.min(1, (globalProgress - startT) / 0.3));

                    if (localProgress > 0) {
                        const eased = localProgress * (2 - localProgress);
                        positions[idx] = spawnBasePos.x + (targetX - spawnBasePos.x) * eased;
                        positions[idx+1] = spawnBasePos.y + (targetY - spawnBasePos.y) * eased;
                        positions[idx+2] = spawnBasePos.z + (targetZ - spawnBasePos.z) * eased;
                    }

                    if (localProgress < 1) finished = false;
                }

                twigGeo.getAttribute('position').needsUpdate = true;

                if (!finished) {
                    requestAnimationFrame(animateTwig);
                }
            }
            requestAnimationFrame(animateTwig);

            setTimeout(() => {
                const spawnPos = spawnBasePos.clone().add(twigDir.clone().multiplyScalar(twigLength));

                let colorHexStr = parsedData.type === 'leaf' ?
                    (parsedData.timeState === '过去发生' ? '#1a4f2e' : VISUAL_CONFIG.colors.leafActive) :
                    (parsedData.emotionTone === '积极' ? VISUAL_CONFIG.colors.flowerPositive : VISUAL_CONFIG.colors.flowerNegative);

                const colorObj = new THREE.Color(colorHexStr);
                const rgbStr = `rgb(${Math.round(colorObj.r*255)}, ${Math.round(colorObj.g*255)}, ${Math.round(colorObj.b*255)})`;

                const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: createTextTexture(parsedData.text, rgbStr),
                    transparent: true,
                    depthWrite: false,
                    blending: THREE.AdditiveBlending
                }));
                sprite.position.copy(spawnPos);
                sprite.scale.set(0.01, 0.01, 1);

                sprite.userData = {
                    ...parsedData,
                    emotion: parsedData.emotionTone,
                    baseColor: colorHexStr,
                    targetScale: VISUAL_CONFIG.baseNodeScale
                };

                treeGroup.add(sprite);
                interactableNodes.push(sprite);
            }, growDuration - 200);

        }, index * 400);
    });

    setTimeout(() => {
        const verticalGuide = document.getElementById('vertical-guide');
        if (verticalGuide) verticalGuide.classList.add('visible');

        const connectBtn = document.getElementById('connect-btn');
        if (connectBtn) connectBtn.classList.add('visible');

        friendTreeGroup.copy(treeGroup, true);
        friendTreeGroup.position.set(300, 0, 0);
        friendTreeGroup.rotation.y = Math.PI * 0.8;
        friendTreeGroup.visible = false;

    }, parsedDataArray.length * 400 + 1500);
};

/* =========================================
   交互与渲染循环
   ========================================= */
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hoveredNode = null;

window.addEventListener('pointermove', onPointerMove);

function getDistanceToSegment(p, a, b) {
    const ab = new THREE.Vector3().subVectors(b, a);
    const ap = new THREE.Vector3().subVectors(p, a);
    let t = ap.dot(ab) / ab.lengthSq();
    t = Math.max(0, Math.min(1, t));
    const closest = a.clone().add(ab.multiplyScalar(t));
    return p.distanceTo(closest);
}

function onPointerMove(event) {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const tooltip = document.getElementById('floating-tooltip');
    if(!tooltip) return;

    let posX = event.clientX + 15;
    let posY = event.clientY + 15;
    if (posX + 280 > window.innerWidth) posX = event.clientX - 290;
    if (posY + 180 > window.innerHeight) posY = event.clientY - 190;
    tooltip.style.left = posX + 'px';
    tooltip.style.top = posY + 'px';

    let isHoveringSomething = false;
    let allInteractableSprites = [];
    let mainSkeletons = [];

    if (typeof treeGroup !== 'undefined' && treeGroup) {
        treeGroup.traverse(child => {
            if (child.isSprite) allInteractableSprites.push(child);
            if (child.isPoints && child.userData && typeof child.userData.growing !== 'undefined') {
                mainSkeletons.push(child);
            }
        });
    }

    if (typeof friendTreeGroup !== 'undefined' && friendTreeGroup && friendTreeGroup.visible) {
        friendTreeGroup.traverse(child => {
            if (child.isSprite) allInteractableSprites.push(child);
            if (child.isPoints && child.userData && typeof child.userData.growing !== 'undefined') {
                mainSkeletons.push(child);
            }
        });
    }

    if (allInteractableSprites.length > 0) {
        const spriteIntersects = raycaster.intersectObjects(allInteractableSprites);

        if (hoveredNode) {
            hoveredNode.scale.set(0.1, 0.1, 1);
            hoveredNode = null;
        }

        if (spriteIntersects.length > 0) {
            const node = spriteIntersects[0].object;
            hoveredNode = node;

            const targetS = (node.userData.targetScale || VISUAL_CONFIG.baseNodeScale) / 100;
            node.scale.set(targetS, targetS, 1);

            const data = node.userData;
            isHoveringSomething = true;
            tooltip.style.display = 'block';

            const isFriendNode = (node.parent === friendTreeGroup);
            const ownerBadge = isFriendNode ? "<span style='color:#ffe6a0'>【朋友的花园】</span>" : "<span style='color:#aaaaaa'>【我的花园】</span>";

            if (data.type === 'leaf') {
                tooltip.innerHTML = `
                    <div style="color:#2e8b57; font-weight:bold; margin-bottom:8px; font-size:15px;">🍃 事实显影 ${ownerBadge}</div>
                    <p style="line-height:1.5; color:#fff; font-size:13.5px; margin:0 0 10px 0;">"${data.text}"</p>
                    <div style="font-size:12px; color:#aaa; line-height:1.6;">
                        <p style="margin:0;"><b>归属：</b>${data.dimension} - ${data.subDimension}</p>
                        <p style="margin:0;"><b>来源：</b><span style="color:${data.source==='一手信息'?'#ffaa66':'#b19ffb'}">${data.source}</span></p>
                        <p style="margin:0;"><b>时间：</b>${data.timeState || '正在发生'}</p>
                    </div>
                `;
            } else {
                tooltip.innerHTML = `
                    <div style="color:#ff7f50; font-weight:bold; margin-bottom:8px; font-size:15px;">🌸 情绪绽放 ${ownerBadge}</div>
                    <p style="line-height:1.5; color:#fff; font-size:13.5px; margin:0 0 10px 0;">"${data.text}"</p>
                    <div style="font-size:12px; color:#aaa; line-height:1.6;">
                        <p style="margin:0;"><b>归属：</b>${data.dimension} - ${data.subDimension}</p>
                        <p style="margin:0;"><b>来源：</b><span style="color:${data.source==='一手信息'?'#ffaa66':'#b19ffb'}">${data.source}</span></p>
                        <p style="margin:0;"><b>情绪：</b><span style="color:${data.emotion==='积极'?'#ff5555':'#5555ff'}">${data.emotion || '内心对白'}</span></p>
                    </div>
                `;
            }
        }
    }

    if (!isHoveringSomething && mainSkeletons.length > 0) {
        raycaster.params.Points.threshold = 4.0;
        const pointsIntersects = raycaster.intersectObjects(mainSkeletons);

        if (pointsIntersects.length > 0) {
            const hitObj = pointsIntersects[0].object;
            const intersectPoint = pointsIntersects[0].point;

            let localPoint = intersectPoint.clone();
            hitObj.parent.worldToLocal(localPoint);

            if (localPoint.y > 1.5) {
                isHoveringSomething = true;
                tooltip.style.display = 'block';

                const isFriendObj = (hitObj.parent === friendTreeGroup);
                const ownerBadge = isFriendObj ? "<span style='color:#ffe6a0'>【朋友的花园】</span>" : "<span style='color:#aaaaaa'>【我的花园】</span>";

                let closestDim = "关键考量";
                let branchSide = "";
                let minDist = 99999;

                if (window.dimensionNodes) {
                    window.dimensionNodes.forEach(node => {
                        let d = getDistanceToSegment(localPoint, node.startPos, node.pos);
                        if (d < minDist) {
                            minDist = d;
                            closestDim = node.subDimension;
                            branchSide = node.isLeft ? "深造" : "工作";
                        }
                    });
                }

                if (minDist > 15) {
                    const leftW = typeof scriptDatabase !== 'undefined' ? scriptDatabase.filter(d => d.dimension === '深造').reduce((sum, d) => sum + d.weight, 0) : 0;
                    const rightW = typeof scriptDatabase !== 'undefined' ? scriptDatabase.filter(d => d.dimension === '工作').reduce((sum, d) => sum + d.weight, 0) : 0;
                    const leader = leftW > rightW ? "【继续深造】" : (rightW > leftW ? "【直接工作】" : "完全均势");

                    tooltip.innerHTML = `
                        <div style="color:#d2b48c; font-weight:bold; margin-bottom:8px; font-size:15px;">🪵 心智中枢 (主干) ${ownerBadge}</div>
                        <div style="font-size:12px; line-height:1.6; color:#ddd;">
                            <p style="margin:0;"><b>深造话语量：</b>${leftW} 字</p>
                            <p style="margin:0;"><b>工作话语量：</b>${rightW} 字</p>
                            <p style="margin:6px 0 0 0; color:#ffaa66;"><b>⚖️ 天平偏向：</b>${leader}</p>
                        </div>
                    `;
                } else {
                    tooltip.innerHTML = `
                        <div style="color:#9370db; font-weight:bold; margin-bottom:8px; font-size:15px;">🌿 维度枝桠 ${ownerBadge}</div>
                        <div style="font-size:13px; line-height:1.6; color:#ddd;">
                            <p style="margin:0;">当前审视的树干主维度：</p>
                            <p style="font-size:16px; color:#fff; font-weight:bold; margin:6px 0; padding:6px; background:rgba(147,112,219,0.2); border-radius:4px; text-align:center;">
                                🎯 【${branchSide} - ${closestDim}】
                            </p>
                        </div>
                    `;
                }
            }
        }
    }

    if (!isHoveringSomething) {
        tooltip.style.display = 'none';
        document.body.style.cursor = 'default';
        window.isHoveringTree = false;
    } else {
        document.body.style.cursor = 'pointer';
        window.isHoveringTree = true;
    }
}

function animate() {
    requestAnimationFrame(animate);

    if (window.isHoveringTree) {
        controls.autoRotate = false;
    } else {
        controls.autoRotate = true;
    }

    controls.update();
    const elapsedTime = clock.getElapsedTime();

    let allActiveSprites = [];
    if (typeof treeGroup !== 'undefined' && treeGroup) {
        treeGroup.traverse(child => { if (child.isSprite) allActiveSprites.push(child); });
    }
    if (typeof friendTreeGroup !== 'undefined' && friendTreeGroup && friendTreeGroup.visible) {
        friendTreeGroup.traverse(child => { if (child.isSprite) allActiveSprites.push(child); });
    }

    allActiveSprites.forEach((node, idx) => {
        if (node !== hoveredNode) {
            node.position.y += Math.sin(elapsedTime * 2 + idx) * 0.05;

            let tScale = node.userData.targetScale || VISUAL_CONFIG.baseNodeScale;
            if (Math.abs(node.scale.x - tScale) > 0.1) {
                node.scale.lerp(new THREE.Vector3(tScale, tScale, 1), 0.15);
            }
        }
    });

    if (treeParticlesPoints && treeParticlesPoints.userData && treeParticlesPoints.userData.growing) {
        const geom = treeParticlesPoints.geometry;
        const posAttr = geom.getAttribute('position');
        const positions = posAttr.array;
        const tNow = elapsedTime;
        const t0 = trunkGrowthStart || 0;
        const globalProgress = Math.max(0, Math.min(1, (tNow - t0) / trunkGrowthDuration));

        for (let i = 0, pIndex = 0; i < positions.length; i += 3, pIndex++) {
            const delay = treeParticleDelays[pIndex] || 0;
            const localProgress = Math.max(0, Math.min(1, (globalProgress - delay) / (1 - delay)));

            if (localProgress === 0) {
                positions[i] = 0;
                positions[i + 1] = -9999;
                positions[i + 2] = 0;
            } else {
                const eased = localProgress * localProgress * (3 - 2 * localProgress);
                positions[i] = treeParticlesTargetPositions[i];
                positions[i + 1] = treeParticlesTargetPositions[i + 1] - 1.5 * (1 - eased);
                positions[i + 2] = treeParticlesTargetPositions[i + 2];
            }
        }
        posAttr.needsUpdate = true;
        if (globalProgress >= 1) {
            treeParticlesPoints.userData.growing = false;
            geom.computeBoundingSphere();
            geom.computeBoundingBox();
        }
    }

    pollenConnections.forEach(line => {
        line.material.opacity = 0.4 + Math.sin(elapsedTime * 8 + line.userData.phase) * 0.4;
    });

    renderer.render(scene, camera);
}

function connectFriendGarden() {
    const connectBtn = document.getElementById('connect-btn');
    if(connectBtn) connectBtn.classList.remove('visible');

    const vGuide = document.getElementById('vertical-guide');
    if(vGuide) vGuide.classList.remove('visible');

    friendTreeGroup.visible = true;
    window.isHoveringTree = true;
    controls.autoRotate = false;

    let transitionProgress = 0;
    const startCamZ = camera.position.z;
    const targetCamZ = 420;

    function animateTransition() {
        transitionProgress += 0.015;
        if (transitionProgress <= 1) {
            const ease = 1 - Math.pow(1 - transitionProgress, 3);

            camera.position.z = startCamZ + (targetCamZ - startCamZ) * ease;
            treeGroup.position.x = -90 * ease;
            friendTreeGroup.position.x = 300 - (210 * ease);

            requestAnimationFrame(animateTransition);
        } else {
            drawPollenConnections();

            const analysisSection = document.getElementById('analysis-section');
            if(analysisSection) analysisSection.classList.add('visible');

            const scrollHint = document.getElementById('scroll-hint');
            if(scrollHint) scrollHint.classList.add('visible');
        }
    }
    animateTransition();
}

function drawPollenConnections() {
    const myNodes = interactableNodes;
    const friendNodes = [];
    friendTreeGroup.traverse(child => {
        if (child.isSprite) friendNodes.push(child);
    });

    const connectionCount = Math.min(6, myNodes.length);

    for (let i = 0; i < connectionCount; i++) {
        if (!myNodes[i] || !friendNodes[i]) break;

        const posA = new THREE.Vector3();
        myNodes[i].getWorldPosition(posA);
        const posB = new THREE.Vector3();
        friendNodes[i].getWorldPosition(posB);

        const midX = (posA.x + posB.x) / 2;
        const midY = Math.max(posA.y, posB.y) + 60 + Math.random() * 30;
        const midZ = (posA.z + posB.z) / 2;

        const curve = new THREE.QuadraticBezierCurve3(posA, new THREE.Vector3(midX, midY, midZ), posB);

        const points = curve.getPoints(60);
        const geometry = new THREE.BufferGeometry().setFromPoints(points);

        const material = new THREE.PointsMaterial({
            color: 0x8a8a92,
            size: 2.2,
            transparent: true,
            opacity: 0.7,
            map: globalParticleTexture,
            depthWrite: false,
            blending: THREE.NormalBlending
        });

        const pollenLine = new THREE.Points(geometry, material);
        pollenLine.userData = { phase: Math.random() * Math.PI * 2 };
        scene.add(pollenLine);
        pollenConnections.push(pollenLine);
    }
}

window.onload = () => {
    initBareTree();
    animate();
};