'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Cormorant_Garamond, Manrope } from 'next/font/google';

// One picture for the whole section: put project-3.png in src/images/ (portrait, 4:5)
import p3 from '../images/project-1.png';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'] });
const sans = Manrope({ subsets: ['latin'] });

// The three features every customer gets. Use only facts the builder has confirmed.
const PROJECTS = [
    {
        name: 'Space & Privacy',
        type: 'Homes with room to breathe',
        points: ['Spacious 3 and 4 BHK layouts', 'Private terrace or generous balconies', 'Low-density, gated community'],
    },
    {
        name: 'Resort-Style Amenities',
        type: 'Everything inside your community',
        points: ['Swimming pool and clubhouse', 'Gym and kids\u2019 play area', 'Café and landscaped courtyard'],
    },
    {
        name: 'Secure & Connected',
        type: 'Peace of mind, close to everything',
        points: ['Gated entry with round-the-clock security', 'Easy access to main roads', 'Green, open surroundings'],
    },
];

// The one fixed starting price for the whole section. Replace with the confirmed figure.
const STARTING_PRICE = '₹X Cr';

// Framer Motion settings: every text block rises in slowly when it scrolls into view.
const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: '-40px' };
const rise = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEW,
    transition: { duration: 1.3, ease: EASE, delay },
});
const words = { hide: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } };
const word = {
    hide: { y: '115%' },
    show: { y: 0, transition: { duration: 1.2, ease: EASE } },
};
const list = { hide: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } };
const item = {
    hide: { opacity: 0, x: -16 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
};

function Words({ text }) {
    return text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[.14em] align-bottom">
            <motion.span variants={word} className="inline-block">{w}</motion.span>{' '}
        </span>
    ));
}

export default function FeaturedResidences() {
    const root = useRef(null);
    const [active, setActive] = useState(0);

    // GSAP only handles the gentle scroll movement of the picture.
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            gsap.fromTo('.plx', { yPercent: 7 }, {
                yPercent: -7,
                ease: 'none',
                scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
            });
        }, root);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="residences"
            ref={root}
            className={`${sans.className} relative bg-[#f5efe6] px-[6vw] py-14 text-[#1d2b22] md:py-32`}
        >
            <div className="mx-auto max-w-[1280px]">
                <div className="mx-auto max-w-[760px] text-center">
                    <motion.p {...rise(0)} className="mb-3 text-[10px] font-medium uppercase tracking-[.4em] text-[#1d2b22]/60 md:mb-5 md:text-xs">
                        Included with every home
                    </motion.p>
                    <motion.h2
                        variants={words}
                        initial="hide"
                        whileInView="show"
                        viewport={VIEW}
                        className={`${serif.className} text-[30px] font-medium leading-[1.08] md:text-[clamp(38px,5.4vw,72px)] md:leading-[1.05]`}
                    >
                        <Words text={'Space, privacy, and a home that\u2019s truly yours.'} />
                    </motion.h2>
                </div>

                <div className="mt-8 grid items-center gap-6 md:mt-16 md:gap-10 lg:grid-cols-[1fr_1.05fr_1fr] lg:gap-12">
                    {/* Left: intro + the one fixed starting price */}
                    <div className="order-2 lg:order-1">
                        <motion.h3 {...rise(0.1)} className={`${serif.className} text-[22px] font-semibold leading-[1.15] md:text-[30px]`}>
                            Your trusted partner in finding the perfect home
                        </motion.h3>
                        <motion.p {...rise(0.25)} className="mt-2 max-w-[340px] text-[13px] leading-6 text-[#1d2b22]/70 md:mt-4 md:text-sm md:leading-7">
                            Whichever home you choose, these are the features every Swaraj customer gets:
                            space to breathe, resort-style amenities and a secure, well-connected community.
                        </motion.p>
                        <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#1d2b22]/15 pt-4 md:mt-8 md:block md:max-w-[340px] md:pt-6">
                            <motion.div {...rise(0.4)}>
                                <p className="text-[10px] uppercase tracking-[.3em] text-[#1d2b22]/60 md:text-xs">Starting from</p>
                                <p className={`${serif.className} mt-1 text-[40px] font-semibold leading-none md:text-[56px]`}>{STARTING_PRICE}</p>
                            </motion.div>
                            <motion.a
                                {...rise(0.55)}
                                href="#contact"
                                className="inline-block shrink-0 rounded-full bg-[#1d2b22] px-5 py-2.5 text-[13px] font-semibold text-[#f5efe6] transition hover:bg-[#2f4a3a] md:mt-7 md:px-7 md:py-3 md:text-sm"
                            >
                                Book a site visit
                            </motion.a>
                        </div>
                    </div>

                    {/* Center: one picture; the name and type under it change with the selected feature */}
                    <motion.div
                        initial={{ opacity: 0, y: 80, scale: 0.94 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={VIEW}
                        transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
                        className="order-1 mx-auto w-full max-w-[290px] md:max-w-[460px] lg:order-2"
                    >
                        <div className="plx relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-[0_30px_80px_rgba(29,43,34,.25)]">
                            <img
                                src={p3.src}
                                alt="Swaraj residences"
                                draggable="false"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-16 text-white md:p-6 md:pt-24">
                                <div className="relative h-[58px] md:h-[72px]">
                                    {PROJECTS.map((p, i) => (
                                        <div
                                            key={p.name}
                                            className={`absolute inset-x-0 bottom-0 transition-[opacity,transform] duration-[1200ms] ease-out ${active === i ? 'translate-y-0 opacity-100 delay-300' : 'translate-y-3 opacity-0'
                                                }`}
                                        >
                                            <p className={`${serif.className} text-2xl font-semibold md:text-3xl`}>{p.name}</p>
                                            <p className="mt-1 text-[10px] tracking-[.2em] text-white/80 md:text-xs">{p.type}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: the three features, the selected one opens */}
                    <div className="order-3">
                        {PROJECTS.map((p, i) => {
                            const on = active === i;
                            return (
                                <motion.div key={p.name} {...rise(0.15 + i * 0.15)} className="border-b border-[#1d2b22]/15 last:border-b-0">
                                    <button
                                        type="button"
                                        onClick={() => setActive(i)}
                                        className="flex w-full items-center justify-between py-3 text-left md:py-5"
                                    >
                                        <span className={`${serif.className} text-[20px] font-semibold transition-opacity md:text-[26px] duration-700 ${on ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}>
                                            {p.name}
                                        </span>
                                        <span className="text-xs tracking-[.2em] text-[#1d2b22]/50">0{i + 1}</span>
                                    </button>
                                    <div className={`grid transition-[grid-template-rows] duration-[1000ms] ease-[cubic-bezier(.22,1,.36,1)] ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                        <div className="overflow-hidden">
                                            <motion.ul
                                                variants={list}
                                                initial="hide"
                                                animate={on ? 'show' : 'hide'}
                                                className="space-y-1.5 pb-4 text-[13px] text-[#1d2b22]/75 md:space-y-2 md:pb-6 md:text-sm"
                                            >
                                                {p.points.map((pt) => (
                                                    <motion.li key={pt} variants={item} className="flex gap-3">
                                                        <span className="mt-[9px] h-px w-4 shrink-0 bg-[#1d2b22]/50" />
                                                        {pt}
                                                    </motion.li>
                                                ))}
                                            </motion.ul>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}