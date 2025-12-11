document.addEventListener('DOMContentLoaded', function() {
    // --- AMBIL ELEMEN DARI DOM ---
    const rescueButton = document.getElementById('rescue-button');
    const initialScene = document.getElementById('initialScene');
    const rescueScene = document.getElementById('rescueScene');
    const coolPoseScene = document.getElementById('coolPoseScene'); 
    const finalVictoryScene = document.getElementById('finalVictoryScene'); 
    const failureScene = document.getElementById('failureScene');
    const badMoodBubble = document.getElementById('bad-mood-bubble');
    const badMoodTarget = document.getElementById('bad-mood-target');
    const rescuerPunch = document.getElementById('rescuer-punch');
    const badMoodBurst = document.getElementById('bad-mood-burst');
    // Audio Dihapus
    const retryButton = document.getElementById('retry-button');
    const finalButton = document.getElementById('final-button');

    // --- ELEMENT GALERI ---
    const poseImages = document.querySelectorAll('#coolPosesGallery .pose-image');
    let currentPoseIndex = 0;

    // --- KONSTANTA TIMING ---
    const failureTimeoutDuration = 5000; 
    const punchAnimationDuration = 3000; 
    const galleryTransitionDuration = 2000; 
    const totalGalleryShowTime = galleryTransitionDuration * poseImages.length; 
    let failureTimer;

    // --- FUNGSI GALERI TRANSISI POSE KEREN ---
    function startGalleryTransition() {
        poseImages.forEach((img, index) => {
            img.classList.remove('active');
            if (index === 0) img.classList.add('active');
        });
        
        currentPoseIndex = 0;
        
        function nextImage() {
            if (currentPoseIndex >= poseImages.length - 1) {
                return; 
            }
            poseImages[currentPoseIndex].classList.remove('active');
            currentPoseIndex = (currentPoseIndex + 1);
            poseImages[currentPoseIndex].classList.add('active');
        }

        setTimeout(() => nextImage(), galleryTransitionDuration);
        setTimeout(() => nextImage(), galleryTransitionDuration * 2);
        
        // Setelah semua foto pose keren ditampilkan, pindah ke adegan kemenangan akhir
        setTimeout(() => {
            coolPoseScene.classList.add('hidden');
            finalVictoryScene.classList.remove('hidden'); 
        }, totalGalleryShowTime + 500); 
    }


    // --- LOGIKA TIMER KEGAGALAN ---
    function startFailureTimer() {
        clearTimeout(failureTimer);
        
        badMoodBubble.classList.remove('hidden'); 
        badMoodBubble.style.animation = 'moveBadMood 5s linear forwards';
        
        failureTimer = setTimeout(() => {
            initialScene.classList.add('hidden');
            badMoodBubble.classList.add('hidden');
            failureScene.classList.remove('hidden');
        }, failureTimeoutDuration);
    }
    
    startFailureTimer();

    
    // --- EVENT: TOMBOL SELAMATKAN DIKLIK (MISI SUKSES) ---
    rescueButton.addEventListener('click', function() {
        clearTimeout(failureTimer); 
        
        // 1. Pindah ke Rescue Scene
        initialScene.classList.add('hidden');
        badMoodBubble.style.animation = 'none'; 
        badMoodBubble.classList.add('hidden'); 

        rescueScene.classList.remove('hidden');
        badMoodTarget.classList.remove('hidden');
        
        // 2. PICU KEDATANGAN TIBA-TIBA COWOK (FIXED TIMING)
        
        // --- RESET DAN PERSIAPAN PUNCH ---
        rescuerPunch.classList.remove('hidden');
        rescuerPunch.style.animation = 'none'; 
        rescuerPunch.style.opacity = '0'; 
        rescuerPunch.style.right = '-300px'; 
        
        // --- PICU ANIMASI PUNCH DAN SHAKE SETELAH JEDA SANGAT SINGKAT (50ms) ---
        setTimeout(() => {
            rescuerPunch.style.animation = `rescuerEnterPunch 0.5s ease-out forwards`; 
            badMoodTarget.style.animation = 'shakeAttack 0.1s infinite'; 
        }, 50); 
        

        // 3. Jeda 3 detik untuk momen menangkis, lalu ledakan
        setTimeout(() => {
            badMoodTarget.style.animation = 'none'; 

            // Efek Ledakan (0.7 detik)
            badMoodBurst.classList.remove('hidden');
            badMoodBurst.style.animation = 'burstEffect 0.7s forwards'; 
            badMoodTarget.classList.add('hidden'); 
            
            // 4. Pindah ke Adegan Pose Keren
            setTimeout(function() {
                rescueScene.classList.add('hidden');
                coolPoseScene.classList.remove('hidden'); 
                
                startGalleryTransition(); 

            }, 700); 

        }, punchAnimationDuration); 
    });
    
    // --- EVENT: TOMBOL COBA LAGI (RETRY) ---
    retryButton.addEventListener('click', function() {
        failureScene.classList.add('hidden');
        initialScene.classList.remove('hidden');
        
        poseImages.forEach((img, index) => {
            img.classList.remove('active');
            if (index === 0) img.classList.add('active');
        });
        
        badMoodTarget.classList.add('hidden');
        rescuerPunch.classList.add('hidden');
        
        startFailureTimer();
    });

    // --- EVENT: TOMBOL FINAL (Mulai Ulang Petualangan) ---
    finalButton.addEventListener('click', function() {
        finalVictoryScene.classList.add('hidden');
        initialScene.classList.remove('hidden');
        
        poseImages.forEach((img, index) => {
            img.classList.remove('active');
            if (index === 0) img.classList.add('active');
        });
        
        badMoodTarget.classList.add('hidden');
        rescuerPunch.classList.add('hidden');

        startFailureTimer();
    });

});