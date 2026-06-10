import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const spaDir = path.resolve(root, "dist/spa");

const criticalCss = `
<style data-ncr-critical-css>
*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#d8e0ea}html{line-height:1.5;-webkit-text-size-adjust:100%;scroll-behavior:smooth}body{margin:0;background:#f7f9fc;color:#1f2d3d;font-family:"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:20px;line-height:1.78;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}a{color:inherit;text-decoration:inherit}button{font:inherit;cursor:pointer;background:transparent}img{display:block;max-width:100%;height:auto}p,h1,h2,h3,dl,dd{margin:0}strong{font-weight:700}:where(p,span,li,h1,h2,h3,h4,h5,h6,a,button,label,td,th){overflow-wrap:anywhere;word-break:break-word}[hidden]{display:none!important}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}#root>div{display:flex;min-height:100vh;flex-direction:column}.flex{display:flex}.grid{display:grid}.hidden{display:none}.block{display:block}.inline-flex{display:inline-flex}.shrink-0{flex-shrink:0}.flex-col{flex-direction:column}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.text-center{text-align:center}.font-semibold{font-weight:600}.font-bold{font-weight:700}.font-extrabold{font-weight:800}.uppercase{text-transform:uppercase}.fixed{position:fixed}.inset-x-0{left:0;right:0}.bottom-0{bottom:0}.bottom-20{bottom:5rem}.right-4{right:1rem}.z-\[100\]{z-index:100}.z-\[99\]{z-index:99}.translate-y-full{transform:translateY(100%)}.translate-y-2{transform:translateY(.5rem)}.opacity-0{opacity:0}.pointer-events-none{pointer-events:none}.rounded-md{border-radius:6px}.rounded-full{border-radius:9999px}.text-white{color:#fff}.text-navy{color:#0d2848}.text-ink{color:#1f2d3d}.text-subtle{color:#5a6b80}.text-faint{color:#8a9aae}.text-brand{color:#1e54b8}.text-star{color:#fa8a00}.bg-white{background:#fff}.border{border-width:1px}.shadow-site{box-shadow:0 2px 8px rgba(13,40,72,.045)}.shadow-site-md{box-shadow:0 4px 16px rgba(13,40,72,.06)}.shadow-site-blue{box-shadow:0 4px 14px rgba(30,84,184,.18)}header{position:sticky;top:0;z-index:50;border-bottom:1px solid #d8e0ea;background:#fff}header>div{height:56px;max-width:1140px;margin:0 auto;padding:0 16px;display:flex;align-items:center;justify-content:space-between;gap:16px}header a{display:flex;align-items:center;flex-shrink:0}header img{width:150px;max-width:calc(100vw - 88px);object-fit:contain}header button{display:flex;height:36px;width:36px;align-items:center;justify-content:center;border:1px solid #d8e0ea;border-radius:6px;color:#0d2848}header button span{font-size:20px;line-height:1}header nav:not([data-mobile-nav]){display:none}header [data-mobile-nav]{border-top:1px solid #d8e0ea;background:#fff;padding:8px 20px}header [data-mobile-nav] a{display:block;border-bottom:1px solid #e8edf3;padding:12px 0;font-size:17px;font-weight:600;color:#1f2d3d}main{flex:1;padding-bottom:4rem}#top{max-width:1140px;margin:0 auto;padding:14px 20px 0}#top>div{display:flex;flex-direction:column;gap:20px}#top h1{font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:clamp(29px,4.6vw,44px);font-weight:800;line-height:1.1;color:#0d2848}.hero-byline{margin-top:16px;display:flex;align-items:center;gap:10px;border-top:1px solid #e8edf3;border-bottom:1px solid #e8edf3;padding:12px 0}.hero-byline>span{display:block;height:34px;width:34px;flex-shrink:0;overflow:hidden;border-radius:9999px;border:1px solid #d8e0ea}.hero-byline img{height:100%;width:100%;object-fit:cover;object-position:top;transform:scale(1.25)}.hero-byline>div{font-size:15px;line-height:1.25}.hero-byline>div>div:last-child{font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#8a9aae}.hero-body{display:flex;flex-direction:column;gap:20px}.hero-deck{font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:clamp(19px,3vw,24px);font-weight:700;line-height:1.28;color:#0d2848}.hero-intro{font-size:17px;line-height:1.72;color:#1f2d3d}.hero-finding{border:1px solid rgba(30,84,184,.25);border-radius:6px;background:#f0f6fc;padding:16px;box-shadow:0 2px 8px rgba(13,40,72,.045)}.hero-finding>div{font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#1e54b8}.hero-finding>p{margin-top:4px;font-size:17px;line-height:1.65;color:#1f2d3d}#top aside{display:flex;flex-direction:column;border:1px solid #d8e0ea;border-top:3px solid #1e54b8;border-radius:0 0 6px 6px;background:#fff;padding:20px;text-align:center;box-shadow:0 2px 8px rgba(13,40,72,.045)}.pick-badge{display:inline-flex;align-items:center;gap:6px;align-self:center;margin-left:auto;margin-right:auto;border-radius:9999px;background:#5076d9;padding:4px 12px;color:#fff;font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}.pick-title{margin-top:16px;font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:26px;font-weight:800;color:#0d2848}.pick-desc{margin-top:16px;font-size:16px;line-height:1.625;color:#5a6b80}.pick-score{margin:16px 0}.pick-score>div:first-child{font-family:"Source Serif 4",Georgia,"Times New Roman",serif;font-size:48px;font-weight:800;line-height:1;color:#0d2848}.pick-score>div:last-child{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a9aae}.pick-stars>div{display:flex;align-items:center;justify-content:center;gap:2px;font-size:20px;line-height:1;color:#fa8a00}#cta-hero{margin-top:16px;display:block;width:100%;border-radius:6px;background:linear-gradient(#ed7d31,#d96d24);padding:14px 16px;color:#fff;font-size:17px;font-weight:700;box-shadow:0 4px 14px rgba(30,84,184,.18)}.pick-note{margin-top:12px;font-size:14px;color:#5a6b80}footer{margin-top:44px;width:100%;background:#0d1827;color:#c2cedb}footer>div{max-width:1140px;margin:0 auto;padding:0 20px}@supports(content-visibility:auto){main>section:not(#top){content-visibility:auto;contain-intrinsic-size:800px}}@media (max-width:1023.98px){.hero-deck{order:1}.hero-finding{order:2}.hero-intro{order:3}.pick-badge{order:1}.pick-title{order:2}.pick-stars{order:3;margin-top:12px}#cta-hero{order:4}.pick-note{order:5}.pick-score{order:6}.pick-desc{order:7}}@media (min-width:640px){body{font-size:19px}header>div{height:64px;padding:0 24px}#top{padding-left:28px;padding-right:28px;padding-top:20px}#top aside{padding:24px}footer>div{padding-left:28px;padding-right:28px}}@media (min-width:768px){header nav:not([data-mobile-nav]){display:flex;align-items:center;gap:28px}header [data-menu-toggle]{display:none!important}header [data-mobile-nav]{display:none!important}}@media (min-width:1024px){body{font-size:18.5px}header>div{height:72px}header img{width:205px}#top>div{display:grid;grid-template-columns:minmax(0,1.15fr) 310px;column-gap:40px;row-gap:0;align-items:end}.hero-head{grid-column:1;grid-row:1}.hero-body{display:block;grid-column:1;grid-row:2}.hero-deck{margin-top:16px}.hero-intro{margin-top:20px}.hero-finding{margin-top:20px}#top aside{display:block;grid-column:2;grid-row:1/span 2;position:sticky;top:82px;align-self:end}}
</style>`;

