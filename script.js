document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('dino-btn');
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close-btn');

    btn.addEventListener('click', () => {
        const train = document.getElementById('train');
        const trainSound = document.getElementById('train-sound');
        
        if (train && trainSound) {
            trainSound.currentTime = 0;
            trainSound.play().catch(e => console.log("Áudio bloqueado pelo navegador", e));
            
            train.classList.remove('passing-train');
            void train.offsetWidth;
            train.classList.add('passing-train');
        }

        modal.classList.add('visible');

        setTimeout(() => {
            window.open('https://www.youtube.com/shorts/_4Qdh2gLqaE', '_blank');
        }, 5000);
    });


    closeBtn.addEventListener('click', () => {
        modal.classList.remove('visible');
    });


    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('visible');
        }
    });
});
