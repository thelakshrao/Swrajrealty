'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import { Cormorant_Garamond, Manrope } from 'next/font/google';

import FeaturedResidences from '../components/FeaturedResidences';
import logo from '../images/logo.png';
import i1 from '../images/01-building.png';
import i2 from '../images/02-balcony.png';
import i3 from '../images/03-living.png';
import i4 from '../images/04-dining.png';
import i5 from '../images/05-bedroom.png';
import i6 from '../images/06-rear-balcony.png';
import i7 from '../images/07-courtyard.png';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'] });
const sans = Manrope({ subsets: ['latin'] });

const W = 1672;
const H = 941;
const IMGS = [i1, i2, i3, i4, i5, i6, i7].map((m) => m.src);

const T = [
    { x: 0.565, y: 0.51, s: 3.6 },
    { x: 0.5, y: 0.5, s: 2.4 },
    { x: 0.55, y: 0.53, s: 2.3 },
    { x: 0.314, y: 0.474, s: 5.4, e: 'power2.out' },
    { x: 0.55, y: 0.43, s: 2.6 },
    { x: 0.5, y: 0.55, s: 2 },
];

const SCENES = [
    {
        title: 'A View That Takes Your Breath Away.',
        text: "Step outside and let the world slow down. Take in beautiful open views, feel the gentle breeze and discover a little corner of peace you'll look forward to coming home to every day.",
    },
    {
        title: 'Where Every Moment Brings You Closer.',
        text: "From family conversations and children's laughter to lazy Sunday afternoons, this is where everyone comes together. A space made for sharing stories, making memories and growing closer every day.",
    },
    {
        title: 'Where Every Meal Feels Like a Celebration.',
        text: 'Imagine the aroma of your favourite home-cooked meals, children waiting eagerly at the table and everyone gathering for one more serving. Here, even the simplest meals become the sweetest memories.',
    },
    {
        title: 'Where Comfort Feels Like a Warm Embrace.',
        text: 'After a long day, come back to a space that feels entirely yours. Sink into soft comfort, leave the world behind and enjoy the peaceful moments that make every day feel complete.',
    },
    {
        title: 'Sometimes, Happiness Is Just One Sip Away.',
        text: 'Your morning tea, a gentle breeze and a few quiet moments with yourself. Sometimes, the greatest joys are the simplest ones. Discover your favourite little escape, right at home.',
    },
    {
        title: 'More Than a Home. A Life to Celebrate.',
        text: 'Spend sunny afternoons by the pool, enjoy conversations over coffee and make the most of beautiful moments with the people you love. Because the best part of coming home is everything waiting for you beyond your doorstep.',
    },
];

const DOOR = { left: 435, top: 232, width: 180, height: 428 };
const SHADOW = '[text-shadow:0_2px_22px_rgba(0,0,0,.65)]';
const EASE = [0.22, 1, 0.36, 1];
const box = {
    hide: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
    show: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};
const fade = {
    hide: { opacity: 0, y: 26, transition: { duration: 0.3 } },
    show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE } },
};
const line = {
    hide: { scaleX: 0, transition: { duration: 0.3 } },
    show: { scaleX: 1, transition: { duration: 1.2, ease: EASE } },
};
const words = { hide: {}, show: { transition: { staggerChildren: 0.03 } } };
const word = {
    hide: { y: '115%', transition: { duration: 0.3 } },
    show: { y: 0, transition: { duration: 1, ease: EASE } },
};

function Words({ text }) {
    return text.split(' ').map((w, i) => (
        <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[.14em] align-bottom">
                <motion.span variants={word} className="inline-block">{w}</motion.span>
            </span>{' '}
        </Fragment>
    ));
}

