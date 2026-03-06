import { useState, useEffect } from 'react';

const BackToTop = () => {
    const [scrollPercent, setScrollPercent] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Calculate scroll progress percentage
            const bodyHeight = document.documentElement.scrollHeight;
            const windowHeight = window.innerHeight;
            const scrollEndPos = bodyHeight - windowHeight;

            // Prevent division by zero if page is too short
            if (scrollEndPos <= 0) return;

            const percent = (window.scrollY / scrollEndPos) * 100;
            setScrollPercent(Math.round(percent));

            // Show button if scrolled past 5%
            if (percent > 5) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        // Call it once on mount to handle mid-page reloads
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            onClick={scrollToTop}
            aria-label="back to top"
            className={`hidden lg:grid fixed bottom-[30px] -right-[70px] w-[70px] h-[70px] border border-dashed border-current text-[var(--color-radical-red)] text-[12px] font-gordita rounded-full place-items-center transition-all duration-500 z-50 hover:text-white ${isVisible ? '-translate-x-[100px] visible' : 'translate-x-0 invisible'
                }`}
        >
            {scrollPercent}%
        </button>
    );
};

export default BackToTop;