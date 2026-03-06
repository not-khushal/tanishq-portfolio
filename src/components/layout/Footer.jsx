import footer1 from '../../assets/images/footer-1.jpg';
import footer2 from '../../assets/images/footer-2.jpg';
import footer3 from '../../assets/images/footer-3.jpg';
import footer4 from '../../assets/images/footer-4.jpg';
import footerBg from '../../assets/images/footer-bg.jpg';
import footerShape from '../../assets/images/footer-shape.svg';
import logo from '../../assets/images/logo.svg';
import arrowForward from '../../assets/images/arrow-forward.svg';

const Footer = () => {
    return (
        <footer className="relative z-[1]">

            <div className="py-[100px] pb-[140px] xl:py-[300px] border-t border-[var(--color-white-a9)] text-center relative z-[1]" id="contact">
                <div className="max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1200px] mx-auto px-[15px]">

                    <p data-reveal className="text-[var(--color-white-a25)] text-[20px] uppercase tracking-[3.5px]">Contact Us</p>

                    <h2 data-reveal className="font-recoleta font-[300] text-[50px] md:text-[45px] lg:text-[80px] xl:text-[100px] leading-normal my-[20px] mb-[90px] xl:mt-[50px]">
                        Work inquiry?
                        <br className="hidden xl:block" />
                        Job oportunities?
                        <br className="hidden xl:block" />
                        Send Message.
                    </h2>

                    <a
                        data-reveal
                        href="#"
                        className="w-[60px] h-[60px] xl:w-[90px] xl:h-[90px] border border-[var(--color-white-a15)] rounded-full flex justify-center items-center mx-auto transition-colors duration-500 hover:bg-[var(--color-radical-red)] hover:border-[var(--color-radical-red)]"
                    >
                        <img src={arrowForward} alt="arrow forward" className="w-[30px] xl:w-[45px]" loading="lazy" />
                    </a>

                    <img data-reveal src={footer1} className="hidden lg:block absolute w-[9%] top-[12%] left-[10%] z-[-1]" alt="photography" loading="lazy" />
                    <img data-reveal src={footer2} className="hidden lg:block absolute w-[14%] top-[15%] right-0 z-[-1]" alt="photography" loading="lazy" />
                    <img data-reveal src={footer3} className="hidden lg:block absolute w-[16%] left-0 bottom-[10%] z-[-1]" alt="photography" loading="lazy" />
                    <img data-reveal src={footer4} className="hidden lg:block absolute w-[9%] right-[15%] bottom-[10%] z-[-1]" alt="photography" loading="lazy" />

                    <img src={footerShape} className="hidden lg:block absolute top-[25%] left-0 z-[-1]" alt="" loading="lazy" />

                </div>
            </div>

            <div className="pb-[40px] sm:pb-[40px]">
                <div className="max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px] mx-auto px-[15px] flex flex-col sm:grid sm:grid-cols-3 items-center text-center">

                    <a href="#" className="mb-[20px] sm:mb-0 sm:m-0 w-max mx-auto sm:justify-self-start">
                        <img src={logo} alt="Richard home" width="40" height="40" loading="lazy" />
                    </a>

                    <ul className="flex justify-center gap-[10px] pb-[15px] sm:pb-0 sm:order-1 sm:justify-end">
                        <li><a href="#" className="font-[500] transition-colors hover:underline">Fa.</a></li>
                        <li><a href="#" className="font-[500] transition-colors hover:underline">Insta.</a></li>
                        <li><a href="#" className="font-[500] transition-colors hover:underline">Tw.</a></li>
                    </ul>

                    <p className="font-[300] tracking-[0.5px] pb-[15px] sm:pb-0 sm:justify-self-center">Made with love</p>

                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-[60%] z-[-1]">
                <div className="absolute inset-0 z-[1]" style={{ background: 'var(--gradient-2)' }}></div>
                <img src={footerBg} alt="photography" className="w-full h-full object-cover object-top" loading="lazy" />
            </div>

        </footer>
    );
};

export default Footer;