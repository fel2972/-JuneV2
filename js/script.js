// Generate Floating Hearts
const heartsBg = document.getElementById('heartsBg');
const heartIcons = ['❤️', '💖', '💕', '🌸', '✨'];

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-float');
    heart.innerText = heartIcons[Math.floor(Math.random() * heartIcons.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
    heartsBg.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 300);

// Cards Data
const cardsData = [
    {
        html: `
            <div class="emoji-large">😢</div>
            <h2>ขอโทษที่ล้ำเส้น</h2>
            <p class="hint">แตะเพื่อดูหน้าต่อไป</p>
        `
    },
    {
        html: `
            <div class="emoji-large">🥺</div>
            <h2>ผมทำอะไรที่พี่ไม่ชอบ<br>บอกผมได้มั้ย</h2>
            <p class="hint">แตะเพื่อดูหน้าต่อไป</p>
        `
    },
    {
        html: `
            <div class="emoji-large">😭</div>
            <h2>พี่อย่าทิ้งผมไปไหนได้มั้ย</h2>
            <p class="hint">แตะเพื่อดูหน้าต่อไป</p>
        `
    },
    {
        html: `
            <div class="emoji-large">❤️</div>
            <h2 class="final-message">ผมรักพี่นะ</h2>
            <p class="hint">แตะเพื่อดูหน้าต่อไป</p>
        `
    },
    {
        html: `
            <div class="photo-container" style="cursor: default; border: none; background: transparent;">
                <img src="images/photo.png?v=999" alt="Your photo" style="display: block; border-radius: 20px;">
            </div>
            <h2 style="margin-top:20px; font-size: 22px;">คนเก่งของผม ❤️</h2>
        `,
        isLast: true
    }
];

const cardStack = document.getElementById('cardStack');
let cards = [];

// Initialize Cards
function initCards() {
    for (let i = cardsData.length - 1; i >= 0; i--) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = cardsData[i].html;

        if (!cardsData[i].isLast) {
            card.addEventListener('click', swipeCard);
        }

        cardStack.appendChild(card);
        cards.push(card);
    }
    cards.reverse();
    updateCards();
}

let currentIndex = 0;

function updateCards() {
    cards.forEach((card, index) => {
        if (index < currentIndex) {
            card.classList.add('swiped');
        } else {
            const offset = index - currentIndex;
            const translateY = offset * 15;
            const scale = 1 - (offset * 0.05);
            const zIndex = cards.length - index;
            const opacity = offset > 3 ? 0 : 1 - (offset * 0.2);

            card.style.transform = `translateY(${translateY}px) scale(${scale})`;
            card.style.zIndex = zIndex;
            card.style.opacity = opacity;
        }
    });
}

function swipeCard(e) {
    if (cards[currentIndex] === e.currentTarget) {
        currentIndex++;
        updateCards();
    }
}

initCards();


