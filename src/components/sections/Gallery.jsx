import gallery1 from '../../assets/images/gallery-1.jpg';
import gallery2 from '../../assets/images/gallery-2.jpg';
import gallery3 from '../../assets/images/gallery-3.jpg';
import gallery4 from '../../assets/images/gallery-4.jpg';
import gallery5 from '../../assets/images/gallery-5.jpg';
import gallery6 from '../../assets/images/gallery-6.jpg';
import gallery7 from '../../assets/images/gallery-7.jpg';
import gallery8 from '../../assets/images/gallery-8.jpg';
import arrowForward from '../../assets/images/arrow-forward.svg';
import scrollDown from '../../assets/images/scroll-down.svg';
import galleryShape from '../../assets/images/gallery-shape.svg';

const Gallery = () => {
    const galleryItems = [
        [
            { id: 1, title: 'The Drunken', tag: 'Food, Event', img: gallery1 },
            { id: 2, title: 'Lettuce Entertain', tag: 'Landscape', img: gallery2 }
        ],
        [
            { id: 3, title: 'Leaping Lizard', tag: 'Model, Fashion', img: gallery3 },
            { id: 4, title: 'Juan More Taco', tag: 'Architecture, Event', img: gallery4 }
        ],
        [
            { id: 5, title: 'Goldilox Bagels', tag: 'People, Film', img: gallery5 },
            { id: 6, title: 'Cookie Monstah', tag: 'Wedding, Event', img: gallery6 }
        ],
        [
            { id: 7, title: 'Divine Pastabilities', tag: 'Wedding, Model', img: gallery7 },
            { id: 8, title: 'The Lockhart Bar', tag: 'Health & Wellnes', img: gallery8 }
        ]
    ];

    return (
        <>
            <style>{`
        @keyframes changeCard {
          0%, 55%, 100% { opacity: 0; visibility: hidden; }
          5%, 50% { opacity: 1; visibility: visible; }
        }
        @keyframes scrollDown {
          0% { transform: translateY(-12px); }
          100% { transform: translateY(12px); }
        }
      `}</style>

            <section className="relative py-[60px] sm:py-[80px] lg:pb-[140px]" id="gallery">
                <div className="max-w-[1580px] mx-auto px-[15px] xl:px-[35px] 2xl:px-[60px] relative">

                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px] sm:gap-x-[25px] lg:gap-x-[30px] xl:gap-[50px] [&>li:nth-child(even)]:lg:mt-[100px]">
                        {galleryItems.map((pair, index) => (
                            <li key={index} data-reveal className="relative group/item transition-transform duration-1000 translate-y-0 opacity-100">

                                <div className="relative animate-[changeCard_10s_linear_infinite] group-hover/item:[animation-play-state:paused] group/card">
                                    <figure className="aspect-[450/625] bg-[var(--color-jet-1)] overflow-hidden relative z-[1] before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-1/2 before:bg-[var(--gradient-1)]">
                                        <img src={pair[0].img} alt={pair[0].title} className="w-full h-full object-cover" loading="lazy" />
                                    </figure>
                                    <div className="absolute bottom-0 left-0 w-full p-[30px_12px] z-[1]">
                                        <h3 className="font-recoleta leading-[1.2] font-[400] text-[22px] max-w-max mb-[2px] sm:translate-y-[10px] sm:opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100 hover:underline">
                                            <a href="#">{pair[0].title}</a>
                                        </h3>
                                        <span className="text-[var(--color-white-a70)] text-[15px] font-[300] sm:translate-y-[10px] sm:opacity-0 transition-all duration-500 delay-100 group-hover/card:translate-y-0 group-hover/card:opacity-100">
                                            {pair[0].tag}
                                        </span>
                                    </div>
                                    <a href="#" className="absolute top-0 right-0 w-[50px] h-[50px] bg-white rounded-bl-[25px] flex items-center justify-center z-[1] sm:origin-top-right sm:scale-0 transition-all duration-500 group-hover/card:scale-100 hover:bg-white hover:rounded-bl-[5px] group/btn">
                                        <img src={arrowForward} alt="arrow forward" className="w-[25px] -rotate-45" />
                                    </a>
                                </div>

                                <div className="absolute top-0 left-0 w-full opacity-0 invisible animate-[changeCard_10s_linear_infinite] [animation-delay:5s] group-hover/item:[animation-play-state:paused] group/card">
                                    <figure className="aspect-[450/625] bg-[var(--color-jet-1)] overflow-hidden relative z-[1] before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-1/2 before:bg-[var(--gradient-1)]">
                                        <img src={pair[1].img} alt={pair[1].title} className="w-full h-full object-cover" loading="lazy" />
                                    </figure>
                                    <div className="absolute bottom-0 left-0 w-full p-[30px_12px] z-[1]">
                                        <h3 className="font-recoleta leading-[1.2] font-[400] text-[22px] max-w-max mb-[2px] sm:translate-y-[10px] sm:opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100 hover:underline">
                                            <a href="#">{pair[1].title}</a>
                                        </h3>
                                        <span className="text-[var(--color-white-a70)] text-[15px] font-[300] sm:translate-y-[10px] sm:opacity-0 transition-all duration-500 delay-100 group-hover/card:translate-y-0 group-hover/card:opacity-100">
                                            {pair[1].tag}
                                        </span>
                                    </div>
                                    <a href="#" className="absolute top-0 right-0 w-[50px] h-[50px] bg-white rounded-bl-[25px] flex items-center justify-center z-[1] sm:origin-top-right sm:scale-0 transition-all duration-500 group-hover/card:scale-100 hover:bg-white hover:rounded-bl-[5px] group/btn">
                                        <img src={arrowForward} alt="arrow forward" className="w-[25px] -rotate-45" />
                                    </a>
                                </div>

                            </li>
                        ))}
                    </ul>

                    <a href="#service" className="w-[60px] h-[60px] lg:w-[85px] lg:h-[85px] lg:mt-[100px] flex justify-center items-center mx-auto mt-[55px] border border-[var(--color-white-a15)] rounded-full transition-colors duration-500 animate-[scrollDown_2.5s_linear_infinite_alternate] hover:bg-[var(--color-radical-red)] hover:border-[var(--color-radical-red)]">
                        <img src={scrollDown} className="w-[22px] lg:w-[26px]" alt="mouse scroll" loading="lazy" />
                    </a>

                    <img src={galleryShape} className="hidden lg:block absolute left-[5%] bottom-[15%]" alt="" loading="lazy" />

                </div>
            </section>
        </>
    );
};

export default Gallery;