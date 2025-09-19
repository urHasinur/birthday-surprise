const captions = [
    "শুভ জন্মদিন, মিজান ভাই!",
    "আপনার হাসি আমাদের অনুপ্রেরণা।",
    "এই দিনটি হোক আনন্দময়।",
    "চল্লিশে পা দিলেন, শুভেচ্ছা নিন।",
    "স্মৃতিময় হোক আজকের দিন।",
    "আপনার স্বপ্ন পূর্ণ হোক।",
    "ভালবাসা আর হাসির দিন হোক।",
    "সফলতার নতুন অধ্যায় শুরু হোক।",
    "সুস্থ থাকুন, সুখে থাকুন।",
    "আপনার পরিবার গর্বিত আপনার জন্য।",
    "এই দিন হোক স্মরণীয়।",
    "আপনি আমাদের নায়ক।",
    "ভবিষ্যৎ উজ্জ্বল হোক আপনার।",
    "জীবনে আসুক আরও আনন্দ।",
    "আপনার ছায়ায় পাই নির্ভরতা।",
    "বন্ধুত্ব ও ভালোবাসা চিরকাল থাকুক।",
    "সুখ ও শান্তি বরাবর থাকুক।",
    "আজকের দিনটি আপনার জন্য।",
    "আপনার হাসি চিরকাল অমলিন থাকুক।",
    "আমরা সবসময় আপনার পাশে।",
    "শুভ জন্মদিন, হে প্রিয় ভাই!"
];

// Helper: Play background music
function playMusic() {
    const audio = document.getElementById('bg-music');
    if (audio) {
        audio.volume = 0.7;
        audio.play();
    }
}

function animateHeadlineAndPhoto() {
    document.getElementById('headline')?.classList.add('animate');
    document.getElementById('birthday-photo')?.classList.add('reveal');
}

function animateConfettiAndBalloons() {
    document.getElementById('confetti')?.classList.add('active');
    document.getElementById('balloons')?.classList.add('float');
}

function startCaptionMarquee() {
    const marquee = document.getElementById('caption-marquee');
    if (!marquee) return;
    marquee.innerHTML = '';
    captions.forEach(caption => {
        const span = document.createElement('span');
        span.textContent = caption;
        span.className = 'marquee-caption';
        marquee.appendChild(span);
    });
    marquee.classList.add('scroll');
}

function speakWish() {
    const wish = 'শুভ জন্মদিন, হে মিজানুর ভাই! আপনার জীবন হোক সুখ ও শান্তিতে ভরা।';
    const synth = window.speechSynthesis;
    if (!synth) return;
    let voices = synth.getVoices();
    let voice = voices.find(v => v.lang === 'bn-BD') ||
                voices.find(v => v.lang.startsWith('bn')) ||
                voices.find(v => v.lang === 'en-US');
    const utter = new SpeechSynthesisUtterance(wish);
    if (voice) utter.voice = voice;
    utter.rate = 0.95;
    synth.speak(utter);
}

function startSequence() {
    setTimeout(() => {
        document.getElementById('intro')?.classList.add('hide');
        document.getElementById('main-content')?.classList.remove('hide');
        playMusic();
        setTimeout(() => {
            animateHeadlineAndPhoto();
            setTimeout(() => {
                animateConfettiAndBalloons();
                setTimeout(() => {
                    speakWish();
                    startCaptionMarquee();
                }, 1200);
                setTimeout(showRandomSurprise, 30000);
            }, 1100);
        }, 900);
    }, 2000);
}

function showRandomSurprise() {
    document.getElementById('surprise')?.remove();
    const surprises = [
        createPoemTypingEffect,
        createAnimated40,
        createPhotoMosaic
    ];
    const fn = surprises[Math.floor(Math.random() * surprises.length)];
    fn();
}

function createPoemTypingEffect() {
    const poem = `শুভ জন্মদিন, হে প্রিয় ভাই,
চল্লিশটি বসন্ত শেষে, আজ নতুন আলোয়।
তোমার পথচলায় আছে কত স্মৃতি,
ভালোবাসা আর হাসির এক অনবদ্য প্রীতি।

পরিবারের তুমিই সেই দৃঢ় নোঙর,
তোমার ছায়ায় আমরা পাই শান্তি আর নির্ভর।
জীবনে যতই আসুক ঝড়, তুমিই আমাদের পথপ্রদর্শক, আমাদের বড়।

এই ৪০ বছরে, তোমার জীবন হোক রঙিন,
শুভ জন্মদিন, হে মিজানুর ভাই, তোমার দিন হোক স্মরণীয়।`;

    const container = document.createElement('div');
    container.id = 'surprise';
    container.className = 'poem-container';
    document.body.appendChild(container);

    const pre = document.createElement('pre');
    pre.className = 'typewriter';
    container.appendChild(pre);

    let i = 0;
    function typePoem() {
        if (i <= poem.length) {
            pre.textContent = poem.slice(0, i);
            i++;
            setTimeout(typePoem, 35 + Math.random()*35);
        }
    }
    typePoem();
}

function createAnimated40() {
    const container = document.createElement('div');
    container.id = 'surprise';
    container.className = 'animated40-container';
    document.body.appendChild(container);

    const digit4 = document.createElement('span');
    digit4.className = 'digit digit4';
    digit4.textContent = '৪';

    const digit0 = document.createElement('span');
    digit0.className = 'digit digit0';
    digit0.textContent = '0';

    container.appendChild(digit4);
    container.appendChild(digit0);

    setTimeout(() => {
        digit4.classList.add('bounce');
        digit0.classList.add('bounce');
    }, 100);
}

function createPhotoMosaic() {
    const photoUrl = document.getElementById('birthday-photo')?.src || 'https://i.ibb.co/3vT2B2T/birthday.jpg';
    const container = document.createElement('div');
    container.id = 'surprise';
    container.className = 'photo-mosaic-container';
    document.body.appendChild(container);

    const rows = 8, cols = 8, size = 32;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const tile = document.createElement('div');
            tile.className = 'mosaic-tile';
            tile.style.width = `${size}px`;
            tile.style.height = `${size}px`;
            tile.style.backgroundImage = `url('${photoUrl}')`;
            tile.style.backgroundSize = `${cols*size}px ${rows*size}px`;
            tile.style.backgroundPosition = `-${c*size}px -${r*size}px`;
            tile.style.display = 'inline-block';
            tile.style.opacity = '0';
            tile.style.transition = 'opacity 0.4s cubic-bezier(.4,2,.6,1)';
            container.appendChild(tile);
            setTimeout(() => {
                tile.style.opacity = '1';
            }, 100 + 15*(r*cols + c));
        }
        container.appendChild(document.createElement('br'));
    }
}

window.onload = startSequence;