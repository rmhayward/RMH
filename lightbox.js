
const images = document.querySelectorAll('.column img');

images.forEach(img => {
    img.addEventListener('click', () => {

        if (document.querySelector('.lightbox')) return;

        // Get original thumbnail position and dimensions
        const rect = img.getBoundingClientRect();

        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'lightbox';

        // Create frame to clip the image
        const frame = document.createElement('div');
        frame.className = 'lightbox-frame';

        // Create enlarged image
        const enlargedImg = document.createElement('img');
        enlargedImg.src = img.src;
        enlargedImg.alt = img.alt;
        enlargedImg.className = 'lightbox-image';

        frame.appendChild(enlargedImg);
        overlay.appendChild(frame);
        document.body.appendChild(overlay);

        // Set starting position to match thumbnail
        frame.style.left = rect.left + 'px';
        frame.style.top = rect.top + 'px';
        frame.style.width = rect.width + 'px';
        frame.style.height = rect.height + 'px';

        // Calculate size that fits within 90% of the screen
        const scale = Math.min(
            (window.innerWidth * 0.9) / img.naturalWidth,
            (window.innerHeight * 0.9) / img.naturalHeight
        );

        const finalWidth = img.naturalWidth * scale;
        const finalHeight = img.naturalHeight * scale;

        // Calculate centred position
        const finalLeft = (window.innerWidth - finalWidth) / 2;
        const finalTop = (window.innerHeight - finalHeight) / 2;

        // Register starting position
        frame.getBoundingClientRect();

        // Animate image into centre
        requestAnimationFrame(() => {
            overlay.classList.add('open');

            frame.style.left = finalLeft + 'px';
            frame.style.top = finalTop + 'px';
            frame.style.width = finalWidth + 'px';
            frame.style.height = finalHeight + 'px';
        });

        let closing = false;

        // Close lightbox
        function closeLightbox() {
            if (closing) return;
            closing = true;

            const currentRect = img.getBoundingClientRect();

            // Register current enlarged position
            frame.getBoundingClientRect();

            // Animate back to thumbnail
            requestAnimationFrame(() => {
                frame.style.left = currentRect.left + 'px';
                frame.style.top = currentRect.top + 'px';
                frame.style.width = currentRect.width + 'px';
                frame.style.height = currentRect.height + 'px';

                overlay.classList.remove('open');
            });

            // Remove lightbox after transition
            setTimeout(() => {
                overlay.remove();
                document.removeEventListener('keydown', handleKey);
            }, 400);
        }

        // Click to close
        overlay.addEventListener('click', closeLightbox);

        // Escape key to close
        function handleKey(event) {
            if (event.key === 'Escape') {
                closeLightbox();
            }
        }

        document.addEventListener('keydown', handleKey);

    });
});
