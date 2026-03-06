import { useEffect } from 'react';

const useReveal = () => {
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1, // Trigger when 10% of the element is visible
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('[data-reveal]');
        revealElements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);
};

export default useReveal;