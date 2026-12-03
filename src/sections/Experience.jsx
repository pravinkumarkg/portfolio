import { AiOutlineCalendar } from "react-icons/ai";
import { FiBriefcase } from "react-icons/fi";

const Experience = ({ refProp }) => {
    return (
        <>
            <section className="bg-[#ececf0] dark:bg-[#181818]" ref={refProp}>
                <div className="experience-section px-4 xxl:px-0 py-10 xl:py-20 max-w-[1440px] m-auto text-center" id="experience-section">
                    <h2 className="text-[26px] md:text-[32px] lg:text-[40px] font-medium mb-3 text-gray-900 dark:text-gray-100">Experience</h2>
                    <p className="text-gray-600 dark:text-gray-300 max-w-2xl m-auto mb-5 lg:mb-12">6+ years of professional growth and impactful contributions</p>
                    <div className="exp-section-wrapper max-w-4xl m-auto">
                        <div className="exp-section mb-5 bg-white dark:bg-transparent border border-[#bdbdbd] p-4 md:p-6 rounded-lg hover:shadow-[7px_7px_10px_-6px_#bdbdbd,3px_3px_0px_-4px_#bdbdbd] transition-all duration-300 ease-in-out">
                            <div className="flex gap-3">
                                <div className="bg-stone-300 rounded-full p-2 w-10 h-10 flex items-center justify-center">
                                    <FiBriefcase className="text-[24px]" />
                                </div>
                                <div className="flex gap-2 flex-col sm:flex-row justify-between w-full mb-4">
                                    <div className="text-left">
                                        <p className="text-[18px] font-medium text-gray-600 dark:text-gray-300">Senior Software Developer</p>
                                        <p className="text-[#717182] dark:text-gray-100">Elito Innovations Private Limited – A Swipewire Technologies Group Company</p>
                                    </div>
                                    <div className="flex gap-2 text-[#717182] dark:text-gray-100">
                                        <AiOutlineCalendar className="text-[22px]" />March 2024 - Present
                                    </div>
                                </div>
                            </div>

                            <div className="text-left ml-7 md:ml-17 text-[#717182] dark:text-gray-300">
                                <ul className="list-disc flex gap-3 flex-col">
                                    <li>Developed and maintained affiliate admin panels and user-facing portals with multi-theme support and customizable UI layouts.</li>
                                    <li>Contributed to the ZRAI fintech platform, developing Merchant and Partner portals for onboarding, verification, and account management.</li>
                                    <li>Built responsive dashboards and reusable UI components to deliver consistent user experiences across applications.</li>
                                    <li>Enhanced frontend performance and maintainability through CSS optimization, code refactoring, and reusable development patterns.</li>
                                    <li>Collaborated with backend and QA teams on API integration, troubleshooting, feature enhancements, and defect resolution within Agile workflows.</li>
                                </ul>
                            </div>
                        </div>
                        <div className="exp-section mb-5 bg-white dark:bg-transparent border border-[#bdbdbd] p-4 md:p-6 rounded-lg hover:shadow-[7px_7px_10px_-6px_#bdbdbd,3px_3px_0px_-4px_#bdbdbd] transition-all duration-300 ease-in-out">
                            <div className="flex gap-3">
                                <div className="bg-stone-300 rounded-full p-2 w-10 h-10 flex items-center justify-center">
                                    <FiBriefcase className="text-[24px]" />
                                </div>
                                <div className="flex gap-2 flex-col sm:flex-row justify-between w-full mb-4">
                                    <div className="text-left">
                                        <p className="text-[18px] font-medium text-gray-600 dark:text-gray-300">Software Developer</p>
                                        <p className="text-[#717182] dark:text-gray-100">Swipewire Technologies</p>
                                    </div>
                                    <div className="flex gap-2 text-[#717182] dark:text-gray-100">
                                        <AiOutlineCalendar className="text-[22px]" />February 2023 - March 2024
                                    </div>
                                </div>
                            </div>

                            <div className="text-left ml-7 md:ml-17 text-[#717182] dark:text-gray-300">
                                <ul className="list-disc flex gap-3 flex-col">
                                    <li>Developed responsive payment module interfaces with frontend form validation and interactive features.</li>
                                    <li>Built dynamic UI components using JavaScript (ES6+), React.js, jQuery, and GSAP.</li>
                                    <li>Resolved UI defects and ensured cross-browser compatibility and mobile responsiveness.</li>
                                    <li>Collaborated with backend and QA teams on functional testing, bug fixes, and UI enhancements within Agile workflows.</li>
                                </ul>
                            </div>
                        </div>
                        <div className="exp-section mb-5 bg-white dark:bg-transparent border border-[#bdbdbd] p-4 md:p-6 rounded-lg hover:shadow-[7px_7px_10px_-6px_#bdbdbd,3px_3px_0px_-4px_#bdbdbd] transition-all duration-300 ease-in-out">
                            <div className="flex gap-3">
                                <div className="bg-stone-300 rounded-full p-2 w-10 h-10 flex items-center justify-center">
                                    <FiBriefcase className="text-[24px]" />
                                </div>
                                <div className="flex gap-2 flex-col sm:flex-row justify-between w-full mb-4">
                                    <div className="text-left">
                                        <p className="text-[18px] font-medium text-gray-600 dark:text-gray-300">Web Developer</p>
                                        <p className="text-[#717182] dark:text-gray-100">Madon Limited</p>
                                    </div>
                                    <div className="flex gap-2 text-[#717182] dark:text-gray-100">
                                        <AiOutlineCalendar className="text-[22px]" />May 2020 - February 2023
                                    </div>
                                </div>
                            </div>
                           
                            <h4 className="text-left ml-3 md:ml-12 mb-3 font-medium text-gray-600 dark:text-gray-300">React / Frontend Development</h4>
                            <div className="text-left ml-7 md:ml-17 mb-3 text-[#717182] dark:text-gray-300">
                                <ul className="list-disc flex gap-3 flex-col">
                                    <li>Developed reusable React functional components and used React Hooks to manage component state and behavior.</li>
                                    <li>Integrated REST APIs using Axios and async/await to retrieve and display data in dashboard and user-facing interfaces.</li>
                                    <li>Worked with component state and rendering optimization to improve UI responsiveness and code maintainability.</li>
                                    <li>Built responsive interfaces using HTML, CSS, JavaScript and reusable UI patterns.</li>
                                </ul>
                            </div>

                            <h4 className="text-left ml-3 md:ml-12 mb-3 font-medium text-gray-600 dark:text-gray-300">WordPress / WooCommerce</h4>
                            <div className="text-left ml-7 md:ml-17 text-[#717182] dark:text-gray-300 mb-3">
                                <ul className="list-disc flex gap-3 flex-col">
                                    <li>Developed and maintained WordPress pages and custom Gutenberg blocks to support flexible content management.</li>
                                    <li>Managed WooCommerce product configurations, pricing and discount-related functionality.</li>
                                    <li>Supported content publishing workflows and maintained website UI consistency.</li>
                                </ul>
                            </div>
                        </div>
                        <div className="exp-section bg-white dark:bg-transparent border border-[#bdbdbd] p-4 md:p-6 rounded-lg hover:shadow-[7px_7px_10px_-6px_#bdbdbd,3px_3px_0px_-4px_#bdbdbd] transition-all duration-300 ease-in-out">
                            <div className="flex gap-3">
                                <div className="bg-stone-300 rounded-full p-2 w-10 h-10 flex items-center justify-center">
                                    <FiBriefcase className="text-[24px]" />
                                </div>
                                <div className="flex gap-2 flex-col sm:flex-row justify-between w-full mb-4">
                                    <div className="text-left">
                                        <p className="text-[18px] font-medium text-gray-600 dark:text-gray-300">Intern</p>
                                        <p className="text-[#717182] dark:text-gray-300">SPLIT Chennai Private Limited</p>
                                    </div>
                                    <div className="flex gap-2 text-[#717182] dark:text-gray-300">
                                        <AiOutlineCalendar className="text-[22px]" />October 2019 - May 2020
                                    </div>
                                </div>
                            </div>
                            <div className="text-left ml-7 md:ml-17 text-[#717182] dark:text-gray-300">
                                <ul className="list-disc flex gap-3 flex-col">
                                    <li>Developed and maintained a responsive WordPress website, adhering to modern UI, accessibility, and mobile-first standards.</li>
                                    <li>Built and customized static and dynamic pages using HTML, CSS, Bootstrap, and the Gutenberg editor with reusable blocks and plugins.</li>
                                    <li>Collaborated on theme and plugin customization, ensuring clean structure, cross-browser compatibility, and optimized performance.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Experience;
