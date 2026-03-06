import cat1 from '../../assets/images/category-1.jpg';
import cat2 from '../../assets/images/category-2.jpg';
import cat3 from '../../assets/images/category-3.jpg';
import cat4 from '../../assets/images/category-4.jpg';
import cat5 from '../../assets/images/category-5.jpg';
import cat6 from '../../assets/images/category-6.jpg';
import cat7 from '../../assets/images/category-7.jpg';
import cat8 from '../../assets/images/category-8.jpg';
import cat9 from '../../assets/images/category-9.jpg';
import cat10 from '../../assets/images/category-10.jpg';
import cat11 from '../../assets/images/category-11.jpg';

const Category = () => {
    const categories = [
        { title: 'Landscape,', img: cat1 },
        { title: 'Model,', img: cat2 },
        { title: 'Street,', img: cat3 },
        { title: 'Product,', img: cat4 },
        { title: 'Fashion,', img: cat2 },
        { title: 'Film,', img: cat5 },
        { title: 'Architecture,', img: cat6 },
        { title: 'Event,', img: cat7 },
        { title: 'Wedding,', img: cat8 },
        { title: 'People,', img: cat9 },
        { title: 'Event,', img: cat7 },
        { title: 'Food,', img: cat10 },
        { title: 'Health & Wellnes.', img: cat11 },
    ];

    return (
        <section className="py-[40px] lg:py-[60px] border-y border-[var(--color-white-a9)]" aria-label="photography category">
            <div className="max-w-[1580px] mx-auto px-[15px] 2xl:px-[40px]">

                <ul className="flex justify-center items-center flex-wrap gap-[35px_10px] lg:gap-y-0 lg:justify-start xl:gap-x-[15px]">
                    {categories.map((category, index) => (
                        <li
                            key={index}
                            data-reveal
                            className="max-w-[calc(50%-5px)] sm:max-w-[235px] lg:min-w-max lg:max-w-none"
                        >
                            <a href="#" className="block group lg:relative">

                                <h3 className="font-recoleta font-[300] leading-[1.2] text-[28px] lg:text-[55px] xl:text-[70px] 2xl:text-[80px] text-[var(--color-white-a25)] text-center mb-[10px] transition-colors duration-500 group-hover:text-white">
                                    {category.title}
                                </h3>

                                <figure className="aspect-[600/690] bg-[var(--color-jet-1)] overflow-hidden lg:absolute lg:bottom-full lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-[20px] lg:w-[200px] lg:opacity-0 lg:invisible lg:transition-all lg:duration-500 group-hover:lg:translate-y-0 group-hover:lg:opacity-100 group-hover:lg:visible lg:z-10 lg:pointer-events-none">
                                    <img
                                        src={category.img}
                                        alt={category.title.replace(',', '').replace('.', '')}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </figure>

                            </a>
                        </li>
                    ))}
                </ul>

            </div>
        </section>
    );
};

export default Category;