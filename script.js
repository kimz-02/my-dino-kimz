// DOM Element Selections
const bodyBg = document.getElementById('body-bg');
const s1 = document.getElementById('screen-1');
const s2 = document.getElementById('screen-2');
const s3 = document.getElementById('screen-3');
const s4 = document.getElementById('screen-4');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const likeBtn = document.getElementById('like-btn');
const dislikeBtn = document.getElementById('dislike-btn');
const thankyouBtn = document.getElementById('thankyou-btn');

let initialDislikeClick = true;
let canvasAnimationId = null;

// Step 1: Transition to Pastel Green Screen
startBtn.addEventListener('click', () => {
    s1.classList.add('hidden');
    bodyBg.className = 'green-bg';
    s2.classList.remove('hidden');
    startHeartAnimation(); 
});

// Step 2: Transition to Birthday Question
nextBtn.addEventListener('click', () => {
    if (canvasAnimationId) cancelAnimationFrame(canvasAnimationId);
    s2.classList.add('hidden');
    s3.classList.remove('hidden');
});

// Step 3a: User clicks "i like it"
likeBtn.addEventListener('click', () => {
    showFinalMessage(true);
});

// Step 3b: Handles logic for "no i don't" button paths
dislikeBtn.addEventListener('click', () => {
    if (initialDislikeClick) {
        dislikeBtn.innerText = "pls like it button";
        dislikeBtn.classList.remove('dislike-style'); 
        initialDislikeClick = false;
    } else {
        showFinalMessage(false);
    }
});

// Step 4: Displays the ending block paragraph text
function showFinalMessage(liked) {
    s3.classList.add('hidden');
    s4.classList.remove('hidden');
    
    let finalText = "you are the most wonderful person in the world , thankyou for being friends w the world's prettiest , smartest person ever . HAHAHAHAHA , thankyou for wasting your time btw happy birthday againnnnn";
    
    if (!liked) {
        finalText += " ☆";
    }
    
    document.getElementById('final-text').innerText = finalText;
}

// Step 5: Handles the "thankyou 🚪" click to transition to the true final exit screen
thankyouBtn.addEventListener('click', () => {
    s4.classList.add('hidden');
    bodyBg.className = 'pink-bg';
    
    // Dynamically builds the final exit button on your soft pink canvas
    document.body.innerHTML = `
        <div style="text-align: center; animation: fadeIn 0.5s ease-out;">
            <button class="btn" id="force-exit-btn" style="padding: 20px 40px; font-size: 1.5rem; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">
                Exit 🚪
            </button>
        </div>
    `;

    // Attaches the browser ejection protocol to your new button
    const forceExitBtn = document.getElementById('force-exit-btn');
    forceExitBtn.addEventListener('click', () => {
        // Attempt 1: Try to shut the browser tab directly
        window.close();
        
        // Attempt 2: Eject them out of your website and load Chrome's default home screen
        window.location.replace("https://google.com");
    });
});

// ==========================================
// SOLID GLOWING NEON LINE HEART
// ==========================================
function startHeartAnimation() {
    const canvas = document.getElementById('heartCanvas');
    const ctx = canvas.getContext('2d');
    let time = 0;

    // Smooth mathematical heart path formula
    function getHeartPoint(t) {
        return {
            x: 16 * Math.pow(Math.sin(t), 3),
            y: -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t))
        };
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2 + 5;
        
        // Pumping scale adjustments
        const pulseScale = 4.5 + Math.sin(time * 4.5) * 0.4;

        ctx.save();
        
        // --- Setup Neon Glow Parameters ---
        ctx.strokeStyle = "#FFF0F5"; // Bright white-pink inner core line
        ctx.lineWidth = 4;           // Makes the line thick enough to look good
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        
        ctx.shadowColor = "#FF1493"; // Hot pink glow aura
        ctx.shadowBlur = 12;         // Glow size blur spread

        // --- Begin Drawing the Line Shape Path ---
        ctx.beginPath();
        
        // Map initial point starting position
        const startPoint = getHeartPoint(0);
        ctx.moveTo(centerX + startPoint.x * pulseScale, centerY + startPoint.y * pulseScale);

        // Draw smooth connecting line loops around coordinates
        for (let t = 0.01; t <= Math.PI * 2; t += 0.02) {
            const point = getHeartPoint(t);
            ctx.lineTo(centerX + point.x * pulseScale, centerY + point.y * pulseScale);
        }
        
        ctx.closePath();
        ctx.stroke(); // Draw line vector out to screen
        ctx.restore();

        time += 0.035; 
        canvasAnimationId = requestAnimationFrame(draw);
    }

    draw();
          }
