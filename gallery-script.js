document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.getElementById('galleryWrapper');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    const items = document.querySelectorAll('.gallery-item');

    let isAutoScrolling = true;
    let scrollInterval;

    // Function to update active dot
    const updateDots = () => {
        const scrollPosition = wrapper.scrollLeft;
        const itemWidth = items[0].offsetWidth + 30; // width + gap
        const activeIndex = Math.round(scrollPosition / itemWidth);
        
        dots.forEach((dot, index) => {
            if (index === activeIndex % dots.length) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    // Manual Navigation
    nextBtn.addEventListener('click', () => {
        const itemWidth = items[0].offsetWidth + 30;
        wrapper.scrollLeft += itemWidth;
        stopAutoScroll();
    });

    prevBtn.addEventListener('click', () => {
        const itemWidth = items[0].offsetWidth + 30;
        wrapper.scrollLeft -= itemWidth;
        stopAutoScroll();
    });

    // Dot Navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const itemWidth = items[0].offsetWidth + 30;
            wrapper.scrollLeft = index * itemWidth;
            stopAutoScroll();
        });
    });

    // Auto Scroll Function
    const startAutoScroll = () => {
        scrollInterval = setInterval(() => {
            const itemWidth = items[0].offsetWidth + 30;
            const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
            
            if (wrapper.scrollLeft >= maxScroll - 5) {
                wrapper.scrollLeft = 0;
            } else {
                wrapper.scrollLeft += itemWidth;
            }
        }, 3000);
    };

    const stopAutoScroll = () => {
        clearInterval(scrollInterval);
        // Restart after 5 seconds of inactivity
        setTimeout(() => {
            if (!scrollInterval) startAutoScroll();
        }, 5000);
    };

    // Pause on Hover
    wrapper.addEventListener('mouseenter', () => clearInterval(scrollInterval));
    wrapper.addEventListener('mouseleave', () => {
        if (isAutoScrolling) startAutoScroll();
    });

    // Update dots on scroll
    wrapper.addEventListener('scroll', updateDots);

    // Initialize
    startAutoScroll();
});
