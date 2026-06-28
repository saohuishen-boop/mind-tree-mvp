// 加载动画
window.addEventListener('DOMContentLoaded', () => {
    const inkTree = document.getElementById('ink-tree-bg');
    if (inkTree && !inkTree.classList.contains('grow')) {
        setTimeout(() => inkTree.classList.add('grow'), 500);
    }
});

// 点击“开始种树”
function triggerIntroTransition() {
    const btn = document.querySelector('.start-btn');
    const introScreen = document.getElementById('intro-screen');
    const sowingPage = document.getElementById('sowing-page');

    btn.style.opacity = '0'; btn.style.pointerEvents = 'none';
    introScreen.style.opacity = '0';

    setTimeout(() => {
        introScreen.classList.add('hidden');
        sowingPage.classList.remove('hidden');
    }, 1500);
}

// 点击“开始分享”
function startSharing() {
    document.getElementById('sowing-state-1').classList.add('hidden');
    document.getElementById('sowing-state-2').classList.remove('hidden');
    document.getElementById('sowing-visual').classList.remove('hidden');
}

// 提交想法
function submitSowing() {
    const input = document.getElementById('sowing-input').value.trim();
    if (!input) { alert('请先写下你的想法再提交'); return; }
    window.userSeed = input;
    document.getElementById('sowing-page').classList.add('hidden');
    document.getElementById('stage-options').classList.remove('hidden');
}

function handleSupplement(action) {
    const btnGroup = document.getElementById('option-btn-group');
    const inputWrapper = document.getElementById('supplement-input-wrapper');

    if (action === 'yes') {
        btnGroup.classList.add('hidden');
        inputWrapper.classList.remove('hidden');
    } else if (action === 'no') {
        document.getElementById('stage-options').classList.add('hidden');
        triggerGermination();
    } else if (action === 'submit') {
        const sup = document.getElementById('sowing-supplement').value.trim();
        if (sup) window.userSeed += "\n" + sup;
        document.getElementById('stage-options').classList.add('hidden');
        triggerGermination();
    }
}
function closeOptions() { document.getElementById('stage-options').classList.add('hidden'); triggerGermination(); }

// 全屏过渡
let hasGerminated = false;

function triggerGermination() {
    if (hasGerminated) return;
    hasGerminated = true;

    const germPage = document.getElementById('stage-germination');
    const rootingPage = document.getElementById('rooting-page');

    germPage.classList.remove('hidden');

    setTimeout(() => {
        germPage.style.opacity = '0'; // 渐隐
        rootingPage.classList.remove('hidden');
        setTimeout(() => rootingPage.classList.add('visible'), 50);

        setTimeout(() => {
            germPage.classList.add('hidden');
            germPage.style.opacity = '1';
            generateBubbles();
        }, 2000);
    }, 5500);
}


function generateBubbles() {
    const container = document.getElementById('bubble-container');
    if (!container) return;
    container.innerHTML = '';

    let reasonTexts = [];
    if (window.scriptDatabase) {
        const matched = window.scriptDatabase.filter(item =>
            window.userSeed.includes(item.text.substring(0, 4)) ||
            item.text.includes(window.userSeed.substring(0, 4))
        );
        reasonTexts = matched.map(item => item.text);
    }
    if (reasonTexts.length === 0) {
        reasonTexts = ["我想验证自己到底适不适合做学术", "沉没成本太高，不去留学感觉亏了", "想感受真实的独立生活", "渴望尽快实现经济独立"];
    }

    // 取 4 个可能性
    const showTexts = reasonTexts.sort(() => Math.random() - 0.5).slice(0, 4);

    const offsets = [
        { left: '-320px', top: '-40px', transform: 'translate(-50%, -50%)' }, // 左侧上方
        { left: '-320px', top: '60px', transform: 'translate(-50%, -50%)' },  // 左侧下方
        { left: '320px', top: '-40px', transform: 'translate(-50%, -50%)' },  // 右侧上方
        { left: '320px', top: '60px', transform: 'translate(-50%, -50%)' }    // 右侧下方
    ];

    showTexts.forEach((text, i) => {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.textContent = text;
        bubble.draggable = true;

        const pos = offsets[i % 4];
        bubble.style.left = pos.left;
        bubble.style.top = pos.top;
        bubble.style.transform = pos.transform;

        bubble.addEventListener('dragstart', handleDragStart);
        bubble.addEventListener('dragend', handleDragEnd);
        container.appendChild(bubble);
    });
}

let draggedBubble = null;
function handleDragStart(e) { draggedBubble = this; setTimeout(() => this.classList.add('dragging'), 0); }
function handleDragEnd() { this.classList.remove('dragging'); draggedBubble = null; const trash = document.getElementById('trash-can'); if(trash) trash.classList.remove('hovered'); }
function handleDrop(e) {
    e.preventDefault();
    const trash = document.getElementById('trash-can');
    if(trash) trash.classList.remove('hovered');
    if(draggedBubble) { draggedBubble.style.opacity = '0'; setTimeout(() => draggedBubble.remove(), 300); }
}

// 进入 3D 树
function goTo3DTree() {
    document.getElementById('rooting-page').classList.remove('visible');
    setTimeout(() => document.getElementById('rooting-page').classList.add('hidden'), 1000);

    document.getElementById('canvas-container').classList.remove('hidden');
    document.getElementById('control-panel').classList.remove('hidden');
    document.getElementById('vertical-guide').classList.remove('hidden');
    document.getElementById('analysis-section').classList.remove('hidden');
    document.getElementById('connect-btn').classList.remove('hidden');

    const text = window.userSeed || '默认种子';
    if (window.start3DTree) window.start3DTree(text);
}