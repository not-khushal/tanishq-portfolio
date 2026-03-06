import signature from '../../assets/images/signature.png';
import aboutBanner from '../../assets/images/about-banner.jpg';
import aboutShape1 from '../../assets/images/about-shape-1.png';
import aboutShape2 from '../../assets/images/about-shape-2.svg';
import aboutShape3 from '../../assets/images/about-shape-3.svg';
import aboutQuote from '../../assets/images/about-quote.svg';

const About = () => {
    return (
        <>
            <style>{`
        @keyframes moving {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(30px); }
        }
      `}</style>

            <section className="relative py-[60px] sm:py-[80px] lg:py-[120px] 2xl:pt-[180px] 2xl:pb-[120px]" id="about" aria-label="about me">
                <div className="max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px] mx-auto px-[15px] grid grid-cols-1 lg:grid-cols-[0.9fr_1fr] items-start gap-[45px] lg:gap-[80px] xl:gap-[120px] relative">

                    <div className="lg:order-1">
                        <h2 data-reveal="right" className="font-recoleta font-[300] leading-[1.2] text-[50px] md:text-[45px] lg:text-[80px] xl:text-[100px] mb-[35px] xl:mb-[70px]">
                            Hi. I’m <br />
                            Richard Ryan
                        </h2>

                        <div data-reveal="right" className="relative pl-[45px] xl:pl-[80px] z-[1]">
                            <img
                                src={aboutQuote}
                                alt="quote"
                                className="absolute top-[10px] left-0 w-[20px] h-[20px] xl:w-[35px] xl:h-[30px]"
                            />

                            <p className="text-[var(--color-white-a70)] font-[300] text-[22px] lg:text-[28px] xl:text-[32px] leading-[1.7] mb-[35px] xl:mb-[50px]">
                                A passionate{' '}
                                <em className="text-white font-[400] underline not-italic">photographer</em>{' '}
                                who has been working in this field for the{' '}
                                <em className="text-white font-[400] underline not-italic">last 10 years.</em>{' '}
                                I’m ready to give you my best.
                            </p>

                            <img
                                src={signature}
                                width="151"
                                height="92"
                                alt="signature"
                                loading="lazy"
                                className="block"
                            />
                        </div>
                    </div>

                    <figure data-reveal="left" className="relative pl-[45px] md:max-w-[500px] md:mx-auto lg:max-w-none lg:mx-0">

                        <div className="aspect-[512/684] bg-[var(--color-jet-1)] overflow-hidden relative z-[1] before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-1/2 before:bg-[var(--gradient-1)]">
                            <img
                                src={aboutBanner}
                                alt="Richard Ryan"
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                        </div>

                        <img
                            src={aboutShape1}
                            alt=""
                            className="absolute bottom-[10%] left-0 z-[1] w-[100px] xl:w-max"
                            loading="lazy"
                        />

                        <img
                            src={aboutShape2}
                            alt=""
                            className="hidden lg:block absolute bottom-[-20px] left-0 w-full animate-[moving_8s_linear_infinite]"
                            loading="lazy"
                        />

                    </figure>

                    <img
                        src={aboutShape3}
                        alt=""
                        className="hidden lg:block absolute bottom-0 right-0 z-[0]"
                        loading="lazy"
                    />

                </div>
            </section>
        </>
    );
};

export default About;