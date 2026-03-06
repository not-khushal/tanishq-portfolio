import portfolio1 from '../../assets/images/portfolio-1.jpg';
import portfolio2 from '../../assets/images/portfolio-2.jpg';
import portfolio3 from '../../assets/images/portfolio-3.jpg';
import portfolio4 from '../../assets/images/portfolio-4.jpg';
import portfolioShape from '../../assets/images/portfolio-shape.svg';

const Portfolio = () => {
    return (
        <section className="relative pb-[100px] lg:pb-[150px] lg:mb-[60px]" id="portfolio" aria-labelledby="portfolio-label">
            <div className="max-w-[1580px] mx-auto px-[15px] 2xl:px-[45px] relative">

                <div className="sm:flex sm:gap-[30px] xl:gap-[90px] relative z-[1]">

                    <div className="flex-1">
                        <h2 data-reveal className="font-recoleta font-[300] leading-[1.2] text-[50px] md:text-[45px] lg:text-[80px] xl:text-[100px] mb-[60px]" id="portfolio-label">
                            My Recent Work.
                        </h2>

                        <div data-reveal className="relative mb-[50px] xl:mb-[100px] group">
                            <figure className="relative bg-[var(--color-jet-1)] overflow-hidden z-[1] before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-1/2 before:bg-[var(--gradient-1)] aspect-[700/605]">
                                <img src={portfolio1} className="w-full h-full object-cover" loading="lazy" alt="Shoe Promo" />
                            </figure>
                            <div className="absolute bottom-0 left-0 w-full p-[20px_15px] xl:px-[50px] z-[1]">
                                <h3 className="font-recoleta text-[28px] lg:text-[36px] font-[300] leading-[1.2] hover:underline w-max">
                                    <a href="#">Shoe Promo</a>
                                </h3>
                                <p className="text-[var(--color-white-a70)] font-[300]">Product</p>
                            </div>
                            <a href="#" className="absolute top-[20px] right-[20px] xl:top-auto xl:bottom-[45px] xl:right-[50px] w-[45px] h-[45px] xl:w-[60px] xl:h-[60px] bg-white rounded-full flex justify-center items-center text-black xl:opacity-0 transition-all duration-500 hover:bg-[var(--color-radical-red)] hover:text-white group-hover:xl:opacity-100 z-[1]" aria-label="See more">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[20px] xl:w-[25px]" viewBox="0 0 43 20" fill="none">
                                    <path d="M0 10H41" stroke="currentColor" strokeWidth="2" />
                                    <path d="M33 1L41.9 10.2727L33 19" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </a>
                        </div>

                        <div data-reveal className="relative mb-[50px] xl:mb-[100px] group">
                            <figure className="relative bg-[var(--color-jet-1)] overflow-hidden z-[1] before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-1/2 before:bg-[var(--gradient-1)] aspect-[700/1091]">
                                <img src={portfolio2} className="w-full h-full object-cover" loading="lazy" alt="Wedding Shot" />
                            </figure>
                            <div className="absolute bottom-0 left-0 w-full p-[20px_15px] xl:px-[50px] z-[1]">
                                <h3 className="font-recoleta text-[28px] lg:text-[36px] font-[300] leading-[1.2] hover:underline w-max">
                                    <a href="#">Wedding Shot</a>
                                </h3>
                                <p className="text-[var(--color-white-a70)] font-[300]">Wedding</p>
                            </div>
                            <a href="#" className="absolute top-[20px] right-[20px] xl:top-auto xl:bottom-[45px] xl:right-[50px] w-[45px] h-[45px] xl:w-[60px] xl:h-[60px] bg-white rounded-full flex justify-center items-center text-black xl:opacity-0 transition-all duration-500 hover:bg-[var(--color-radical-red)] hover:text-white group-hover:xl:opacity-100 z-[1]" aria-label="See more">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[20px] xl:w-[25px]" viewBox="0 0 43 20" fill="none">
                                    <path d="M0 10H41" stroke="currentColor" strokeWidth="2" />
                                    <path d="M33 1L41.9 10.2727L33 19" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </a>
                        </div>

                    </div>

                    <div className="flex-1">

                        <div data-reveal className="relative mb-[50px] xl:mb-[100px] group">
                            <figure className="relative bg-[var(--color-jet-1)] overflow-hidden z-[1] before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-1/2 before:bg-[var(--gradient-1)] aspect-[700/1000]">
                                <img src={portfolio3} className="w-full h-full object-cover" loading="lazy" alt="Fashion Show" />
                            </figure>
                            <div className="absolute bottom-0 left-0 w-full p-[20px_15px] xl:px-[50px] z-[1]">
                                <h3 className="font-recoleta text-[28px] lg:text-[36px] font-[300] leading-[1.2] hover:underline w-max">
                                    <a href="#">Fashion Show</a>
                                </h3>
                                <p className="text-[var(--color-white-a70)] font-[300]">Fashion, Model</p>
                            </div>
                            <a href="#" className="absolute top-[20px] right-[20px] xl:top-auto xl:bottom-[45px] xl:right-[50px] w-[45px] h-[45px] xl:w-[60px] xl:h-[60px] bg-white rounded-full flex justify-center items-center text-black xl:opacity-0 transition-all duration-500 hover:bg-[var(--color-radical-red)] hover:text-white group-hover:xl:opacity-100 z-[1]" aria-label="See more">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[20px] xl:w-[25px]" viewBox="0 0 43 20" fill="none">
                                    <path d="M0 10H41" stroke="currentColor" strokeWidth="2" />
                                    <path d="M33 1L41.9 10.2727L33 19" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </a>
                        </div>

                        <div data-reveal className="relative mb-[50px] xl:mb-[100px] group">
                            <figure className="relative bg-[var(--color-jet-1)] overflow-hidden z-[1] before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-1/2 before:bg-[var(--gradient-1)] aspect-[700/850]">
                                <img src={portfolio4} className="w-full h-full object-cover" loading="lazy" alt="Jumbo Barger" />
                            </figure>
                            <div className="absolute bottom-0 left-0 w-full p-[20px_15px] xl:px-[50px] z-[1]">
                                <h3 className="font-recoleta text-[28px] lg:text-[36px] font-[300] leading-[1.2] hover:underline w-max">
                                    <a href="#">Jumbo Barger</a>
                                </h3>
                                <p className="text-[var(--color-white-a70)] font-[300]">Food</p>
                            </div>
                            <a href="#" className="absolute top-[20px] right-[20px] xl:top-auto xl:bottom-[45px] xl:right-[50px] w-[45px] h-[45px] xl:w-[60px] xl:h-[60px] bg-white rounded-full flex justify-center items-center text-black xl:opacity-0 transition-all duration-500 hover:bg-[var(--color-radical-red)] hover:text-white group-hover:xl:opacity-100 z-[1]" aria-label="See more">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[20px] xl:w-[25px]" viewBox="0 0 43 20" fill="none">
                                    <path d="M0 10H41" stroke="currentColor" strokeWidth="2" />
                                    <path d="M33 1L41.9 10.2727L33 19" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </a>
                        </div>

                    </div>

                </div>

                <img src={portfolioShape} alt="" className="hidden lg:block absolute bottom-0 right-0 z-[0] w-[286px]" loading="lazy" />

            </div>
        </section>
    );
};

export default Portfolio;