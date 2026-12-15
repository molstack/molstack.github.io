import{o as e,r as t,s as n}from"./preload-helper.js";import{c as r,f as i,l as a,m as o,n as s,o as c,p as l,s as u}from"./gsap.js";var d={cyan:{dot:`mkl:bg-neon-cyan`,title:`mkl:text-zinc-300`,body:`mkl:text-zinc-500`},pink:{dot:`mkl:bg-neon-pink`,title:`mkl:text-neon-pink`,body:`mkl:text-zinc-400`}},f=e(n,{children:[e(`p`,{children:`Live demos are provided for preview and evaluation purposes only. Viewing or interacting with a demo does not grant permission to use, reproduce, redistribute, or commercially exploit the showcased template or its creative work.`}),e(`p`,{children:[e(`strong`,{className:`mkl:text-zinc-300`,children:`Free Templates`}),e(`br`,{}),`Free templates are released under the MIT License.`]}),e(`p`,{children:[e(`strong`,{className:`mkl:text-zinc-300`,children:`Premium Templates`}),e(`br`,{}),`Premium templates are subject to their respective licensing terms, as specified on each product page. A valid purchase grants usage rights according to the applicable license. Please review the product-specific licensing terms before using a Premium template.`]}),e(`p`,{children:[e(`strong`,{className:`mkl:text-zinc-300`,children:`Credits`}),e(`br`,{}),`All photos uploaded to the site are released under Creative Commons - CC0 and do not require attribution.`,e(`br`,{}),`No more hassle trying to figure out whether you can use photos for commercial use and whether you need to provide attribution.`,e(`br`,{}),`(Visite:`,` `,e(`a`,{href:`https://stocksnap.io`,target:`_blank`,rel:`nofollow noopener noreferrer`,className:`mkl:text-neon-cyan mkl:underline mkl:underline-offset-4`,children:`stocksnap`}),`,`,` `,e(`a`,{href:`http://www.gratisography.com`,target:`_blank`,rel:`nofollow noopener noreferrer`,className:`mkl:text-neon-cyan mkl:underline mkl:underline-offset-4`,children:`gratisography`}),`)`,e(`br`,{}),e(`br`,{}),`Part of the image and videos used in the demo are not distributed with the theme.`,e(`br`,{}),`They are all licensed under Creative Commons and credited to their respective creator/owner.`]})]}),p=({title:t=`Demo & Licensing Notice`,content:n=f,tone:r=`cyan`})=>{let i=d[r];return e(`section`,{"data-component":`notice`,className:`mkl:relative mkl:mx-auto mkl:w-full mkl:max-w-[1240px] mkl:px-6 lg:mkl:px-12`,children:e(`div`,{className:`mkl:rounded-2xl mkl:border mkl:border-white/10 mkl:bg-white/[.02] mkl:p-6 md:mkl:p-8`,children:[e(`div`,{className:`mkl:mb-5 mkl:flex mkl:items-center mkl:gap-3`,children:[e(`span`,{className:`mkl:h-1.5 mkl:w-1.5 mkl:rounded-full ${i.dot}`}),e(`h2`,{className:`mkl:text-sm mkl:font-semibold mkl:uppercase mkl:tracking-[.15em] ${i.title}`,children:t})]}),e(`div`,{className:`mkl:max-w-3xl mkl:space-y-4 mkl:text-sm mkl:leading-7 ${i.body}`,children:typeof n==`string`?e(`p`,{children:n}):Array.isArray(n)?n.map((t,n)=>e(`p`,{children:t},n)):n})]})})},m={name:`notice`,version:`1.0.0`,type:`component`,description:`Notice.`};function h(e){if(e!==null)return()=>{}}t(m.name,p,h);var g=({eyebrow:t=`SHOP WITH CONFIDENCE`,title:n=`14-Day Money-Back Guarantee`,description:r=`Try your Makelier purchase with confidence. If it is not right for you, request a refund within 14 days of purchase.`,note:i=`Applies to purchases made directly through Dodo Payments. Purchases through third-party marketplaces follow their own refund policies.`})=>e(`section`,{"data-component":`refund-banner`,"data-refund-banner":!0,className:`mkl-refund-banner mkl:relative mkl:mx-auto mkl:w-full mkl:max-w-[1240px] mkl:px-6 mkl:py-10 lg:mkl:px-12`,"aria-labelledby":`mkl-refund-title`,children:e(`div`,{className:`mkl-refund-banner__surface`,children:[e(`canvas`,{className:`mkl-refund-banner__shader`,"aria-hidden":`true`}),e(`div`,{className:`mkl-refund-banner__content`,children:[e(`span`,{className:`mkl-refund-banner__eyebrow`,children:[e(`span`,{className:`mkl-refund-banner__dot`}),t]}),e(`h2`,{className:`mkl-refund-title`,id:`mkl-refund-title`,children:[e(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`40`,height:`40`,viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,children:[e(`circle`,{cx:`12`,cy:`12`,r:`10`,fill:`#22C55E`}),e(`path`,{d:`M7.5 12.2L10.5 15.2L16.8 8.8`,stroke:`#FFFFFF`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`})]}),n]}),e(`p`,{className:`mkl-refund-banner__description`,children:r}),e(`p`,{className:`mkl-refund-banner__note`,children:i}),e(`a`,{href:`./terms.html#refunds`,className:`mkl-refund-banner__link`,children:[`Read our refund policy `,e(`span`,{"aria-hidden":`true`,children:`↗`})]})]})]})}),_={name:`refund-banner`,version:`1.0.0`,type:`component`,description:`Animated 14-day refund policy banner with a Three.js shader background.`,dependencies:{three:`^0.180.0`}},v=`
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`,y=`
    precision highp float;
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
        );
    }

    void main() {
        vec2 uv = vUv;
        vec2 p = (uv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
        float t = uTime * 0.22;

        float n1 = noise(p * 3.0 + vec2(t, -t * 0.7));
        float n2 = noise(p * 6.0 - vec2(t * 0.5, t));
        float fog = smoothstep(0.24, 0.92, n1 * 0.68 + n2 * 0.32);
        fog *= (1.0 - smoothstep(0.12, 0.95, abs(uv.y - 0.5) * 1.45));

        vec2 centerA = vec2(-0.22 + sin(t * 1.7) * 0.06, 0.48);
        vec2 centerB = vec2(0.34 + cos(t * 1.2) * 0.05, 0.56);
        float d1 = length((uv - centerA) * vec2(1.4, 1.0));
        float d2 = length((uv - centerB) * vec2(1.1, 1.0));

        float waveA = sin(d1 * 54.0 - uTime * 1.45 + sin(d1 * 10.0)) * exp(-d1 * 3.4);
        float waveB = sin(d2 * 43.0 - uTime * 1.1) * exp(-d2 * 3.0);
        float ripple = pow(max(0.0, waveA * 0.5 + 0.5), 12.0) * 0.8
                     + pow(max(0.0, waveB * 0.5 + 0.5), 14.0) * 0.65;

        vec3 cyan = vec3(0.12, 0.86, 1.0);
        vec3 violet = vec3(0.48, 0.28, 1.0);
        vec3 color = mix(violet, cyan, smoothstep(-0.4, 0.5, p.x + sin(t) * 0.15));
        float glow = fog * 0.22 + ripple * 0.48;
        float vignette = (1.0 - smoothstep(0.18, 1.15, length((uv - 0.5) * vec2(1.35, 1.0))));
        float alpha = min(0.68, glow * vignette);
        gl_FragColor = vec4(color * (0.55 + glow * 1.8), alpha);
    }
`;function b(e){if(!e)return;let t=e.querySelector(`.mkl-refund-banner__shader`);if(!t)return;let n;try{n=new s({canvas:t,alpha:!0,antialias:!1,powerPreference:`low-power`})}catch{e.classList.add(`mkl-refund-banner--fallback`);return}n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),n.setClearColor(0,0);let d=new i,f=new r(-1,1,1,-1,0,1),p={uTime:{value:0},uResolution:{value:new o(1,1)}},m=new l({uniforms:p,vertexShader:v,fragmentShader:y,transparent:!0,depthWrite:!1,blending:2}),h=new a(2,2);d.add(new u(h,m));let g=()=>{let t=e.getBoundingClientRect(),r=Math.max(1,Math.floor(t.width)),i=Math.max(1,Math.floor(t.height));n.setSize(r,i,!1),p.uResolution.value.set(r,i)},_=new ResizeObserver(g);_.observe(e),g();let b=new c,x=0,S=!0,C=new IntersectionObserver(([e])=>{S=e.isIntersecting});C.observe(e);let w=()=>{S&&(p.uTime.value=b.getElapsedTime(),n.render(d,f)),x=requestAnimationFrame(w)};return x=requestAnimationFrame(w),()=>{cancelAnimationFrame(x),_.disconnect(),C.disconnect(),h.dispose(),m.dispose(),n.dispose()}}t(_.name,g,b);