const staticUiScript = `
<script data-ncr-static-ui>
(function(){
  var menuButton=document.querySelector('[data-menu-toggle]');
  var menu=document.querySelector('[data-mobile-nav]');
  var menuIcon=document.querySelector('[data-menu-icon]');
  if(menuButton&&menu){
    menuButton.addEventListener('click',function(){
      var expanded=menuButton.getAttribute('aria-expanded')==='true';
      menuButton.setAttribute('aria-expanded',String(!expanded));
      menu.hidden=expanded;
      if(menuIcon) menuIcon.textContent=expanded?'☰':'✕';
    });
    menu.addEventListener('click',function(event){
      if(event.target&&event.target.closest&&event.target.closest('a')){
        menu.hidden=true;
        menuButton.setAttribute('aria-expanded','false');
        if(menuIcon) menuIcon.textContent='☰';
      }
    });
  }
  var sticky=document.querySelector('[data-sticky-cta]');
  var back=document.querySelector('[data-back-to-top]');
  var footer=document.getElementById('site-footer');
  var heroCta=document.getElementById('cta-hero');
  var heroCtaVisible=true;
  var hasObserver=false;
  var ticking=false;
  function footerInView(){
    if(!footer) return false;
    return footer.getBoundingClientRect().top < (window.innerHeight - 40);
  }
  function update(){
    ticking=false;
    // Show the sticky bar whenever the hero CTA is out of the viewport
    // (scrolled past in either direction); hide while it is visible and
    // while the footer is in view. Fallback: scroll threshold at 400px.
    var ctaGone=hasObserver?!heroCtaVisible:window.scrollY>400;
    var show=ctaGone && !footerInView();
    if(sticky){ sticky.classList.toggle('translate-y-full',!show); }
    if(back){
      back.classList.toggle('pointer-events-none',!show);
      back.classList.toggle('translate-y-2',!show);
      back.classList.toggle('opacity-0',!show);
    }
  }
  function requestUpdate(){
    if(!ticking){ ticking=true; window.requestAnimationFrame(update); }
  }
  if('IntersectionObserver' in window && heroCta){
    hasObserver=true;
    new IntersectionObserver(function(entries){
      heroCtaVisible=entries[0].isIntersecting;
      requestUpdate();
    },{threshold:0}).observe(heroCta);
  }
  if(sticky||back){
    update();
    window.addEventListener('scroll',requestUpdate,{passive:true});
    window.addEventListener('resize',requestUpdate,{passive:true});
  }
  if(back){
    back.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  }
})();
</script>`;

function walkHtmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtmlFiles(fullPath));
    if (entry.isFile() && entry.name.endsWith(".html")) out.push(fullPath);
  }
  return out;
}

function optimizeHtml(html) {
  // Remove the production React bundle from prerendered pages. The pages are
  // fully static after prerendering; small inline scripts below handle the only
  // interactions needed for the header menu, sticky CTA, back-to-top, and tracking.
  html = html.replace(/\s*<script type="module" crossorigin src="[^"]*\/assets\/index-[^"]+\.js"><\/script>/, "");
  html = html.replace(/\s*<link rel="modulepreload" crossorigin href="[^"]+">/g, "");

  html = html.replace(
    /<link rel="stylesheet" crossorigin href="([^"]*\/assets\/index-[^"]+\.css)">/,
    (_match, href) => `<script data-ncr-css-loader>
(function(){
  var href=${JSON.stringify(href)};
  function loadCss(){
    if(document.querySelector('link[data-ncr-full-css]')) return;
    var link=document.createElement('link');
    link.rel='stylesheet';
    link.href=href;
    link.crossOrigin='anonymous';
    link.setAttribute('data-ncr-full-css','true');
    document.head.appendChild(link);
  }
  window.addEventListener('load',function(){setTimeout(loadCss,300);},{once:true});
})();
</script>
    <noscript><link rel="stylesheet" crossorigin href="${href}"></noscript>`,
  );

  if (!html.includes("data-ncr-critical-css")) {
    html = html.replace("</head>", `${criticalCss}\n  </head>`);
  }

  if (!html.includes("data-ncr-static-ui")) {
    html = html.replace("</body>", `${staticUiScript}\n  </body>`);
  }

  return html;
}

for (const filePath of walkHtmlFiles(spaDir)) {
  const original = fs.readFileSync(filePath, "utf8");
  const optimized = optimizeHtml(original);
  fs.writeFileSync(filePath, optimized);
  console.log(`optimized ${path.relative(spaDir, filePath)}`);
}
