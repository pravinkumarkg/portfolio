import { AiOutlineInfoCircle } from "react-icons/ai"; 

const Skills = ({ refProp }) => {
    return (
        <section className="bg-[#ececf0] dark:bg-[#181818]" ref={refProp}>
            <div className="skill-section px-4 xxl:px-0 py-10 xl:py-20 max-w-[1440px] m-auto text-center" id="skill-section">
                <h2 className="text-[26px] md:text-[32px] lg:text-[40px] font-medium mb-3 text-gray-900 dark:text-gray-100">Technical Skills</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl m-auto mb-5 lg:mb-12">Technologies and tools I use to build modern, responsive web applications.</p>
                <div className="flex flex-wrap md:flex-nowrap gap-3 lg:gap-5 justify-center mb-5">
                    <div className="bg-white dark:bg-[#161616] border border-[#bdbdbd] p-5 flex gap-4 md:gap-6 flex-col rounded-lg w-[50%]">
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">Frontend</p>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">HTML5</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">CSS3</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">JavaScript (ES6+)</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">DOM</p>
                            {/* <div className="bg-neutral-200 px-2 py-1 rounded-xl flex gap-2 items-center">
                                WordPress
                                <span className="relative">
                                    <AiOutlineInfoCircle className="peer cursor-pointer outline-0" tabIndex={0} />
                                    <span className="absolute hidden peer-hover:block peer-focus:block bg-black dark:bg-white text-white dark:text-black sm:whitespace-nowrap w-[150px] sm:w-max left-0 right-0 p-2 text-xs rounded-md mt-2">Custom Themes, Blocks, Post Types</span>
                                </span>
                            </div> */}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-[#161616] border border-[#bdbdbd] p-5 flex gap-4 md:gap-6 flex-col rounded-lg w-[50%]">
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">React Ecosystem</p>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">React.js</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Hooks</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Props</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">State</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Context API</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">React Router</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-[#161616] border border-[#bdbdbd] p-5 flex gap-4 md:gap-6 flex-col rounded-lg w-[50%]">
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">TypeScript</p>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Interfaces</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Type Aliases</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Generics</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Type-safe Props</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap md:flex-nowrap gap-3 lg:gap-5 justify-center mb-5">
                    <div className="bg-white dark:bg-[#161616] border border-[#bdbdbd] p-5 flex gap-4 md:gap-6 flex-col rounded-lg w-[50%]">
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">Styling</p>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Tailwind CSS</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Sass/SCSS</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Bootstrap</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Flexbox</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">CSS Grid</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-[#161616] border border-[#bdbdbd] p-5 flex gap-4 md:gap-6 flex-col rounded-lg w-[50%]">
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">API Integration</p>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">REST APIs</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Axios</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Fetch API</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Async/Await</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">JSON</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-[#161616] border border-[#bdbdbd] p-5 flex gap-4 md:gap-6 flex-col rounded-lg w-[50%]">
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">Performance</p>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Lazy Loading</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Code Splitting</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Lighthouse</p>
                        </div>
                    </div>
                </div>
                 <div className="flex flex-wrap md:flex-nowrap gap-3 lg:gap-5 justify-center">
                    <div className="bg-white dark:bg-[#161616] border border-[#bdbdbd] p-5 flex gap-4 md:gap-6 flex-col rounded-lg w-auto">
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">Tools & Workflow</p>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Git</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">GitHub</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Bitbucket</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Jira</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">VS Code</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Agile/Scrum</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-[#161616] border border-[#bdbdbd] p-5 flex gap-4 md:gap-6 flex-col rounded-lg w-auto">
                        <p className="text-lg font-medium text-gray-600 dark:text-gray-300">WordPress & CMS</p>
                        <div className="flex gap-4 flex-wrap">
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">WordPress</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">WooCommerce</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Gutenberg</p>
                            <p className="bg-neutral-200 px-2 py-1 rounded-xl">Custom Themes</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills;