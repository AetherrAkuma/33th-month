/* ==========================================================================
   INITIALIZATION & GLOBALS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Stage navigation
    const loadingOverlay = document.getElementById('loadingOverlay');
    const loadingProgress = document.getElementById('loadingProgress');
    const envelopeStage = document.getElementById('envelopeStage');
    const dashboardStage = document.getElementById('dashboardStage');
    const waxSeal = document.getElementById('waxSeal');
    const envelope = document.getElementById('envelope');

    // Float decoration
    generateFloaters();

    // Loader simulation
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loadingOverlay.classList.add('hidden');
            }, 300);
        }
        loadingProgress.style.width = `${progress}%`;
    }, 80);



    // Envelope opening sequence
    waxSeal.addEventListener('click', (e) => {
        e.stopPropagation();
        envelope.classList.add('open');
        showToast("Opening your purrfect letter... 💌");

        setTimeout(() => {
            envelopeStage.classList.remove('active');
            dashboardStage.classList.add('active');
            // Trigger typewriter when entering dashboard
            startTypewriter();
        }, 1500);
    });

    /* ==========================================================================
       TAB SYSTEM
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(`tab-${targetTab}`).classList.add('active');

            showToast(`Going to ${btn.textContent.trim()} Room! 🐾`);

            // If entering games, make sure canvas game is loaded/reset
            if (targetTab === 'games') {
                resetCatchGame();
            }
        });
    });

    /* ==========================================================================
       TAB 1: LETTER (TYPEWRITER SYSTEM)
       ========================================================================== */
    const letterPages = [
        "Happy 33rd Monthsary Babbyy 🐾\n\nI wanted to make something special for our 33rd monthsary. I know marami na tayong times na di magkasama at ang hirap ng buhay today but we won't going to forget our monthsary, my life has been hard and hard to face but you're the only one that makes it fun to face and the only one that  makes me happy. You're the purr-fect partner I could ever wish for! MA AHHH~~ \n\nEvery day we spend together is a memory I treasure. Thank you for making my life better even if its hard and world doesn't favor us.",
        "To be honest, you are having major changes in your life now even if it's small, you're gaining momentum na to get better and take care of yourself. I'm proud of youuu. \n\nI love how you understand my silly side, how we can talk about absolutely everything, and how cozy it feels just being close to you kahit puro tulog nalang us tuwing andyan me huhu. I'm so excited for all the adventures yet to come.",
        "Thank you for your infinite sweet patience, your warm hugs, and for being the light of my life. \n\nI will support you, and love you more and more with each passing day. Here's to us, our beautiful journey, and many more purr-fect months together hihiii \n\nHappy 33rd Monthsary, my baby! Forever and always. 🐾✨"
    ];
    let currentPage = 0;
    let typingIndex = 0;
    let typewriterTimeout;
    const letterContent = document.getElementById('letterContent');
    const nextLetterPageBtn = document.getElementById('nextLetterPageBtn');
    const rewindLetterBtn = document.getElementById('rewindLetterBtn');

    function startTypewriter() {
        clearTimeout(typewriterTimeout);
        letterContent.textContent = '';
        typingIndex = 0;
        typeNextChar();
    }

    function typeNextChar() {
        const text = letterPages[currentPage];
        if (typingIndex < text.length) {
            letterContent.textContent += text.charAt(typingIndex);
            typingIndex++;
            typewriterTimeout = setTimeout(typeNextChar, 35);
        }
    }

    nextLetterPageBtn.addEventListener('click', () => {
        currentPage = (currentPage + 1) % letterPages.length;
        if (currentPage === letterPages.length - 1) {
            nextLetterPageBtn.innerHTML = 'Read First Page <i class="fas fa-undo"></i>';
        } else {
            nextLetterPageBtn.innerHTML = 'Next Page <i class="fas fa-chevron-right"></i>';
        }
        startTypewriter();
    });

    rewindLetterBtn.addEventListener('click', () => {
        startTypewriter();
    });

    /* ==========================================================================
       TAB 2: MOMENTS GALLERY (DYNAMIC PROBING)
       ========================================================================== */
    const prevSlide = document.getElementById('prevSlide');
    const nextSlide = document.getElementById('nextSlide');
    const carouselSlides = document.getElementById('carouselSlides');
    const carouselDots = document.getElementById('carouselDots');
    let currentSlide = 0;

    // Custom Captions for your local images!
    // To add more photos, put your files in the 'assets/' folder as 'cat_gallery_1.png', 'cat_gallery_2.png', etc.
    // And add a caption below (or let the app automatically generate a cute default caption!).
    const galleryCaptions = {
        "cat_gallery_1": "Playing around together, just like kittens with yarn! 🧶",
        "cat_gallery_2": "Cozy naps and dreaming under the stars. 🌙✨",
        "cat_gallery_3": "Double the purrs, double the hugs! Warm cuddles forever. 💖"
    };

    function showSlide(index) {
        const dynamicSlides = carouselSlides.querySelectorAll('.slide');
        const dynamicDots = carouselDots.querySelectorAll('.dot');
        
        if (dynamicSlides.length === 0) return;

        dynamicSlides.forEach(slide => slide.classList.remove('active'));
        dynamicDots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (index + dynamicSlides.length) % dynamicSlides.length;
        
        dynamicSlides[currentSlide].classList.add('active');
        if (dynamicDots[currentSlide]) {
            dynamicDots[currentSlide].classList.add('active');
        }
    }

    prevSlide.addEventListener('click', () => showSlide(currentSlide - 1));
    nextSlide.addEventListener('click', () => showSlide(currentSlide + 1));

    // Dynamic Image Prober
    async function loadLocalImages() {
        let images = [];
        const maxProbes = 40; // Probe up to 40 images
        let consecutiveFailures = 0;

        // Helper to check if image path exists
        function checkImageExists(url) {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => resolve(true);
                img.onerror = () => resolve(false);
                img.src = url;
            });
        }

        // Try reading directory listing first (works on most local dev servers)
        try {
            const response = await fetch('assets/');
            if (response.ok) {
                const text = await response.text();
                // Parse file links from the directory HTML
                const parser = new DOMParser();
                const doc = parser.parseFromString(text, 'text/html');
                const links = doc.querySelectorAll('a');
                let parsedImages = [];

                links.forEach(link => {
                    const href = link.getAttribute('href');
                    if (href) {
                        // Get only filename
                        const filename = href.split('/').pop();
                        const ext = filename.split('.').pop().toLowerCase();
                        if (['png', 'jpg', 'jpeg', 'gif'].includes(ext)) {
                            if (filename !== 'cat_mascot.png' && filename !== 'yukipogi.png') {
                                parsedImages.push({
                                    url: 'assets/' + filename,
                                    name: filename.split('.')[0]
                                });
                            }
                        }
                    }
                });

                if (parsedImages.length > 0) {
                    // Sort them logically (e.g. cat_gallery_1 before cat_gallery_2)
                    parsedImages.sort((a, b) => {
                        return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
                    });

                    images = parsedImages.map(img => ({
                        url: img.url,
                        caption: galleryCaptions[img.name] || `Another beautiful moment together! 🐾`
                    }));
                }
            }
        } catch (e) {
            console.log("Directory listing fetch not supported by server/protocol, using sequential probing.", e);
        }

        // If directory listing didn't return anything (or failed due to CORS on file://), fallback to probing
        if (images.length === 0) {
            const extensions = ['png', 'PNG', 'jpg', 'JPG', 'jpeg', 'JPEG', 'gif', 'GIF'];
            
            for (let i = 1; i <= maxProbes; i++) {
                let found = false;
                let foundUrl = '';
                let keyName = `cat_gallery_${i}`;

                for (const ext of extensions) {
                    const url = `assets/cat_gallery_${i}.${ext}`;
                    const exists = await checkImageExists(url);
                    if (exists) {
                        found = true;
                        foundUrl = url;
                        break;
                    }
                }

                if (found) {
                    consecutiveFailures = 0;
                    let caption = galleryCaptions[keyName] || `Another beautiful moment together! 🐾`;
                    images.push({ url: foundUrl, caption });
                } else {
                    consecutiveFailures++;
                    // Only break if we fail 5 times in a row
                    if (consecutiveFailures >= 5) {
                        break;
                    }
                }
            }
        }

        // Final fallback if absolutely nothing exists
        if (images.length === 0) {
            images = [
                { url: 'assets/cat_gallery_1.png', caption: galleryCaptions['cat_gallery_1'] },
                { url: 'assets/cat_gallery_2.png', caption: galleryCaptions['cat_gallery_2'] },
                { url: 'assets/cat_gallery_3.png', caption: galleryCaptions['cat_gallery_3'] }
            ];
        }

        // Render dynamically
        carouselSlides.innerHTML = '';
        carouselDots.innerHTML = '';

        images.forEach((img, i) => {
            const slide = document.createElement('div');
            slide.className = `slide ${i === 0 ? 'active' : ''}`;
            slide.innerHTML = `
                <img src="${img.url}" alt="Memory ${i + 1}" class="slide-bg-blur">
                <img src="${img.url}" alt="Memory ${i + 1}" class="slide-img">
                <div class="slide-caption">${img.caption}</div>
            `;
            carouselSlides.appendChild(slide);

            const dot = document.createElement('span');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => showSlide(i));
            carouselDots.appendChild(dot);
        });

        currentSlide = 0;
    }

    // Call dynamic image loading on start
    loadLocalImages();

    /* ==========================================================================
       TAB 3: PLAYROOM (GAMES SELECTOR)
       ========================================================================== */
    const btnPlayCatch = document.getElementById('btnPlayCatch');
    const btnPlayMatch = document.getElementById('btnPlayMatch');
    const gameCatchContainer = document.getElementById('gameCatchContainer');
    const gameMatchContainer = document.getElementById('gameMatchContainer');

    btnPlayCatch.addEventListener('click', () => {
        btnPlayCatch.classList.add('active');
        btnPlayMatch.classList.remove('active');
        gameCatchContainer.classList.remove('hidden');
        gameMatchContainer.classList.add('hidden');
        resetCatchGame();
    });

    btnPlayMatch.addEventListener('click', () => {
        btnPlayMatch.classList.add('active');
        btnPlayCatch.classList.remove('active');
        gameMatchContainer.classList.remove('hidden');
        gameCatchContainer.classList.add('hidden');
        initMatchGame();
    });

    /* ==========================================================================
       GAME 1: CATCH THE TREATS (CANVAS)
       ========================================================================== */
    const canvas = document.getElementById('catchCanvas');
    const ctx = canvas.getContext('2d');
    const startCatchBtn = document.getElementById('startCatchBtn');
    const restartCatchBtn = document.getElementById('restartCatchBtn');
    const catchScoreEl = document.getElementById('catchScore');
    const catchHighScoreEl = document.getElementById('catchHighScore');
    const catchLivesEl = document.getElementById('catchLives');
    const catchStartOverlay = document.getElementById('catchStartOverlay');
    const catchGameOverOverlay = document.getElementById('catchGameOverOverlay');
    const catchFinalScore = document.getElementById('catchFinalScore');

    let catchHighScore = parseInt(localStorage.getItem('catch_high_score')) || 0;
    catchHighScoreEl.textContent = catchHighScore;

    let catchGameRunning = false;
    let score = 0;
    let lives = 3;
    let items = [];
    let bowl = { x: canvas.width / 2 - 40, y: canvas.height - 35, width: 80, height: 25, speed: 8 };
    let keys = {};
    let itemSpawnTimer = 0;
    let animationId;

    // Track mouse / touch control
    canvas.addEventListener('mousemove', (e) => {
        if (!catchGameRunning) return;
        const rect = canvas.getBoundingClientRect();
        const root = document.documentElement;
        const mouseX = e.clientX - rect.left - root.scrollLeft;
        bowl.x = mouseX - bowl.width / 2;
        keepBowlInBounds();
    });

    canvas.addEventListener('touchmove', (e) => {
        if (!catchGameRunning) return;
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        const touchX = touch.clientX - rect.left;
        bowl.x = touchX - bowl.width / 2;
        keepBowlInBounds();
    }, { passive: false });

    // Keyboard handlers
    window.addEventListener('keydown', (e) => { keys[e.code] = true; });
    window.addEventListener('keyup', (e) => { keys[e.code] = false; });

    function keepBowlInBounds() {
        if (bowl.x < 0) bowl.x = 0;
        if (bowl.x + bowl.width > canvas.width) bowl.x = canvas.width - bowl.width;
    }

    startCatchBtn.addEventListener('click', startCatchGame);
    restartCatchBtn.addEventListener('click', startCatchGame);

    function startCatchGame() {
        catchStartOverlay.classList.add('hidden');
        catchGameOverOverlay.classList.add('hidden');
        score = 0;
        lives = 3;
        items = [];
        catchScoreEl.textContent = score;
        updateLivesUI();
        catchGameRunning = true;
        bowl.x = canvas.width / 2 - bowl.width / 2;
        
        cancelAnimationFrame(animationId);
        gameLoop();
        showToast("Catch the falling fish! 🐟");
    }

    function resetCatchGame() {
        catchGameRunning = false;
        cancelAnimationFrame(animationId);
        catchStartOverlay.classList.remove('hidden');
        catchGameOverOverlay.classList.add('hidden');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function updateLivesUI() {
        let hearts = '';
        for (let i = 0; i < lives; i++) hearts += '❤️';
        for (let i = lives; i < 3; i++) hearts += '🖤';
        catchLivesEl.textContent = hearts;
    }

    function gameLoop() {
        if (!catchGameRunning) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw background theme
        ctx.fillStyle = '#fff0f3';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Move Bowl using keyboard
        if (keys['ArrowLeft']) { bowl.x -= bowl.speed; }
        if (keys['ArrowRight']) { bowl.x += bowl.speed; }
        keepBowlInBounds();

        // Draw Bowl
        drawBowl();

        // Spawn items
        itemSpawnTimer++;
        const spawnRate = Math.max(20, 60 - Math.floor(score / 5)); // Spawns faster as score increases
        if (itemSpawnTimer > spawnRate) {
            spawnItem();
            itemSpawnTimer = 0;
        }

        // Draw and update items
        for (let i = items.length - 1; i >= 0; i--) {
            let item = items[i];
            item.y += item.speed;

            // Collision check
            if (item.y + item.radius >= bowl.y && item.y - item.radius <= bowl.y + bowl.height &&
                item.x + item.radius >= bowl.x && item.x - item.radius <= bowl.x + bowl.width) {
                // Caught!
                handleCaught(item);
                items.splice(i, 1);
                continue;
            }

            // Missed check
            if (item.y - item.radius > canvas.height) {
                if (item.type === 'fish' || item.type === 'heart') {
                    lives--;
                    updateLivesUI();
                    if (lives <= 0) {
                        gameOver();
                    }
                }
                items.splice(i, 1);
                continue;
            }

            // Draw falling item
            drawItem(item);
        }

        animationId = requestAnimationFrame(gameLoop);
    }

    function drawBowl() {
        // Draw cute cat food bowl
        ctx.save();
        ctx.fillStyle = '#ffb3c1';
        ctx.strokeStyle = '#ff758f';
        ctx.lineWidth = 3;

        // Bowl Base (ellipse/rounded rect)
        ctx.beginPath();
        ctx.ellipse(bowl.x + bowl.width / 2, bowl.y + bowl.height / 2, bowl.width / 2, bowl.height / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inside bowl
        ctx.fillStyle = '#ffccd5';
        ctx.beginPath();
        ctx.ellipse(bowl.x + bowl.width / 2, bowl.y + bowl.height / 2 - 3, bowl.width * 0.4, bowl.height * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cute face on bowl
        ctx.fillStyle = '#c9184a';
        // Eyes
        ctx.beginPath();
        ctx.arc(bowl.x + bowl.width / 2 - 12, bowl.y + bowl.height / 2 + 2, 2.5, 0, Math.PI * 2);
        ctx.arc(bowl.x + bowl.width / 2 + 12, bowl.y + bowl.height / 2 + 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
        // Nose (W shape mouth)
        ctx.strokeStyle = '#c9184a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(bowl.x + bowl.width / 2 - 3, bowl.y + bowl.height / 2 + 3, 3, 0, Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bowl.x + bowl.width / 2 + 3, bowl.y + bowl.height / 2 + 3, 3, 0, Math.PI);
        ctx.stroke();

        ctx.restore();
    }

    function spawnItem() {
        const x = Math.random() * (canvas.width - 40) + 20;
        const types = ['fish', 'fish', 'heart', 'water', 'yarn'];
        const type = types[Math.floor(Math.random() * types.length)];
        let speed = Math.random() * 2 + 2.5 + Math.min(score * 0.1, 4); // Scale speed with score

        items.push({ x, y: 0, radius: 15, type, speed });
    }

    function drawItem(item) {
        ctx.save();
        ctx.font = '22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        let symbol = '🐟';
        if (item.type === 'heart') symbol = '💖';
        if (item.type === 'water') symbol = '💧';
        if (item.type === 'yarn') symbol = '🧶';

        ctx.fillText(symbol, item.x, item.y);
        ctx.restore();
    }

    function handleCaught(item) {
        if (item.type === 'fish') {
            score += 10;
            showScoreBounce();
        } else if (item.type === 'heart') {
            score += 20;
            showScoreBounce();
            if (lives < 3) {
                lives++;
                updateLivesUI();
            }
        } else if (item.type === 'yarn') {
            score += 15;
            showScoreBounce();
        } else if (item.type === 'water') {
            lives--;
            updateLivesUI();
            showToast("Watch out! Water drop! 😿");
            if (lives <= 0) {
                gameOver();
            }
        }
        catchScoreEl.textContent = score;
    }

    function showScoreBounce() {
        catchScoreEl.style.transform = 'scale(1.3)';
        setTimeout(() => {
            catchScoreEl.style.transform = 'scale(1)';
        }, 100);
    }

    function gameOver() {
        catchGameRunning = false;
        cancelAnimationFrame(animationId);
        
        if (score > catchHighScore) {
            catchHighScore = score;
            localStorage.setItem('catch_high_score', catchHighScore);
            catchHighScoreEl.textContent = catchHighScore;
            showToast("New high score! You are a master cat trainer! 🎉");
        }

        catchFinalScore.textContent = score;
        catchGameOverOverlay.classList.remove('hidden');
        triggerConfetti();
    }

    /* ==========================================================================
       GAME 2: PURRFECT MATCH (MEMORY MATCH)
       ========================================================================== */
    const memoryGrid = document.getElementById('memoryGrid');
    const matchFlipsEl = document.getElementById('matchFlips');
    const matchPairsEl = document.getElementById('matchPairs');
    const matchWinOverlay = document.getElementById('matchWinOverlay');
    const matchFinalFlips = document.getElementById('matchFinalFlips');
    const restartMatchBtn = document.getElementById('restartMatchBtn');
    const resetMatchBtn = document.getElementById('resetMatchBtn');

    let matchGameItems = ['🐱', '🐟', '🧶', '🥛', '🐾', '💖', '🐱', '🐟', 'yarn', 'milk', 'paw', 'heart']; 
    // Wait, let's use emojis for all so they pair correctly and look perfect!
    const cardIcons = ['🐱', '🐟', '🧶', '🥛', '🐾', '💖', '🐱', '🐟', '🧶', '🥛', '🐾', '💖'];
    
    let flippedCards = [];
    let matchedPairs = 0;
    let flipCount = 0;
    let isMatchLock = false;

    restartMatchBtn.addEventListener('click', initMatchGame);
    resetMatchBtn.addEventListener('click', initMatchGame);

    function initMatchGame() {
        memoryGrid.innerHTML = '';
        flippedCards = [];
        matchedPairs = 0;
        flipCount = 0;
        isMatchLock = false;
        matchFlipsEl.textContent = '0';
        matchPairsEl.textContent = '0';
        matchWinOverlay.classList.add('hidden');

        // Shuffle cards
        const shuffled = [...cardIcons].sort(() => Math.random() - 0.5);

        shuffled.forEach((icon, index) => {
            const cardFlip = document.createElement('div');
            cardFlip.className = 'memory-card-flip';
            cardFlip.dataset.icon = icon;
            cardFlip.dataset.index = index;

            cardFlip.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">${icon}</div>
                    <div class="card-back"><i class="fas fa-paw"></i></div>
                </div>
            `;

            cardFlip.addEventListener('click', () => handleCardFlip(cardFlip));
            memoryGrid.appendChild(cardFlip);
        });
        showToast("Match the cute pairs! 🐾");
    }

    function handleCardFlip(card) {
        if (isMatchLock || card.classList.contains('flipped') || flippedCards.includes(card)) return;

        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            flipCount++;
            matchFlipsEl.textContent = flipCount;
            checkMatch();
        }
    }

    function checkMatch() {
        isMatchLock = true;
        const [card1, card2] = flippedCards;
        const match = card1.dataset.icon === card2.dataset.icon;

        if (match) {
            matchedPairs++;
            matchPairsEl.textContent = matchedPairs;
            flippedCards = [];
            isMatchLock = false;

            if (matchedPairs === 6) {
                setTimeout(() => {
                    matchFinalFlips.textContent = flipCount;
                    matchWinOverlay.classList.remove('hidden');
                    triggerConfetti();
                    showToast("Yay! You matched them all! 🐱");
                }, 500);
            }
        } else {
            // Flip back after a second
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                isMatchLock = false;
            }, 1000);
        }
    }



    /* ==========================================================================
       CONFETTI PARTICLE SYSTEM
       ========================================================================== */
    const confettiCanvas = document.getElementById('confettiCanvas');
    const confettiCtx = confettiCanvas.getContext('2d');
    let confettiParticles = [];
    let confettiActive = false;
    let confettiTimer;

    function resizeConfettiCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeConfettiCanvas);
    resizeConfettiCanvas();

    function triggerConfetti() {
        confettiActive = true;
        confettiParticles = [];
        
        // Create particles
        const count = 100;
        const colors = ['#ff758f', '#ffccd5', '#ffb3c1', '#c9184a', '#ffe5ec', '#ffffff'];
        
        for (let i = 0; i < count; i++) {
            confettiParticles.push({
                x: Math.random() * confettiCanvas.width,
                y: Math.random() * confettiCanvas.height - confettiCanvas.height,
                r: Math.random() * 8 + 4,
                d: Math.random() * confettiCanvas.height,
                color: colors[Math.floor(Math.random() * colors.length)],
                tilt: Math.random() * 10 - 5,
                tiltAngleIncremental: Math.random() * 0.07 + 0.02,
                tiltAngle: 0,
                speed: Math.random() * 3 + 2
            });
        }

        clearTimeout(confettiTimer);
        confettiTimer = setTimeout(() => {
            confettiActive = false;
        }, 4000); // confetti runs for 4 seconds

        if (confettiParticles.length > 0) {
            updateConfetti();
        }
    }

    function updateConfetti() {
        if (!confettiActive && confettiParticles.length === 0) {
            confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            return;
        }

        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        for (let i = 0; i < confettiParticles.length; i++) {
            let p = confettiParticles[i];
            
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += p.speed;
            p.x += Math.sin(p.tiltAngle) * 0.5;
            p.tilt = Math.sin(p.tiltAngle - (i / 3)) * 15;

            // Draw particle as a heart or round confetti
            confettiCtx.beginPath();
            confettiCtx.lineWidth = p.r / 2;
            confettiCtx.strokeStyle = p.color;
            confettiCtx.fillStyle = p.color;

            if (i % 2 === 0) {
                // Circle particle
                confettiCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
                confettiCtx.fill();
            } else {
                // Heart shape particle
                drawConfettiHeart(confettiCtx, p.x, p.y, p.r);
            }

            // Remove particle if off screen
            if (p.y > confettiCanvas.height + 20) {
                if (confettiActive) {
                    // Respawn at top
                    confettiParticles[i] = {
                        x: Math.random() * confettiCanvas.width,
                        y: -20,
                        r: p.r,
                        d: p.d,
                        color: p.color,
                        tilt: p.tilt,
                        tiltAngleIncremental: p.tiltAngleIncremental,
                        tiltAngle: p.tiltAngle,
                        speed: p.speed
                    };
                } else {
                    confettiParticles.splice(i, 1);
                    i--;
                }
            }
        }

        if (confettiActive || confettiParticles.length > 0) {
            requestAnimationFrame(updateConfetti);
        }
    }

    function drawConfettiHeart(ctx, x, y, size) {
        ctx.save();
        ctx.beginPath();
        const topCurveHeight = size * 0.3;
        ctx.moveTo(x, y + topCurveHeight);
        // Left curve
        ctx.bezierCurveTo(
            x - size / 2, y - size / 2, 
            x - size, y + size / 3, 
            x, y + size
        );
        // Right curve
        ctx.bezierCurveTo(
            x + size, y + size / 3, 
            x + size / 2, y - size / 2, 
            x, y + topCurveHeight
        );
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    /* ==========================================================================
       UTILITIES & FLOATING DECORATIONS
       ========================================================================== */
    function generateFloaters() {
        const bgDecorations = document.getElementById('bgDecorations');
        const floaters = ['❤️', '🐾', '✨', '🎈', '😻', '🐟', '💖'];
        
        // Spawn 20 floaters initially at random heights
        for (let i = 0; i < 20; i++) {
            const floater = document.createElement('div');
            floater.className = 'floating-element';
            floater.textContent = floaters[Math.floor(Math.random() * floaters.length)];
            
            floater.style.left = Math.random() * 100 + 'vw';
            floater.style.bottom = Math.random() * 100 + 'vh'; // Spread initially
            floater.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
            
            const duration = (Math.random() * 6 + 6) + 's';
            const delay = (Math.random() * -12) + 's'; // Negative delay means start mid-animation
            floater.style.animationDuration = duration;
            floater.style.animationDelay = delay;

            bgDecorations.appendChild(floater);
        }

        // Keep spawning new floaters from the bottom
        setInterval(() => {
            if (document.querySelectorAll('.floating-element').length < 35) {
                const floater = document.createElement('div');
                floater.className = 'floating-element';
                floater.textContent = floaters[Math.floor(Math.random() * floaters.length)];
                
                floater.style.left = Math.random() * 100 + 'vw';
                floater.style.bottom = '-50px';
                floater.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
                
                const duration = (Math.random() * 6 + 6) + 's';
                floater.style.animationDuration = duration;

                bgDecorations.appendChild(floater);

                // Cleanup after animation completes
                setTimeout(() => {
                    floater.remove();
                }, 12000);
            }
        }, 1500);
    }

    // TOAST NOTIFICATIONS
    function showToast(message) {
        const toastContainer = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fas fa-paw text-pink"></i> <span>${message}</span>`;
        
        toastContainer.appendChild(toast);
        
        // Auto remove
        setTimeout(() => {
            toast.classList.add('fade-out');
            toast.addEventListener('animationend', () => {
                toast.remove();
            });
        }, 3000);
    }
});
