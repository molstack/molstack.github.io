const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./chunks/_virtual_auto-entry.js","./chunks/preload-helper.js","./preload-helper-c-ZLix4i.css"])))=>i.map(i=>d[i]);
import{o as e,r as t,s as n,t as r}from"./chunks/preload-helper.js";import{c as i,f as a,l as o,m as s,n as c,o as l,p as u,s as d,t as f}from"./chunks/gsap.js";import"./chunks/refund-banner.js";import"./chunks/back-to-top.js";var p=({badge:t,title:n,description:r,children:i})=>e(`header`,{"data-component":`pricing-hero`,id:`mkl-pricing-hero`,className:`mkl:relative mkl:isolate mkl:overflow-hidden mkl:border-b mkl:border-white/[0.06] mkl:pt-14`,children:[e(`div`,{"aria-hidden":`true`,className:`mkl:pointer-events-none mkl:absolute mkl:inset-0 mkl:-z-10`,children:[e(`div`,{className:`mkl:absolute mkl:inset-0 mkl:bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] mkl:bg-[size:56px_56px] mkl:[mask-image:radial-gradient(ellipse_75%_90%_at_50%_30%,#000_25%,transparent_80%)]`}),e(`div`,{className:`mkl:absolute mkl:inset-0 mkl:bg-[radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,40%),rgba(34,240,255,.10),transparent_65%)]`}),e(`div`,{className:`mkl:absolute mkl:-left-40 mkl:top-0 mkl:size-[420px] mkl:rounded-full mkl:bg-neon-violet/20 mkl:blur-[130px]`}),e(`div`,{className:`mkl:absolute mkl:-right-32 mkl:top-10 mkl:size-[380px] mkl:rounded-full mkl:bg-neon-pink/15 mkl:blur-[130px]`}),e(`div`,{className:`mkl:absolute mkl:inset-x-0 mkl:bottom-0 mkl:h-px mkl:bg-linear-to-r mkl:from-transparent mkl:via-neon-cyan/50 mkl:to-transparent`})]}),e(`div`,{className:`mkl:mx-auto mkl:w-full mkl:max-w-[1240px] mkl:px-6 mkl:py-14 mkl:sm:py-16`,children:[t?e(`p`,{"data-hero-in":!0,className:`mkl:mb-4 mkl:inline-flex mkl:items-center mkl:gap-2 mkl:rounded-full mkl:border mkl:border-neon-cyan/25 mkl:bg-neon-cyan/[0.06] mkl:px-3 mkl:py-1 mkl:font-mono mkl:text-[11px] mkl:uppercase mkl:tracking-[.22em] mkl:text-neon-cyan`,children:[e(`span`,{className:`mkl:size-1.5 mkl:animate-pulse-dot mkl:rounded-full mkl:bg-neon-cyan`}),t]}):null,n?e(`h1`,{"data-hero-in":!0,className:`mkl:text-[clamp(2.1rem,4.6vw,3.6rem)] mkl:font-extrabold mkl:leading-[1.05] mkl:tracking-tight mkl:text-white`,children:n}):null,r?e(`p`,{"data-hero-in":!0,className:`mkl:mt-4 mkl:max-w-xl mkl:text-[15px] mkl:leading-relaxed mkl:text-zinc-400`,children:r}):null,i]})]}),m={name:`pricing-hero`,version:`1.0.0`,type:`component`,description:`Hero section for pricing page with entrance animation and ambient pointer glow.`,dependencies:{gsap:`^3.15.1`}},h=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;function g(e){if(!e)return;let t=h(),n=[];if(!t&&window.matchMedia(`(pointer: fine)`).matches){let t=t=>{let n=e.getBoundingClientRect();e.style.setProperty(`--mx`,t.clientX-n.left+`px`),e.style.setProperty(`--my`,t.clientY-n.top+`px`)};e.addEventListener(`pointermove`,t),n.push(()=>e.removeEventListener(`pointermove`,t))}let r=e.querySelectorAll(`[data-hero-in]`);return!t&&r.length&&f.from(r,{opacity:0,y:22,duration:.8,stagger:.09,ease:`power3.out`,clearProps:`opacity,transform`}),()=>{n.forEach(e=>e()),f.killTweensOf(r)}}t(m.name,p,g);function _(t,r){let i=t.match(/^(From\s+)(.+)$/);return e(n,{children:[i?e(`span`,{className:`mkl:text-[10px] mkl:font-medium mkl:uppercase mkl:tracking-[.14em] mkl:text-zinc-500 sm:mkl:text-xs`,children:i[1]}):null,e(`span`,{className:r||``,children:i?i[2]:t})]})}function v(t=[]){return e(`ul`,{className:`mkl:space-y-2.5 sm:mkl:space-y-3`,children:t.map(t=>e(`li`,{className:`mkl:flex mkl:gap-2 mkl:text-xs mkl:leading-5 mkl:text-zinc-300 sm:mkl:text-sm sm:mkl:leading-6`,children:[e(`span`,{"aria-hidden":`true`,className:`mkl:mt-0.5 mkl:shrink-0 mkl:text-neon-cyan`,children:`✓`}),e(`span`,{className:`mkl:break-words`,children:t})]},t))})}var y=({heading:t=`Feature Comparison`,includedLabel:n=`// What's included`,compareLabel:r=`// Compare the details`,products:i,rows:a})=>{let o=`mkl-pricing-grid`;return e(`section`,{"data-component":`pricing-table`,"data-pricing-table":!0,className:`mkl:relative mkl:mx-auto mkl:w-full mkl:max-w-[1240px] mkl:px-6 sm:mkl:px-6 lg:mkl:px-12 mkl:mb-10`,children:[e(`div`,{className:`mkl:relative mkl:mx-auto mkl:w-full mkl:h-[70px] mkl:overflow-hidden mkl:max-w-[1240px] mkl:px-6`,children:e(`div`,{className:`mkl-pricing-table__intro`,children:[e(`canvas`,{className:`mkl-pricing-table__ocean`,"aria-hidden":`true`}),e(`div`,{className:`mkl-pricing-table__intro-content`,children:e(`h2`,{className:`mkl:text-2xl mkl:font-semibold mkl:tracking-tight mkl:text-white md:mkl:text-3xl`,children:t})})]})}),e(`div`,{className:`mkl:overflow-hidden mkl:rounded-2xl mkl:border mkl:border-white/10 mkl:bg-white/[.02]`,children:[e(`div`,{className:`mkl:grid ${o} mkl:border-b mkl:border-white/10`,children:i.map((t,n)=>e(`div`,{className:`mkl:flex mkl:flex-col mkl:p-4 sm:mkl:p-5 md:mkl:p-6 ${n>0?`mkl:border-t sm:mkl:border-t-0 sm:mkl:border-l mkl:border-white/10`:``} ${t.featured?`mkl:bg-neon-cyan/[.06] mkl:shadow-[inset_0_2px_0_0_var(--color-neon-cyan,rgba(34,211,238,0.8))]`:``}`,children:[e(`div`,{className:`mkl:mb-3`,children:e(`span`,{className:`mkl:inline-flex mkl:w-fit mkl:rounded-full mkl:border mkl:px-3 mkl:py-1 mkl:text-[10px] mkl:font-semibold mkl:uppercase mkl:tracking-wider ${t.featured?`mkl:border-neon-cyan/30 mkl:bg-neon-cyan/10 mkl:text-neon-cyan`:`mkl:border-white/10 mkl:bg-white/[.03] mkl:text-zinc-400`}`,children:t.badge})}),e(`h3`,{className:`mkl:text-base mkl:font-semibold mkl:leading-snug mkl:text-white md:mkl:text-lg`,children:t.titleGradient?e(`span`,{className:t.titleGradient,children:t.title}):t.title}),e(`p`,{className:`mkl:mt-2 mkl:min-h-12 mkl:text-sm mkl:leading-6 mkl:text-zinc-400`,children:t.description}),e(`div`,{className:`mkl:mt-5 mkl:flex mkl:flex-wrap mkl:items-baseline mkl:gap-2 mkl:text-3xl mkl:font-semibold mkl:tracking-tight mkl:text-white md:mkl:text-4xl`,children:_(t.price||``,t.priceGradient)}),e(`p`,{className:`mkl:mt-1 mkl:text-xs mkl:leading-5 mkl:text-zinc-500`,children:t.priceNote}),t.action?e(`a`,{href:t.actionHref,className:`mkl:mt-6 mkl:inline-flex mkl:min-h-11 mkl:w-full mkl:items-center mkl:justify-center mkl:rounded-lg mkl:px-4 mkl:py-2 mkl:text-center mkl:text-sm mkl:font-semibold mkl:transition-colors ${t.featured?`mkl:bg-neon-cyan mkl:text-ink-950 mkl:hover:bg-white`:`mkl:border mkl:border-white/15 mkl:text-white mkl:hover:border-neon-cyan/50 mkl:hover:text-neon-cyan`}`,children:t.action}):null]},t.key))}),e(`div`,{className:`mkl:border-b mkl:border-white/10 mkl:bg-white/[.035] mkl:px-4 mkl:py-3 sm:mkl:px-6`,children:e(`p`,{className:`mkl:text-xs mkl:font-semibold mkl:uppercase mkl:tracking-[.2em] mkl:text-neon-cyan`,children:n})}),e(`div`,{className:`mkl:grid ${o} mkl:border-b mkl:border-white/10`,children:i.map((t,n)=>e(`div`,{className:`mkl:p-4 sm:mkl:p-5 md:mkl:p-6 ${n>0?`mkl:border-t sm:mkl:border-t-0 sm:mkl:border-l mkl:border-t-0`:``} ${t.featured?`mkl:bg-neon-cyan/[.04]`:``}`,children:v(t.features)},`${t.key}-features`))}),e(`div`,{className:`mkl:border-b mkl:border-white/10 mkl:bg-white/[.035] mkl:px-4 mkl:py-3 sm:mkl:px-6`,children:e(`p`,{className:`mkl:text-xs mkl:font-semibold mkl:uppercase mkl:tracking-[.2em] mkl:text-neon-cyan`,children:r})}),a.map((t,n)=>e(`div`,{className:`mkl:grid ${o} ${n<a.length-1?`mkl:border-b mkl:border-white/10`:``}`,children:i.map((n,r)=>{let i=t[n.key];return e(`div`,{className:`mkl:p-4 sm:mkl:p-5 md:mkl:p-6 ${r>0?`mkl:border-t sm:mkl:border-t-0 sm:mkl:border-l mkl:border-t-0`:``} ${n.featured?`mkl:bg-neon-cyan/[.04]`:``}`,children:[e(`div`,{className:`mkl:mb-1 mkl:text-[10px] mkl:font-semibold mkl:uppercase mkl:tracking-wider mkl:text-zinc-500 sm:mkl:text-xs`,children:t.label}),e(`div`,{className:`mkl:break-words mkl:text-xs mkl:leading-5 sm:mkl:text-sm sm:mkl:leading-6 ${i.muted?`mkl:text-zinc-600`:`mkl:text-zinc-300`}`,children:i.highlight?e(`span`,{className:`mkl:font-semibold ${i.highlight}`,children:i.text}):i.text})]},`${t.label}-${n.key}`)})},t.label))]})]})},b={name:`pricing-table`,version:`1.0.0`,type:`component`,description:`Responsive pricing comparison for free HTML templates, premium HTML templates, and premium WordPress themes.`},x=`
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`,S=`
    precision highp float;
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float ellipse(vec2 p, vec2 center, vec2 radius) {
        vec2 q = (p - center) / radius;
        return length(q);
    }

    float softLine(float distanceToLine, float width) {
        return exp(-pow(distanceToLine / width, 2.0));
    }

    float jellyfish(vec2 p, vec2 origin, float scale, float phase, float sway) {
        float t = uTime;
        vec2 q = (p - origin) / scale;
        q.x += sin(t * 0.42 + phase) * sway;
        q.y += sin(t * 0.72 + phase) * 0.035;

        // Rounded, softly domed bell with a luminous lower rim.
        float bellD = ellipse(q, vec2(0.0, 0.10), vec2(0.19, 0.145));
        float bell = 1.0 - smoothstep(0.90, 1.12, bellD);
        float rim = softLine(bellD - 1.0, 0.055) * smoothstep(-0.02, 0.16, q.y);
        float crown = exp(-pow((q.x / 0.12), 2.0)) * exp(-pow((q.y - 0.18) / 0.035, 2.0));

        float tentacles = 0.0;
        for (int i = 0; i < 5; i++) {
            float fi = float(i) - 2.0;
            float startX = fi * 0.055;
            float lengthFactor = 0.72 + 0.12 * sin(phase + float(i) * 1.7);
            float y = q.y + 0.04;
            float progress = clamp(-y / lengthFactor, 0.0, 1.0);
            float curve = startX + 0.025 * sin(progress * 5.2 + t * 0.9 + phase + float(i)) * progress
                                + 0.012 * sin(progress * 10.0 - t * 0.55 + float(i) * 2.0) * progress;
            float line = abs(q.x - curve);
            float tentacleMask = smoothstep(0.0, 0.08, -y) * (1.0 - smoothstep(lengthFactor - 0.08, lengthFactor, -y));
            tentacles += softLine(line, 0.009 - progress * 0.003) * tentacleMask * (0.75 + 0.25 * sin(progress * 8.0 + phase));
        }

        return bell * 0.82 + rim * 0.9 + crown * 0.25 + tentacles * 0.42;
    }

    float ripple(vec2 p, vec2 center, float phase, float stretch) {
        vec2 q = (p - center) * vec2(1.0, stretch);
        float d = length(q);
        float radius = mod(uTime * 0.105 + phase, 0.72);
        float ringA = softLine(d - radius, 0.006);
        float ringB = softLine(d - max(0.0, radius - 0.12), 0.004) * 0.45;
        return (ringA + ringB) * (1.0 - smoothstep(0.48, 0.72, radius));
    }

    void main() {
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y - 0.5);
        float t = uTime;

        float j1 = jellyfish(p, vec2(-0.34 + sin(t * 0.16) * 0.055, 0.08 + sin(t * 0.28) * 0.045), 0.82, 0.4, 0.035);
        float j2 = jellyfish(p, vec2(0.02 + sin(t * 0.13 + 2.0) * 0.07, -0.015 + cos(t * 0.22) * 0.035), 0.58, 2.2, 0.045);
        float j3 = jellyfish(p, vec2(0.36 + cos(t * 0.15 + 1.0) * 0.06, 0.13 + sin(t * 0.19 + 1.0) * 0.04), 0.72, 4.1, 0.03);
        float j4 = jellyfish(p, vec2(-0.02 + cos(t * 0.12 + 3.0) * 0.05, 0.29 + sin(t * 0.17) * 0.025), 0.34, 5.4, 0.04);

        float ripples = ripple(p, vec2(-0.32, -0.12), 0.08, 0.52)
                      + ripple(p, vec2(0.30, -0.16), 0.36, 0.48)
                      + ripple(p, vec2(0.02, 0.02), 0.58, 0.58);

        float caustics = 0.5 + 0.5 * sin(p.x * 8.0 + sin(p.y * 7.0 + t * 0.22) * 1.8 - t * 0.28);
        float haze = exp(-abs(p.y) * 3.8) * (0.035 + caustics * 0.025);
        float creatures = j1 * 0.82 + j2 * 0.72 + j3 * 0.78 + j4 * 0.5;

        vec3 coral = vec3(1.0, 0.34, 0.48);
        vec3 pink = vec3(0.95, 0.40, 0.76);
        vec3 aqua = vec3(0.22, 0.82, 0.92);
        vec3 creatureColor = mix(coral, pink, smoothstep(-0.35, 0.35, p.x));
        vec3 color = creatureColor * creatures * 0.62
                   + aqua * (ripples * 0.16 + haze * 0.55)
                   + vec3(0.35, 0.22, 0.65) * creatures * 0.16;

        float fadeX = 1.0 - smoothstep(aspect * 0.34, aspect * 0.54, abs(p.x));
        float fadeY = 1.0 - smoothstep(0.27, 0.52, abs(p.y));
        float fade = fadeX * fadeY;
        float alpha = clamp((creatures * 0.34 + ripples * 0.12 + haze * 0.7) * fade, 0.0, 0.68);
        gl_FragColor = vec4(color, alpha);
    }
`;function C(e){if(!e||!e.hasAttribute(`data-pricing-table`))return;let t=e.querySelector(`.mkl-pricing-table__ocean`),n=t?.parentElement;if(!t||!n)return;let r;try{r=new c({canvas:t,alpha:!0,antialias:!1,powerPreference:`low-power`})}catch{n.classList.add(`mkl-pricing-table__intro--fallback`);return}r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.setClearColor(0,0);let f=new a,p=new i(-1,1,1,-1,0,1),m={uTime:{value:0},uResolution:{value:new s(1,1)}},h=new u({uniforms:m,vertexShader:x,fragmentShader:S,transparent:!0,depthWrite:!1,blending:2}),g=new o(2,2);f.add(new d(g,h));let _=()=>{let e=n.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width)),i=Math.max(1,Math.floor(e.height));r.setSize(t,i,!1),m.uResolution.value.set(t,i)},v=new ResizeObserver(_);v.observe(n),_();let y=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,b=new l,C=0,w=!0,T=new IntersectionObserver(([e])=>{w=e.isIntersecting});T.observe(n);let E=()=>{w&&(m.uTime.value=y?0:b.getElapsedTime(),r.render(f,p)),y||(C=requestAnimationFrame(E))};return E(),()=>{cancelAnimationFrame(C),v.disconnect(),T.disconnect(),g.dispose(),h.dispose(),r.dispose()}}t(b.name,y,C),r(()=>import(`./chunks/_virtual_auto-entry.js`),__vite__mapDeps([0,1,2]),import.meta.url);