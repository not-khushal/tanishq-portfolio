import service1 from '../../assets/images/service-1.jpg';
import service2 from '../../assets/images/service-2.jpg';
import service3 from '../../assets/images/service-3.jpg';
import service4 from '../../assets/images/service-4.jpg';

const Services = () => {
    const servicesData = [
        { id: 1, title: 'Wedding Photography', desc: 'Aut temporibus qui vero.', img: service1 },
        { id: 2, title: 'Event Organiser', desc: 'Nobis, magni modi ipsa culpa.', img: service2 },
        { id: 3, title: 'Product Marketing', desc: 'Tenetur porro repellendus!', img: service3 },
        { id: 4, title: 'Videography', desc: 'Amet consectetur adipisicing elit', img: service4 },
    ];

    return (
        <section className="py-[60px] sm:py-[80px] lg:py-[120px] px-[15px] 2xl:px-[70px]" id="services" aria-labelledby="service-label">

            <p className="text-[var(--color-white-a25)] text-[20px] uppercase tracking-[3.5px] px-[10px] mb-[55px] max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px] mx-auto" id="service-label">
                My Services
            </p>

            <ul className="max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px] mx-auto">
                {servicesData.map((service) => (
                    <li key={service.id} data-reveal className="border-t border-[var(--color-white-a9)] last:border-b relative group">
                        <div className="py-[30px] px-[10px] xl:py-[50px] 2xl:py-[65px] md:flex md:justify-between md:items-center relative z-[1]">

                            <img
                                src={service.img}
                                alt={service.title}
                                className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] xl:w-max opacity-0 invisible transition-all duration-250 z-[-1] group-hover:opacity-100 group-hover:visible"
                                loading="lazy"
                            />

                            <div>
                                <h3 className="font-recoleta font-[300] leading-[1.2] text-[38px] md:text-[45px] lg:text-[68px] xl:text-[80px]">
                                    {service.title}
                                </h3>
                                <p className="text-[var(--color-white-a50)] text-[20px] xl:text-[24px] font-[300] leading-[1.5] my-[10px] mb-[25px] md:mb-[15px]">
                                    {service.desc}
                                </p>
                            </div>

                            <a
                                href="#"
                                className="w-[55px] h-[55px] xl:w-[95px] xl:h-[95px] border border-white rounded-full flex justify-center items-center text-white transition-all duration-500 hover:bg-white hover:text-black group/btn"
                                aria-label="See more"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[25px] xl:w-[40px]" viewBox="0 0 43 20" fill="none">
                                    <path d="M0 10H41" stroke="currentColor" strokeWidth="2" />
                                    <path d="M33 1L41.9 10.2727L33 19" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </a>

                        </div>
                    </li>
                ))}
            </ul>

        </section>
    );
};

export default Services;