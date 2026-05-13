document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('dino-btn');
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close-btn');

    btn.addEventListener('click', () => {
        modal.classList.add('visible');

        // Delay de 3 segundos antes de abrir o vídeo
        setTimeout(() => {
            // Pode alterar o link abaixo para o vídeo que desejar!
            window.open('https://www.youtube.com/shorts/_4Qdh2gLqaE', '_blank');
        }, 3000);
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