export default function Page() {
    const root = useRef(null);
    const [introOn, setIntroOn] = useState(true);
    const [capOn, setCapOn] = useState(-1);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

        const tour = root.current?.querySelector('#tour');
        const stage = tour?.querySelector('.stage');
        if (!tour || !stage) return;

        const fit = () => stage.style.setProperty('--c', Math.max(stage.clientWidth / W, stage.clientHeight / H));
        fit();
        stage.setAttribute('data-ready', '1');
        // Re-fit whenever the stage size changes (first layout, phone address bar, rotation)
        const ro = new ResizeObserver(fit);
        ro.observe(stage);
        window.addEventListener('resize', fit);

        const lenis = new Lenis({ duration: 1.3, smoothWheel: true });
        lenis.on('scroll', ScrollTrigger.update);
        const tick = (t) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const ctx = gsap.context(() => {
            const select = gsap.utils.selector(tour);
            const sc = select('.sc');
            const z = select('.z');
            const caps = select('.cap');
            const intro = select('.intro');
            if (sc.length !== 7 || z.length !== 7 || caps.length !== 6 || !intro.length) return;

            gsap.set(sc, { autoAlpha: 0, scale: 1, zIndex: 0 });
            gsap.set(sc[0], { autoAlpha: 1, zIndex: 1 });
            gsap.set(z, { x: 0, y: 0, scale: 1 });
            gsap.set(caps, { autoAlpha: 0, y: 20 });
            gsap.set(intro, { autoAlpha: 1, y: 0 });
            gsap.set('.lf', { rotationY: 0, transformPerspective: 1400 });

            const tl = gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: { trigger: tour, start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true },
            });

            tl.to({}, { duration: 1.2 });
            const introEnd = tl.duration();
            tl.to(intro, { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power2.out' });

            const cs = [];
            const ce = [];

            T.forEach((t, i) => {
                const fx = t.x * W;
                const fy = t.y * H;
                const s = tl.duration();

                gsap.set(z[i], { transformOrigin: `${fx}px ${fy}px` });

                tl.to(z[i], { scale: t.s, x: W / 2 - fx, y: H / 2 - fy, duration: 1.1, ease: t.e || 'power2.inOut' }, s);
                tl.set(sc[i + 1], { zIndex: i + 2 }, s + 0.4);
                tl.to(sc[i + 1], { autoAlpha: 1, duration: 0.6, ease: 'power1.inOut' }, s + 0.5);
                tl.to(sc[i], { autoAlpha: 0, duration: 0.2 }, s + 1.1);
                tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, s + 1.0);
                cs[i] = s + 1.0;

                if (i === 3) tl.to('.lf', { rotationY: 105, duration: 0.8, ease: 'power2.inOut' }, s + 0.1);

                tl.to({}, { duration: 1.6 });
                ce[i] = i < 5 ? tl.duration() : Infinity;
                if (i < 5) tl.to(caps[i], { autoAlpha: 0, y: -20, duration: 0.35, ease: 'power2.in' });
            });

            tl.to({}, { duration: 1.6 });

            // Tell React which text block is on screen, so Framer Motion can animate it in and out.
            const last = { i: true, c: -1 };
            tl.eventCallback('onUpdate', () => {
                const time = tl.time();
                const ni = time < introEnd;
                let nc = -1;
                for (let k = 0; k < 6; k++) if (time >= cs[k] && time < ce[k]) nc = k;
                if (ni !== last.i) { last.i = ni; setIntroOn(ni); }
                if (nc !== last.c) { last.c = nc; setCapOn(nc); }
            });

            ScrollTrigger.refresh();
        }, root);

        return () => {
            ro.disconnect();
            window.removeEventListener('resize', fit);
            gsap.ticker.remove(tick);
            lenis.destroy();
            ctx.revert();
        };
    }, []);

    const doorBox = { left: DOOR.left, top: DOOR.top, width: DOOR.width, height: DOOR.height };

    return (
        <main ref={root} className={`${sans.className} min-h-screen bg-[#0d1117]`}>
            <section id="tour" className="relative h-[1100vh]">
                <div className="stage sticky top-0 h-screen w-full overflow-hidden bg-[#0d1117] opacity-0 transition-opacity duration-700 data-[ready]:opacity-100 supports-[height:100lvh]:h-[100lvh]">
                    {IMGS.map((src, i) => (
                        <div
                            key={src}
                            className="sc absolute inset-0 overflow-hidden"
                            style={{ visibility: i === 0 ? 'visible' : 'hidden', opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 1 : 0 }}
                        >
                            <div
                                className="absolute left-1/2 top-1/2 -ml-[836px] -mt-[470px] h-[941px] w-[1672px]"
                                style={{ transform: 'scale(var(--c,1))', transformOrigin: 'center center' }}
                            >
                                <div className="z absolute left-0 top-0 h-[941px] w-[1672px] will-change-transform">
                                    <img
                                        src={src}
                                        alt=""
                                        draggable="false"
                                        className={`absolute left-0 top-0 block h-[941px] w-[1672px] max-w-none select-none ${i >= 5 ? 'brightness-75 contrast-105' : ''}`}
                                    />
                                    {i >= 5 && <div className="pointer-events-none absolute inset-0 bg-[#080c14]/40" />}
                                    {i === 3 && (
                                        <>
                                            <div className="absolute" style={{ ...doorBox, background: `url(${IMGS[4]}) center/cover` }} />
                                            <div
                                                className="lf absolute"
                                                style={{
                                                    ...doorBox,
                                                    background: `url(${IMGS[3]}) -${DOOR.left}px -${DOOR.top}px/${W}px ${H}px`,
                                                    transformOrigin: '0 50%',
                                                    backfaceVisibility: 'hidden',
                                                    transformStyle: 'preserve-3d',
                                                }}
                                            />
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(rgba(8,12,20,.52),rgba(8,12,20,.42)_45%,rgba(8,12,20,.60))]" />

                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: EASE }}
                        className={`absolute left-[5vw] top-[28px] z-30 flex items-center gap-3 text-[#FFFFFF] ${SHADOW}`}
                    >
                        <img src={logo.src} alt="Swaraj Realty" draggable="false" className="block h-auto w-[38px] brightness-0 invert md:w-[44px]" />
                        <div className={`${serif.className} leading-none`}>
                            <div className="text-[24px] font-semibold tracking-[.12em] md:text-[28px]">SWARAJ</div>
                            <div className={`${sans.className} mt-1.5 text-[9px] font-medium tracking-[.5em]`}>REALTY</div>
                        </div>
                    </motion.div>

                    {/* First screen: GSAP fades the wrapper, Framer Motion animates the text inside */}
                    <div className={`intro absolute inset-0 z-[8] flex items-center justify-center px-6 text-center text-[#FFFFFF] ${SHADOW}`}>
                        <motion.div className="max-w-[750px]" variants={box} initial="hide" animate={introOn ? 'show' : 'hide'}>
                            <motion.p variants={fade} className="mb-5 text-[10px] font-medium uppercase tracking-[.4em] md:text-xs">
                                WELCOME TO SWARAJ RESIDENCES
                            </motion.p>

                            <motion.h1 variants={words} className={`${serif.className} text-[clamp(48px,7vw,94px)] font-medium leading-[.98]`}>
                                <Words text="Come In." />
                                <br />
                                <Words text="Your Story Begins Here." />
                            </motion.h1>

                            <motion.p variants={fade} className="mx-auto mt-6 max-w-[550px] text-sm leading-7 md:text-base">
                                Some places are more than just homes. They&apos;re where beautiful mornings begin, laughter fills every corner and life&apos;s little moments become unforgettable. Come, let us show you around.
                            </motion.p>

                            <motion.div variants={fade} className="mt-9 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[.3em]">
                                <span className="h-px w-9 bg-[#FFFFFF]/70" />
                                Scroll to explore
                                <span className="h-px w-9 bg-[#FFFFFF]/70" />
                            </motion.div>

                            <motion.div
                                variants={fade}
                                className="mx-auto mt-5 h-10 w-px bg-[#FFFFFF]/70"
                            />
                        </motion.div>
                    </div>

                    {/* Scene text: GSAP fades each wrapper, Framer Motion staggers the words and lines inside */}
                    <div className="pointer-events-none absolute inset-0 z-[10] flex items-center justify-center px-6 text-center text-[#FFFFFF]">
                        {SCENES.map((scene, i) => (
                            <div key={scene.title} className={`cap absolute w-full max-w-[800px] px-5 ${SHADOW}`}>
                                <motion.div variants={box} initial="hide" animate={capOn === i ? 'show' : 'hide'}>
                                    <motion.p variants={fade} className="mb-6 text-[10px] font-medium uppercase tracking-[.4em] md:text-xs">
                                        SWARAJ RESIDENCES
                                    </motion.p>
                                    <motion.div variants={line} className="mx-auto mb-6 h-px w-12 origin-center bg-[#FFFFFF]/70" />
                                    <motion.h2 variants={words} className={`${serif.className} text-[clamp(38px,6vw,76px)] font-medium leading-[1.08]`}>
                                        <Words text={scene.title} />
                                    </motion.h2>
                                    <motion.p variants={fade} className="mx-auto mt-6 max-w-[550px] text-sm leading-7 md:text-base md:leading-8">
                                        {scene.text}
                                    </motion.p>
                                    <motion.p variants={fade} className="mt-10 text-[10px] tracking-[.35em]">
                                        0{i + 2} / 07
                                    </motion.p>
                                </motion.div>
                            </div>
                        ))}
                    </div>

                    <div className="pointer-events-none absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-[#FFFFFF]">
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-[9px] uppercase tracking-[.35em]">Explore Swaraj</span>
                            <motion.div
                                className="h-8 w-px origin-top bg-[#FFFFFF]/60"
                                animate={{ scaleY: [0.2, 1, 0.2] }}
                                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <FeaturedResidences />
        </main>
    );
}