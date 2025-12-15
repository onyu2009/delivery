/* === 탭 전환 기능 === */
function switchTab(tabId) {
    // 1. 모든 탭 숨기기
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    // 2. 선택된 탭 보이기
    document.getElementById(`tab-${tabId}`).classList.add('active');

    // 3. 하단 네비게이션 스타일 업데이트
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active'); // 클릭된 버튼 활성화

    // 4. 헤더 제목 변경
    const titles = {
        'payment': '함께 주문',
        'community': '커뮤니티',
        'game': '이벤트 존'
    };
    document.getElementById('page-title').innerText = titles[tabId];
}

/* === 기능 1: 결제 로직 === */
function processPayment() {
    const selectedOption = document.querySelector('input[name="payType"]:checked').value;
    
    if (selectedOption === 'split') {
        alert("💰 [자동 분할 결제]\n\n카카오톡으로 친구들에게\n각 6,000원 송금 요청을 보냈습니다!");
    } else if (selectedOption === 'mymenu') {
        alert("🍱 [내 메뉴만 결제]\n\n내 몫인 4,000원 결제가 완료되었습니다.\n친구들에게 결제 알림이 전송됩니다.");
    } else {
        alert("💳 [혼자 결제]\n\n총 18,000원 결제가 완료되었습니다!");
    }
}

/* === 기능 2: 커뮤니티 === */
// 초기 예시 데이터
const posts = [
    {
        title: "지금 당장 엽떡 드실 분? 편의점 픽업",
        content: "영종고 앞 GS25에서 픽업해요. 배달비 아껴요!",
        likes: 5,
        comments: 2,
        lastComment: "저요! 몇 시까지 모이나요?"
    },
    {
        title: "6시 치킨 팟 구함 (2/4)",
        content: "교촌 허니콤보 시킬 예정입니다. 도보 10분 거리만요.",
        likes: 12,
        comments: 4,
        lastComment: "저 참여할게요! 입금 어디로 하나요?"
    }
];

function renderPosts() {
    const list = document.getElementById('post-list');
    list.innerHTML = ""; // 초기화

    posts.forEach(post => {
        const html = `
            <div class="post-card">
                <div class="post-header">
                    <span class="badge">모집중</span>
                    <span class="post-meta"><i class="fas fa-heart"></i> ${post.likes}</span>
                </div>
                <div class="post-title">${post.title}</div>
                <div class="post-meta">${post.content}</div>
                <div class="comment-preview">
                    <i class="fas fa-comment-dots"></i> ${post.lastComment}
                </div>
            </div>
        `;
        list.innerHTML += html;
    });
}

function toggleWriteForm() {
    const box = document.getElementById('write-box');
    box.classList.toggle('hidden');
}

function addPost() {
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;

    if(!title || !content) {
        alert("내용을 입력해주세요!");
        return;
    }

    // 새 글 추가
    posts.unshift({
        title: title,
        content: content,
        likes: 0,
        comments: 0,
        lastComment: "아직 댓글이 없습니다."
    });

    renderPosts(); // 리스트 갱신
    toggleWriteForm(); // 폼 닫기
    document.getElementById('post-title').value = "";
    document.getElementById('post-content').value = "";
}

// 초기 로딩 시 게시글 렌더링
renderPosts();


/* === 기능 3: 게임 & 이벤트 === */

// 서브 탭 전환
function switchGameTab(subTabId) {
    document.querySelectorAll('.sub-tab').forEach(el => el.classList.remove('active'));
    document.getElementById(`sub-${subTabId}`).classList.add('active');

    document.querySelectorAll('.game-nav button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// 1. 사과 게임
let score = 0;
let timeLeft = 10;
let gameInterval;

function startGame() {
    const container = document.getElementById('apple-container');
    const startBtn = document.getElementById('start-btn');
    startBtn.style.display = 'none';
    score = 0;
    timeLeft = 10;
    document.getElementById('score').innerText = score;
    document.getElementById('timer').innerText = timeLeft;

    // 타이머 시작
    gameInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').innerText = timeLeft;
        spawnApple(); // 매 초마다 사과 추가 생성
        
        if (timeLeft <= 0) {
            clearInterval(gameInterval);
            container.innerHTML = `<button id="start-btn" onclick="startGame()">다시 하기</button>`;
            alert(`게임 종료! 🍎 ${score}개를 획득했습니다.\n쿠폰함에 500원 할인 쿠폰이 지급되었습니다.`);
        }
    }, 1000);

    // 초기 사과 생성
    for(let i=0; i<5; i++) spawnApple();
}

function spawnApple() {
    const container = document.getElementById('apple-container');
    const apple = document.createElement('div');
    apple.classList.add('apple');
    
    // 랜덤 위치
    const x = Math.random() * (container.offsetWidth - 30);
    const y = Math.random() * (container.offsetHeight - 30);
    
    apple.style.left = `${x}px`;
    apple.style.top = `${y}px`;

    apple.onclick = function() {
        score++;
        document.getElementById('score').innerText = score;
        this.remove();
        spawnApple(); // 사과를 먹으면 새 사과 등장
    };

    container.appendChild(apple);
}

// 2. 캘린더 생성
function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const today = new Date().getDate();
    
    for (let i = 1; i <= 30; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'day';
        dayDiv.innerText = i;
        
        // 예시로 1일부터 어제까지는 출석한 것으로 표시
        if (i < today) dayDiv.classList.add('checked');
        if (i === today) dayDiv.style.border = "2px solid var(--primary)";
        
        grid.appendChild(dayDiv);
    }
}
renderCalendar();

function checkIn() {
    alert("✅ 출석 완료!\n랜덤 쿠폰 박스를 받았습니다.");
    // 오늘 날짜 칠하기 (시각적 효과)
    const days = document.querySelectorAll('.day');
    const today = new Date().getDate();
    if(days[today-1]) days[today-1].classList.add('checked');
}

// 3. 룰렛
let isSpinning = false;
function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;

    const wheel = document.getElementById('wheel');
    const deg = Math.floor(1000 + Math.random() * 3000); // 랜덤 회전 각도
    
    wheel.style.transform = `rotate(${deg}deg)`;

    setTimeout(() => {
        isSpinning = false;
        alert("🎉 축하합니다! 쿠폰이 당첨되었습니다.");
        // 다음 회전을 위해 트랜지션 초기화 로직이 필요하지만 간단한 프로토타입이라 생략
    }, 3000);
}
