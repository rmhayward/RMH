
const images = document.querySelectorAll('.column img');

images.forEach(img => {
    img.addEventListener('click', () => {

        if (document.querySelector('.lightbox')) return;

        const rect = img.getBoundingClientRect();

        const overlay = document.createElement('div');
        overlay.className = 'lightbox';

        const frame = document.createElement('div');
        frame.className = 'lightbox-frame';

        const enlargedImg = document.createElement('img');
        enlargedImg.src = img.dataset.full || img.src;
        enlargedImg.alt = img.alt;
        enlargedImg.className = 'lightbox-image';

        frame.appendChild(enlargedImg);
        overlay.appendChild(frame);
        document.body.appendChild(overlay);

        frame.style.left = rect.left + 'px';
        frame.style.top = rect.top + 'px';
        frame.style.width = rect.width + 'px';
        frame.style.height = rect.height + 'px';

        const scale = Math.min(
            (window.innerWidth * 0.9) / img.naturalWidth,
            (window.innerHeight * 0.9) / img.naturalHeight
        );

        const finalWidth = img.naturalWidth * scale;
        const finalHeight = img.naturalHeight * scale;

        const finalLeft = (window.innerWidth - finalWidth) / 2;
        const finalTop = (window.innerHeight - finalHeight) / 2;


        frame.getBoundingClientRect();

        requestAnimationFrame(() => {
            overlay.classList.add('open');

            frame.style.left = finalLeft + 'px';
            frame.style.top = finalTop + 'px';
            frame.style.width = finalWidth + 'px';
            frame.style.height = finalHeight + 'px';
        });

        let closing = false;
        function closeLightbox() {
            if (closing) return;
            closing = true;

            const currentRect = img.getBoundingClientRect();

            frame.getBoundingClientRect();

            requestAnimationFrame(() => {
                frame.style.left = currentRect.left + 'px';
                frame.style.top = currentRect.top + 'px';
                frame.style.width = currentRect.width + 'px';
                frame.style.height = currentRect.height + 'px';

                overlay.classList.remove('open');
            });

            setTimeout(() => {
                overlay.remove();
                document.removeEventListener('keydown', handleKey);
            }, 400);
        }

        overlay.addEventListener('click', closeLightbox);

        function handleKey(event) {
            if (event.key === 'Escape') {
                closeLightbox();
            }
        }

        document.addEventListener('keydown', handleKey);

    });
});
