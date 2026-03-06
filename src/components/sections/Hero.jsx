import { useState, useEffect } from 'react';
import heroBanner from '../../assets/images/hero-banner.png';
import heroShape from '../../assets/images/hero-shape.svg';

const Hero = () => {
    const words = ['Photographer', 'Shutterbug', 'Cameraman', 'Pacific Portraits'];

    const [activeIndex, setActiveIndex] = useState(0);
    const [lastActiveIndex, setLastActiveIndex] = useState(0);

    useEffect(() => {
        const currentWord = words[activeIndex];
        const totalDelay = currentWord.length * 0.05;
        const timeoutDelay = (totalDelay * 1000) + 3000;

        const timer = setTimeout(() => {
            setLastActiveIndex(activeIndex);
            setActiveIndex((prev) => (prev >= words.length - 1 ? 0 : prev + 1));
        }, timeoutDelay);

        return () => clearTimeout(timer);
    }, [activeIndex]);

    return (
        <>
            <style>{`
        @keyframes textWave {
          0% { opacity: 0; transform: scaleY(0); }
          100% { opacity: 1; transform: scaleY(1); }
        }
        .text-wave-in {
          opacity: 0; 
          transform: scaleY(0);
          animation: textWave 0.2s ease forwards;
        }
        .text-wave-out {
          opacity: 0; 
          transform: scaleY(0);
        }
        .strong-active .text-wave-out {
          opacity: 1; 
          transform: scaleY(1);
          animation: textWave 0.2s ease reverse forwards;
        }
      `}</style>

            <section className="relative pt-[120px] pb-[60px] text-center lg:pt-[150px] xl:pt-[170px] xl:pb-[150px]" id="home">
                <div className="container relative z-10 max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1250px] 2xl:max-w-[1500px] mx-auto px-[15px]">

                    <img
                        src={heroBanner}
                        width="322"
                        height="322"
                        alt=""
                        className="max-w-[150px] mx-auto mb-[20px] lg:absolute lg:top-1/2 lg:right-0 lg:-translate-y-1/2 lg:max-w-[200px] lg:z-[-1] xl:max-w-[290px] 2xl:max-w-max"
                    />

                    <div className="2xl:mr-[400px]">
                        <h1 data-reveal className="font-recoleta leading-[1.2] text-[60px] lg:text-[80px] xl:text-[100px] 2xl:text-[130px] font-[400] lg:text-left">
                            Richard Ryan
                        </h1>

                        <div data-reveal className="relative text-left h-[1.2em] mt-[10px] mb-[25px] lg:mt-[-5px] lg:mb-[10px] xl:mt-[-10px] xl:mb-[15px] font-recoleta font-[300] leading-[1.2] text-[50px] lg:text-[80px] xl:text-[100px] 2xl:text-[130px]">
                            {words.map((word, wordIndex) => (
                                <strong
                                    key={wordIndex}
                                    className={`absolute top-0 left-1/2 -translate-x-1/2 w-[300px] flex xl:left-[40%] font-inherit font-[300] ${lastActiveIndex === wordIndex ? 'strong-active' : ''
                                        }`}
                                    style={{ display: activeIndex === wordIndex || lastActiveIndex === wordIndex ? 'flex' : 'none' }}
                                >
                                    {word.split('').map((char, charIndex) => (
                                        <span
                                            key={charIndex}
                                            className={`inline-block ${char === ' ' ? 'px-[0.1em]' : ''} ${activeIndex === wordIndex ? 'text-wave-in' : 'text-wave-out'
                                                }`}
                                            style={{ animationDelay: `${charIndex * 0.05}s` }}
                                        >
                                            {char}
                                        </span>
                                    ))}
                                </strong>
                            ))}
                        </div>

                        <p data-reveal className="text-[14px] font-[300] uppercase tracking-[5px] xl:text-[20px] xl:font-[400] xl:tracking-[8px] 2xl:text-[24px]">
                            15+ Years Of Experience
                        </p>
                    </div>
                </div>

                <img
                    src={heroShape}
                    width="211"
                    height="189"
                    alt=""
                    className="hidden xl:block absolute top-[60%] left-0"
                />
            </section>
        </>
    );
};

export default Hero;