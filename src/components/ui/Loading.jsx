import { useState, useEffect } from 'react';
import loadingText from '../../assets/images/loading.svg';
import loadingCircle from '../../assets/images/loading-circle.svg';

const Loading = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // This replicates the exact logic from the original script.js
        const handleLoad = () => {
            setIsLoaded(true);
            document.body.classList.remove('active');
        };

        // If the window is already loaded by the time React mounts, fire immediately
        if (document.readyState === 'complete') {
            handleLoad();
        } else {
            window.addEventListener('load', handleLoad);
        }

        // Cleanup listener on unmount
        return () => window.removeEventListener('load', handleLoad);
    }, []);

    return (
        <div
            className={`fixed inset-0 bg-white z-[5] origin-bottom transition-transform duration-500 delay-500 ease-[cubic-bezier(0.51,0.03,0.64,0.28)] ${isLoaded ? 'scale-y-0 pointer-events-none' : ''
                }`}
        >
            <img
                src={loadingText}
                width="55"
                height="55"
                alt="loading"
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${isLoaded ? 'opacity-0' : 'opacity-100'
                    }`}
            />
            <img
                src={loadingCircle}
                width="70"
                height="70"
                alt=""
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 animate-[spin_1.5s_linear_infinite] ${isLoaded ? 'opacity-0' : 'opacity-100'
                    }`}
            />
        </div>
    );
};

export default Loading;