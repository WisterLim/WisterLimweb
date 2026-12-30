(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const copy={en:{seo:"SEO",carousels:"Carousels",videoEditing:"Video editing",motionGraphics:"Motion Graphics",upcomingLabel:"NEXT COLLECTION",soonTitle:"More work is on the way.",soonDesc:"This section is ready for new work. A detailed case study will appear when the project is ready.",service1Desc:"Responsive websites for coaches, property businesses, agencies, service providers and personal brands.",service4:"Lead Capture & CRM",service4Desc:"Forms, enquiries, lead labels and organized customer records so follow-up is easier.",service5:"Automation & Follow-up",service5Desc:"GoHighLevel and ManyChat workflows, lead alerts, email and SMS follow-up journeys.",service6:"Social Media Carousels",service6Desc:"Educational and promotional graphics, before-and-after stories and branded content.",service7:"Video Editing & Motion",service7Desc:"Short-form reels, talking-head edits, captions, hooks and subtle motion graphics.",service8:"SEO & Website Essentials",service8Desc:"Basic on-page SEO, page metadata, responsive checks and site structure.",service2:"E-commerce & Online Stores",service2Desc:"WooCommerce and Shopify stores for apparel, retail and product-based businesses.",service3:"Landing Pages & Funnels",service3Desc:"Focused pages for campaigns, bookings, enquiries and clear customer journeys.",navWork:'Work',navServices:'Services',navAbout:'About',navFeedback:'Feedback',navContact:"Let's talk ↗",exploreWork:'Explore my work ↗',startProject:'Start a project ↗',basedIn:'BASED IN MALAYSIA · WORKING WORLDWIDE',heroCaption:'A little glimpse of the person behind the work.',workTitle:"Selected work",workIntro:'Thoughtful digital work. Explore each project — hover to see it in motion.',all:'All projects',websites:'Websites',automation:'Automation',servicesTitle:'What I do<span class="accent">.</span>',servicesIntro:'Good design should do more than look good. The details behind the experience matter too.',service1:'Web Design & Development',service1Desc:'Modern, responsive websites built with clarity, usability and personality in mind.',service2:'Landing Pages & Funnels',service2Desc:'Focused pages and journeys that make it easier for visitors to take the next step.',service3:'Lead Capture & Automation',service3Desc:'Practical systems for enquiries, organized leads and timely follow-up.',aboutTitle:'Beyond the screen<span class="accent">.</span>',hello:"HELLO, I'M WISTER",myFocus:'MY FOCUS',focusValue:'Design · Development · Automation',workingStyle:'WORKING STYLE',styleValue:'Independent · Detail-oriented · Collaborative',workTogether:"Have a project in mind? Let's talk ↗",feedbackTitle:'Words from clients<span class="accent">.</span>',feedbackIntro:"Genuine feedback from people I've worked with.",contactTitle:'Have something in mind? <em>Let’s make it happen.</em>',contactIntro:"Tell me a little about your project. I’d love to hear what you're building.",preferDirect:'PREFER A DIRECT MESSAGE?',socialNote:'You can also find me on these channels.',footerTag:'Design with intention. Build with purpose.',backWork:'← Back to all work',overview:'OVERVIEW',projectOverviewTitle:'The project',myRole:'MY ROLE',visitSite:'Visit website ↗',discussProject:'Have a similar project? Get in touch ↗',hoverPreview:'HOVER TO PLAY VIDEO',tapPreview:'Tap to preview',stopPreview:'Close preview',viewProject:'VIEW PROJECT ↗',photoHover:'HOVER TO EXPLORE',photoTap:'TAP TO PLAY / PAUSE',formHeading:"Let’s turn your idea into something real.",formText:"Planning a website, online store or automation? Tell me what you have in mind on Facebook and we can explore the next step.",formNote:"The enquiry form is coming soon. Facebook messages are open.",whatsapp:"Explore your idea with me ↗",noPreview:'VIEW PROJECT ↗',feedbackLabel:'CLIENT FEEDBACK'},zh:{seo:"SEO",carousels:"轮播图设计",videoEditing:"视频剪辑",motionGraphics:"动态图形设计",upcomingLabel:"即将更新",soonTitle:"更多作品即将上线。",soonDesc:"这个分类的页面已经准备好，相关案例完成整理后会在这里展示。",service1Desc:"为教练、地产、服务行业、企业和个人品牌制作响应式网站。",service4:"潜在客户收集与 CRM",service4Desc:"咨询表单、线索标签和客户资料整理，让后续跟进更有效率。",service5:"自动化与后续跟进",service5Desc:"利用 GoHighLevel、ManyChat 配置通知、邮件、短信和私信跟进流程。",service6:"社交媒体轮播图",service6Desc:"教育型、推广型、Before / After 和品牌内容的排版设计。",service7:"视频剪辑与动态设计",service7Desc:"短视频、口播剪辑、字幕、开场 Hook 和轻量动态视觉。",service8:"SEO 与网站基础优化",service8Desc:"基础站内 SEO、页面 Meta 信息、手机适配与网站结构整理。",service2:"电商网站与线上商店",service2Desc:"使用 WooCommerce 和 Shopify 设计服饰、零售和产品类电商网站。",service3:"落地页与营销漏斗",service3Desc:"为推广、预约、客户咨询和用户转化设计清晰的页面路径。",navWork:'作品',navServices:'服务',navAbout:'关于我',navFeedback:'客户评价',navContact:'联系我 ↗',exploreWork:'查看我的作品 ↗',startProject:'讨论项目 ↗',basedIn:'来自马来西亚 · 与全球客户合作',heroCaption:'认识作品背后的我。',workTitle:"精选作品",workIntro:'设计不只有画面，也有体验。鼠标移入或点击预览，看看作品如何运作。',all:'全部项目',websites:'网站设计',automation:'自动化',servicesTitle:'我所做的<span class="accent">.</span>',servicesIntro:'好的设计不应该只停留在外观，访客体验和后续流程同样重要。',service1:'网页设计与开发',service1Desc:'兼顾品牌个性、清晰结构和手机体验的现代网站。',service2:'落地页与营销漏斗',service2Desc:'通过聚焦的页面与用户路径，帮助访客更容易采取下一步行动。',service3:'潜在客户收集与自动化',service3Desc:'从咨询表单、客户资料整理，到后续跟进的实用流程。',aboutTitle:'屏幕之外的我<span class="accent">.</span>',hello:'你好，我是 WISTER',myFocus:'我的专长',focusValue:'设计 · 开发 · 自动化',workingStyle:'工作方式',styleValue:'独立负责 · 注重细节 · 重视沟通',workTogether:'有项目想法？欢迎联系 ↗',feedbackTitle:'来自客户的反馈<span class="accent">.</span>',feedbackIntro:'真实合作中收到的客户反馈。',contactTitle:'有新的想法？<em>一起实现它。</em>',contactIntro:'简单告诉我你的项目方向，我很乐意了解你的需求。',preferDirect:'想直接联系我？',socialNote:'也可以通过这些平台找到我。',footerTag:'用心设计，以目标为导向。',backWork:'← 返回全部作品',overview:'项目简介',projectOverviewTitle:'关于这个项目',myRole:'我的工作',visitSite:'查看网站 ↗',discussProject:'有类似项目？欢迎联系 ↗',hoverPreview:'鼠标悬停播放视频',tapPreview:'点击预览视频',stopPreview:'关闭预览',viewProject:'查看项目 ↗',photoHover:'鼠标移入查看照片',photoTap:'点击播放 / 暂停',formHeading:"把你的想法，做成真正好用的作品。",formText:"无论是网站、电商商店还是自动化流程，都欢迎先到 Facebook 分享你的想法，我们再一起看看怎么实现。",formNote:"咨询表单即将开放 · 目前可通过 Facebook 私讯",whatsapp:"聊聊你的想法能怎么实现 ↗",noPreview:'查看项目 ↗',feedbackLabel:'客户反馈'},zh_tw:{seo:"SEO",carousels:"輪播圖設計",videoEditing:"視頻剪輯",motionGraphics:"動態圖形設計",upcomingLabel:"即將更新",soonTitle:"更多作品即將上線。",soonDesc:"這個分類的頁面已經準備好，相關案例完成整理後會在這裡展示。",service1Desc:"為教練、地產、服務行業、企業和個人品牌製作響應式網站。",service4:"潛在客戶收集與 CRM",service4Desc:"諮詢表單、線索標籤和客戶資料整理，讓後續跟進更有效率。",service5:"自動化與後續跟進",service5Desc:"利用 GoHighLevel、ManyChat 配置通知、郵件、短信和私信跟進流程。",service6:"社交媒體輪播圖",service6Desc:"教育型、推廣型、Before / After 和品牌內容的排版設計。",service7:"視頻剪輯與動態設計",service7Desc:"短視頻、口播剪輯、字幕、開場 Hook 和輕量動態視覺。",service8:"SEO 與網站基礎優化",service8Desc:"基礎站內 SEO、頁面 Meta 信息、手機適配與網站結構整理。",service2:"電商網站與線上商店",service2Desc:"使用 WooCommerce 和 Shopify 設計服飾、零售和產品類電商網站。",service3:"落地頁與營銷漏斗",service3Desc:"為推廣、預約、客戶諮詢和用戶轉化設計清晰的頁面路徑。",navWork:'作品',navServices:'服務',navAbout:'關於我',navFeedback:'客戶評價',navContact:'聯繫我 ↗',exploreWork:'查看我的作品 ↗',startProject:'討論項目 ↗',basedIn:'來自馬來西亞 · 與全球客戶合作',heroCaption:'認識作品背後的我。',workTitle:"精選作品",workIntro:'設計不只有畫面，也有體驗。鼠標移入或點擊預覽，看看作品如何運作。',all:'全部項目',websites:'網站設計',automation:'自動化',servicesTitle:'我所做的<span class="accent">.</span>',servicesIntro:'好的設計不應該只停留在外觀，訪客體驗和後續流程同樣重要。',service1:'網頁設計與開發',service1Desc:'兼顧品牌個性、清晰結構和手機體驗的現代網站。',service2:'落地頁與營銷漏斗',service2Desc:'通過聚焦的頁面與用戶路徑，幫助訪客更容易採取下一步行動。',service3:'潛在客戶收集與自動化',service3Desc:'從諮詢表單、客戶資料整理，到後續跟進的實用流程。',aboutTitle:'屏幕之外的我<span class="accent">.</span>',hello:'你好，我是 WISTER',myFocus:'我的專長',focusValue:'設計 · 開發 · 自動化',workingStyle:'工作方式',styleValue:'獨立負責 · 注重細節 · 重視溝通',workTogether:'有項目想法？歡迎聯繫 ↗',feedbackTitle:'來自客戶的反饋<span class="accent">.</span>',feedbackIntro:'真實合作中收到的客戶反饋。',contactTitle:'有新的想法？<em>一起實現它。</em>',contactIntro:'簡單告訴我你的項目方向，我很樂意瞭解你的需求。',preferDirect:'想直接聯繫我？',socialNote:'也可以通過這些平臺找到我。',footerTag:'用心設計，以目標為導向。',backWork:'← 返回全部作品',overview:'項目簡介',projectOverviewTitle:'關於這個項目',myRole:'我的工作',visitSite:'查看網站 ↗',discussProject:'有類似項目？歡迎聯繫 ↗',hoverPreview:'鼠標懸停播放視頻',tapPreview:'點擊預覽視頻',stopPreview:'關閉預覽',viewProject:'查看項目 ↗',photoHover:'鼠標移入查看照片',photoTap:'點擊播放 / 暫停',formHeading:"把你的想法，做成真正好用的作品。",formText:"無論是網站、電商商店還是自動化流程，都歡迎先到 Facebook 分享你的想法，我們再一起看看怎麼實現。",formNote:"諮詢表單即將開放 · 目前可透過 Facebook 私訊",whatsapp:"聊聊你的想法能怎麼實現 ↗",noPreview:'查看項目 ↗',feedbackLabel:'客戶反饋'}};

/* FAQ Translations - AEO */
Object.assign(copy.en, {
  faqLabel: "GOOD TO KNOW",
  faqTitle: "Frequently asked questions.",
  faqIntro: "Everything you might want to know before we work together.",
  faqQ1: "What services do you offer?",
  faqA1: "I provide website design and development, eCommerce websites, landing pages, sales funnels, CRM integration, business automation, social media carousel design, video editing and technical SEO.",
  faqQ2: "How much does a website cost?",
  faqA2: "Website pricing depends on the project scope, number of pages, functionality and integration requirements. I provide customized quotations based on your business goals and budget.",
  faqQ3: "How long does it take to build a website?",
  faqA3: "Most standard website projects take approximately 3–4 weeks once the required content and materials are ready. More complex projects may require additional time.",
  faqQ4: "Do you work with international clients?",
  faqA4: "Yes. I am based in Malaysia and work remotely with clients worldwide. I can communicate in English, Chinese and Malay.",
  faqQ5: "Which platforms do you work with?",
  faqA5: "I work with WordPress, WooCommerce, Shopify, Framer, Squarespace, GoHighLevel and ManyChat, as well as custom web development solutions. The platform is selected according to your business requirements.",
  faqQ6: "Can you automate my business processes?",
  faqA6: "Yes. I help businesses streamline lead capture, CRM management, customer follow-ups, appointment bookings and repetitive workflows through automation and system integrations.",
  faqQ7: "Do you provide ongoing website maintenance?",
  faqA7: "Yes. Optional website maintenance and ongoing technical support are available, depending on your website, system requirements and preferred support arrangement.",
  faqQ8: "Do you offer SEO services?",
  faqA8: "Yes. I provide on-page SEO, technical SEO, metadata optimization, website performance improvements and content structuring to support search visibility and AI-powered search discovery."
});

Object.assign(copy.zh, {
  faqLabel: "合作前须知",
  faqTitle: "常见问题。",
  faqIntro: "在开始合作之前，你可能想了解这些问题。",
  faqQ1: "你提供哪些服务？",
  faqA1: "我提供网页设计与开发、电商网站、落地页、营销漏斗、CRM 系统整合、业务自动化、社交媒体轮播图设计、视频剪辑及技术 SEO 服务。",
  faqQ2: "制作一个网站需要多少钱？",
  faqA2: "网站费用取决于项目范围、页面数量、功能及系统整合需求。我会根据你的业务目标和预算提供定制报价。",
  faqQ3: "网站开发需要多长时间？",
  faqA3: "在所需文案和素材齐全的情况下，一般网站项目需要约3至4周。较复杂的项目可能需要更长时间。",
  faqQ4: "你接受国际客户的项目吗？",
  faqA4: "是的，我常驻马来西亚，并与全球客户进行远程合作。我可以使用英文、中文及马来文沟通。",
  faqQ5: "你使用哪些网站及自动化平台？",
  faqA5: "我使用 WordPress、WooCommerce、Shopify、Framer、Squarespace、GoHighLevel 和 ManyChat，也提供定制网站开发解决方案。具体平台将根据你的业务需求选择。",
  faqQ6: "你可以帮助我的业务实现自动化吗？",
  faqA6: "可以。我通过自动化及系统整合，帮助企业优化潜在客户收集、CRM 管理、客户跟进、预约及重复性工作流程。",
  faqQ7: "你提供长期网站维护服务吗？",
  faqA7: "是的，我提供可选的网站维护及长期技术支持服务，具体方案根据网站、系统需求及所需支持范围而定。",
  faqQ8: "你提供 SEO 优化服务吗？",
  faqA8: "是的，我提供站内 SEO、技术 SEO、Meta 信息优化、网站性能改善及内容结构优化，帮助提升搜索引擎及 AI 搜索中的可见度。"
});

Object.assign(copy.zh_tw, {
  faqLabel: "合作前須知",
  faqTitle: "常見問題。",
  faqIntro: "在開始合作之前，你可能想了解這些問題。",
  faqQ1: "你提供哪些服務？",
  faqA1: "我提供網頁設計與開發、電商網站、落地頁、行銷漏斗、CRM 系統整合、業務自動化、社群媒體輪播圖設計、影片剪輯及技術 SEO 服務。",
  faqQ2: "製作一個網站需要多少費用？",
  faqA2: "網站費用取決於專案範圍、頁面數量、功能及系統整合需求。我會根據你的業務目標和預算提供客製化報價。",
  faqQ3: "網站開發需要多長時間？",
  faqA3: "在所需文案和素材齊全的情況下，一般網站專案需要約3至4週。較複雜的專案可能需要更長時間。",
  faqQ4: "你接受國際客戶的專案嗎？",
  faqA4: "是的，我常駐馬來西亞，並與全球客戶進行遠端合作。我可以使用英文、中文及馬來文溝通。",
  faqQ5: "你使用哪些網站及自動化平台？",
  faqA5: "我使用 WordPress、WooCommerce、Shopify、Framer、Squarespace、GoHighLevel 和 ManyChat，也提供客製化網站開發解決方案。具體平台將根據你的業務需求選擇。",
  faqQ6: "你可以協助我的業務實現自動化嗎？",
  faqA6: "可以。我透過自動化及系統整合，協助企業優化潛在客戶收集、CRM 管理、客戶跟進、預約及重複性工作流程。",
  faqQ7: "你提供長期網站維護服務嗎？",
  faqA7: "是的，我提供可選的網站維護及長期技術支援服務，具體方案根據網站、系統需求及所需支援範圍而定。",
  faqQ8: "你提供 SEO 優化服務嗎？",
  faqA8: "是的，我提供站內 SEO、技術 SEO、Meta 資訊優化、網站效能改善及內容結構優化，協助提升搜尋引擎及 AI 搜尋中的能見度。"
});
const hantMap={"过":"過","数":"數","咨":"諮","环":"環","经":"經","进":"進","标":"標","实":"實","潜":"潛","询":"詢","么":"麼","话":"話","别":"別","访":"訪","网":"網","续":"續","际":"際","务":"務","业":"業","采":"採","结":"結","创":"創","视":"視","并":"並","条":"條","马":"馬","觉":"覺","质":"質","衔":"銜","发":"發","节":"節","动":"動","针":"針","规":"規","验":"驗","设":"設","营":"營","页":"頁","户":"戶","体":"體","简":"簡","点":"點","频":"頻","识":"識","联":"聯","认":"認","对":"對","层":"層","击":"擊","开":"開","划":"劃","于":"於","从":"從","来":"來","后":"後","与":"與","确":"確","馈":"饋","径":"徑","骤":"驟","统":"統","为":"為","构":"構","细":"細","让":"讓","亚":"亞","计":"計","斗":"鬥","会":"會","复":"復"};
const state={lang:['en','zh','zh_tw'].includes(localStorage.getItem('wister-lang'))?localStorage.getItem('wister-lang'):'en',site:null,projects:[],testimonials:[],filter:'website'};
const value=(obj,key)=>obj?.[key+'_'+state.lang]||(state.lang==='zh_tw'?ccData(obj?.[key+'_zh']):'')||obj?.[key+'_en']||'';
const esc=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(selector,content)=>{let el=$(selector);if(el)el.textContent=content};
function ccData(str){return str?Array.from(str).map(c=>hantMap[c]||c).join(''):''}
function applyLanguage(){document.documentElement.lang=state.lang==='zh_tw'?'zh-TW':state.lang==='zh'?'zh-CN':'en';document.body.classList.toggle('chinese-layout',state.lang!=='en');$$('[data-i18n]').forEach(el=>{const s=copy[state.lang][el.dataset.i18n];if(s!==undefined)el.innerHTML=s});if($('#lang-toggle'))$('#lang-toggle').value=state.lang;

/* Privacy Policy Language Sync */
const privacyLink = $('#privacy-link');

if (privacyLink) {
  const privacyLabels = {
    en: 'Privacy Policy',
    zh: '隐私政策',
    zh_tw: '隱私權政策'
  };

  privacyLink.textContent = privacyLabels[state.lang] || privacyLabels.en;
  privacyLink.href = '/privacy?lang=' + encodeURIComponent(state.lang);
}text('#photo-instruction',copy[state.lang][matchMedia('(hover:none)').matches?'photoTap':'photoHover']);const s=state.site;if(s){text('#hero-kicker',value(s,'hero_kicker'));const title=value(s,'hero_title');const heroTitle=$('#hero-title');if(heroTitle){if(state.lang==='en'&&/\bbeyond\b/i.test(title))heroTitle.innerHTML=esc(title).replace(/\bbeyond\b/i,m=>`<span class="hero-title-accent">${m}</span>`);else heroTitle.textContent=title}text('#hero-description',value(s,'hero_description'));text('#about-custom-title',value(s,'about_title'));text('#about-body',value(s,'about_body'));}renderServiceDetails();if($('#work-grid'))renderProjects();if($('#testimonial-grid'))renderTestimonials();if($('#form-container'))renderForm();if($('#project-detail'))renderDetail()}
function renderHero(){const s=state.site;if(!s)return;const logo=$('#site-logo');if(logo&&s.logo){logo.src=s.logo;logo.hidden=false;$('#logo-text').hidden=true}const img=$('#hero-slides'),frame=$('#hero-photo');if(img&&frame){const imgs=(s.hero_photos||[]).filter(Boolean);img.innerHTML=imgs.map((p,i)=>`<img class="hero-slide ${i===0?'active':''}" src="${esc(p)}" alt="Wister personal photograph ${i+1}" ${i===0?'fetchpriority="high"':'loading="lazy"'}>`).join('');let active=0,timer;const slides=$$('.hero-slide'),count=$('#hero-counter');if(count)count.textContent=`01 / ${String(slides.length).padStart(2,'0')}`;const advance=()=>{if(slides.length<2)return;slides[active].classList.remove('active');active=(active+1)%slides.length;slides[active].classList.add('active');if(count)count.textContent=`${String(active+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`};const start=()=>{if(timer||matchMedia('(prefers-reduced-motion: reduce)').matches)return;timer=setInterval(advance,1000)};const stop=()=>{clearInterval(timer);timer=null};frame.addEventListener('mouseenter',start);frame.addEventListener('mouseleave',stop);frame.addEventListener('click',()=>timer?stop():start());frame.addEventListener('blur',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});frame.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();timer?stop():start()}});text('#photo-instruction',copy[state.lang][matchMedia('(hover:none)').matches?'photoTap':'photoHover'])}const [a,b]=s.about_photos||[];if ($('#about-photo-one') && a) {
  const photo = $('#about-photo-one');
  if (a === '/assets/images/img_2571.webp') {
    photo.sizes = '(max-width: 760px) 100vw, 600px';
    photo.srcset = '/assets/images/img_2571-mobile.webp 640w, /assets/images/img_2571.webp 1200w';
  }
  photo.src = a;
}if($('#about-photo-two')&&b)$('#about-photo-two').src=b;const social=$('#social-links');if(social)social.innerHTML=Object.entries(s.socials||{}).filter(([k])=>k!=='Facebook').sort(([a],[b])=>['Instagram','TikTok','Threads','LinkedIn','X','WhatsApp'].indexOf(a)-['Instagram','TikTok','Threads','LinkedIn','X','WhatsApp'].indexOf(b)).map(([name,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener"><span class="social-glyph" aria-hidden="true">${(({Instagram:"IG",Facebook:"f",WhatsApp:"<svg class=\"whatsapp-icon\" viewBox=\"0 0 32 32\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M16 .8C7.6.8.8 7.6.8 16c0 2.7.7 5.3 2 7.6L.8 31.2l7.8-2a15.1 15.1 0 0 0 7.4 1.9c8.4 0 15.2-6.8 15.2-15.1C31.2 7.6 24.4.8 16 .8zm0 27.6c-2.3 0-4.5-.6-6.5-1.8l-.5-.3-4.6 1.2 1.2-4.5-.3-.5A12.4 12.4 0 1 1 16 28.4zm6.8-9.3c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.8-2.2-2-2.5-.2-.4 0-.6.2-.8l.6-.7.4-.5c.2-.2.2-.5.1-.7l-1.1-2.6c-.3-.7-.5-.6-.8-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.1c0 1.4 1.4 3.4 1.4 3.4c.4.6 1.9 3 4.5 4.3 2.6 1.3 2.6.9 3.1.8.5 0 1.7-.7 2-1.4.2-.6.2-1.1.2-1.3-.1-.2-.3-.3-.7-.5z\"/></svg>",Threads:"@",LinkedIn:"in",X:"X",TikTok:"♪"})[name]||"↗")}</span>${esc(name)} ↗</a>`).join('');const fb=$('#contact-primary-social');if(fb)fb.href=s.socials?.Facebook||'https://www.facebook.com/wister.lim/';if($('#contact-email')&&s.contact_email)$('#contact-email').innerHTML=`<a href="mailto:${esc(s.contact_email)}">${esc(s.contact_email)} ↗</a>`}
const servicePoints={
 en:[['Custom website design and responsive layouts','Easy-to-use navigation and clear calls to action','Portfolio, booking and service pages'],['Product collections and shopping cart','Checkout, payments and shipping setup','Mobile-friendly product browsing'],['Campaign and launch landing pages','Funnels when you need them; a focused page when you don’t','Enquiry and booking forms'],['Lead forms connected to your workflow','CRM contact organisation and tagging','Clear hand-off for new enquiries'],['Follow-ups with or without a sales funnel','Email, SMS and ManyChat conversations','Lead alerts and practical GoHighLevel workflows'],['Customisable layouts to suit your brand','Educational, promotional and before/after posts','Clear storytelling, pacing and calls to action'],['Reels and short-form social videos','Captions, hooks and clean transitions','Brand-consistent covers and light motion'],['Page titles, descriptions and heading structure','Mobile and performance essentials','Search Console and analytics basics']],
 zh:[['专属网页设计与手机适配','清晰的导航与行动按钮','作品展示、预约及服务页面'],['产品分类、购物车及结账流程','支付与运费基础设置','适合手机浏览的商品页面'],['推广及活动落地页','可搭配完整漏斗，也可独立使用','咨询与预约表单'],['与工作流程连接的客户表单','CRM 客户资料与标签整理','新咨询清楚分配与跟进'],['可搭配漏斗，也可不使用漏斗','邮件、短信及 ManyChat 跟进','GoHighLevel 通知与自动化流程'],['根据品牌风格客制化排版','教育、推广及前后对比内容','清晰的内容节奏与行动引导'],['Reels 与社交媒体短视频','字幕、开场重点与自然转场','统一的封面风格与轻量动画'],['页面标题、说明及标题结构','手机体验与基础效能检查','Search Console 与 Analytics 基础设置']],
 zh_tw:[['專屬網頁設計與手機適配','清晰的導覽與行動按鈕','作品展示、預約及服務頁面'],['產品分類、購物車及結帳流程','支付與運費基礎設定','適合手機瀏覽的商品頁面'],['推廣及活動落地頁','可搭配完整漏斗，也可獨立使用','諮詢與預約表單'],['與工作流程連接的客戶表單','CRM 客戶資料與標籤整理','新諮詢清楚分配與跟進'],['可搭配漏斗，也可不使用漏斗','郵件、簡訊及 ManyChat 跟進','GoHighLevel 通知與自動化流程'],['根據品牌風格客製化排版','教育、推廣及前後對比內容','清晰的內容節奏與行動引導'],['Reels 與社群媒體短影片','字幕、開場重點與自然轉場','統一的封面風格與輕量動畫'],['頁面標題、說明及標題結構','手機體驗與基礎效能檢查','Search Console 與 Analytics 基礎設定']]
};
function renderServiceDetails(){
 $$('.services-grid .service-item').forEach((article,i)=>{
  let details=article.querySelector('.service-details');
  if(!details){const heading=article.querySelector('h3'),description=article.querySelector('p');if(!heading||!description)return;details=document.createElement('details');details.className='service-details';const summary=document.createElement('summary');summary.append(heading);const icon=document.createElement('span');icon.className='service-plus';icon.setAttribute('aria-hidden','true');icon.textContent='+';summary.append(icon);details.append(summary,description);const list=document.createElement('ul');list.className='service-points';details.append(list);article.append(details)}
  const list=details.querySelector('.service-points');list.replaceChildren(...(servicePoints[state.lang]?.[i]||[]).map(item=>{const li=document.createElement('li');li.textContent=item;return li}));
 });
}
function makeCard(p,i){
 const title=esc(value(p,'title')),type=esc(value(p,'type')),href='/project.html?id='+encodeURIComponent(p.id);
 if (p.category === 'carousel' && p.images?.length) {
  return makeCarouselCard(p);
}
const movie=Boolean(p.video);
 return `
<article class="work-card reveal" data-category="${esc(p.category)}" data-project-id="${esc(p.id)}">
<div class="work-media" ${movie?'data-has-video="true"':''}>
 <a href="${href}" class="work-visual-link" aria-label="${title} — ${esc(copy[state.lang].viewProject)}"><img src="${esc(p.cover)}" loading="${
['video-editing', 'motion-graphics'].includes(p.category) ? 'eager' : 'lazy'
}" alt="${title} screenshot">${movie?`<video preload="none" muted loop playsinline webkit-playsinline aria-hidden="true" poster="${esc(p.cover)}" src="${esc(p.video)}"></video>`:''}<div class="work-overlay"></div><span class="work-arrow" aria-hidden="true">↗</span></a>
 ${movie?`<span class="preview-badge desktop-badge">${esc(copy[state.lang].hoverPreview)}</span><button type="button" class="mobile-preview-button" aria-label="${esc(copy[state.lang].tapPreview)}: ${title}" aria-pressed="false"><span class="preview-button-label">${esc(copy[state.lang].tapPreview)}</span><span aria-hidden="true" class="preview-button-symbol">▶</span></button>`:`<span class="preview-badge desktop-badge">${esc(copy[state.lang].viewProject)}</span>`}</div>
 <div class="work-caption"><div><h3><a href="${href}">${title}</a></h3><p>${type}</p></div><a href="${href}" class="work-detail-link">${esc(copy[state.lang].viewProject)}</a></div></article>`
}
function bindVideos(){
 const hoverDevice=window.matchMedia('(hover:hover) and (pointer:fine)');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const frames=$$('.work-media');
 const stop=(frame,reset=true)=>{const video=frame.querySelector('video');if(!video)return;frame.dataset.previewPending='';video.pause();frame.classList.remove('playing');const button=frame.querySelector('.mobile-preview-button');if(button){button.setAttribute('aria-pressed','false');button.querySelector('.preview-button-label').textContent=copy[state.lang].tapPreview;button.querySelector('.preview-button-symbol').textContent='▶'}if(reset){try{video.currentTime=0}catch(e){}}};
 const start=async(frame)=>{const video=frame.querySelector('video');if(!video)return;frames.forEach(other=>{if(other!==frame)stop(other)});frame.dataset.previewPending='yes';try{video.currentTime=0;await video.play();if(!frame.dataset.previewPending)return;if(video.readyState<2){await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Video preview timed out')),6000);video.addEventListener('loadeddata',()=>{clearTimeout(timer);resolve()},{once:true});video.addEventListener('error',()=>{clearTimeout(timer);reject(Error('Video preview failed'))},{once:true})})}if(!frame.dataset.previewPending)return;frame.classList.add('playing');const button=frame.querySelector('.mobile-preview-button');if(button){button.setAttribute('aria-pressed','true');button.querySelector('.preview-button-label').textContent=copy[state.lang].stopPreview;button.querySelector('.preview-button-symbol').textContent='✕'}}catch(e){stop(frame)}};
 frames.forEach(frame=>{const video=frame.querySelector('video');if(!video)return;
 video.addEventListener('error',()=>stop(frame));
 frame.addEventListener('pointerenter',e=>{if(hoverDevice.matches&&!reduced.matches)start(frame)});
 frame.addEventListener('pointerleave',()=>{if(hoverDevice.matches)stop(frame)});
 const button=frame.querySelector('.mobile-preview-button');button?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(frame.classList.contains('playing'))stop(frame);else start(frame)});
 frame.querySelector('.work-visual-link')?.addEventListener('focus',()=>{if(hoverDevice.matches&&!reduced.matches)start(frame)});
 frame.querySelector('.work-visual-link')?.addEventListener('blur',()=>{if(hoverDevice.matches)stop(frame)});
 });
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(!isIntersecting)stop(target)}),{threshold:0.08});frames.forEach(frame=>observer.observe(frame))}
 const resetAll=()=>frames.forEach(frame=>stop(frame));document.addEventListener('visibilitychange',()=>{if(document.hidden)resetAll()});window.addEventListener('pagehide',resetAll);
}
function observeReveal(){const els=$$('.reveal');if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(e=>e.classList.add('visible'));return}const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});els.forEach(e=>obs.observe(e))}
function renderProjects(){const host=$('#work-grid');if(!host)return;const ps=state.projects.filter(p=>p.featured!==false&&state.filter===p.category);host.innerHTML=ps.map(makeCard).join('');const ph=$('#category-placeholder');if(ph){ph.hidden=ps.length>0;if(!ps.length){text('#category-placeholder-title',copy[state.lang].soonTitle);text('#category-placeholder-copy',copy[state.lang].soonDesc)}}bindVideos();observeReveal()}
function renderTestimonials(){
 const host=$('#testimonial-grid');if(!host)return;
 host.innerHTML=state.testimonials.map(t=>`<article class="feedback-card"><div class="feedback-frame ${t.video?'testimonial-video-frame':''}">${t.image?`<img src="${esc(t.image)}" alt="${esc(value(t,'label'))}" loading="lazy">`:`<img class="testimonial-cover-image" src="${esc(t.poster||'')}" alt="${esc(value(t,'label'))} cover" loading="lazy"><video src="${esc(t.video)}" muted playsinline webkit-playsinline preload="none" aria-label="${esc(value(t,'label'))}"></video><button type="button" class="testimonial-preview-button" aria-label="Play ${esc(value(t,'label'))}" aria-pressed="false"></button>`}</div><p>${esc(value(t,'label'))}</p></article>`).join('');
 bindTestimonialVideos();
}
function bindTestimonialVideos(){
 const frames=$$('.testimonial-video-frame');
 const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
 const updateButton=frame=>{const button=frame.querySelector('.testimonial-preview-button'),video=frame.querySelector('video');if(!button||!video)return;const playing=frame.classList.contains('testimonial-playing');button.setAttribute('aria-label',playing?(video.muted?'Turn sound on':'Mute video'):'Play video with sound');button.setAttribute('aria-pressed',String(playing&&!video.muted));button.textContent=''};
 const stop=frame=>{const video=frame.querySelector('video');if(!video)return;frame.dataset.previewRequested='';frame.classList.remove('testimonial-playing');video.pause();video.muted=true;try{video.currentTime=0}catch(e){};updateButton(frame)};
 const start=async(frame,withSound=false)=>{const video=frame.querySelector('video');if(!video)return;frames.forEach(other=>{if(other!==frame)stop(other)});frame.dataset.previewRequested='yes';video.muted=!withSound;try{await video.play();if(frame.dataset.previewRequested==='yes'&&!video.paused){frame.classList.add('testimonial-playing');updateButton(frame)}}catch(e){stop(frame)}};
 frames.forEach(frame=>{const video=frame.querySelector('video');updateButton(frame);frame.addEventListener('pointerenter',()=>{if(finePointer.matches&&frame.dataset.previewRequested!=='yes')start(frame)});frame.addEventListener('pointerleave',()=>{if(finePointer.matches)stop(frame)});frame.querySelector('.testimonial-preview-button')?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(frame.classList.contains('testimonial-playing')){video.muted=!video.muted;updateButton(frame)}else start(frame,true)});video.addEventListener('error',()=>stop(frame));video.addEventListener('ended',()=>stop(frame));});
 const reset=()=>frames.forEach(stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});window.addEventListener('pagehide',reset,{once:true});
}
const tallyForms={en:'LD7yAJ',zh:'5Xj0vM',zh_tw:'je6459'};
function openTallyPopup(){
 const dialog=$('#tally-popup');if(!dialog)return;
 const url=new URL('https://tally.so/embed/'+tallyForms[state.lang]);
 url.searchParams.set('alignLeft','1');url.searchParams.set('hideTitle','1');url.searchParams.set('transparentBackground','1');url.searchParams.set('dynamicHeight','1');url.searchParams.set('formEventsForwarding','1');
 const campaign=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(key=>{if(campaign.has(key))url.searchParams.set(key,campaign.get(key))});
 if(!url.searchParams.has('utm_source'))url.searchParams.set('utm_source','website');
 text('#tally-popup-title',state.lang==='en'?"Let's talk.":state.lang==='zh'?'聊聊你的项目。':'聊聊你的項目。');
 $('#tally-popup-content').innerHTML=`<iframe class="tally-popup-frame" src="${esc(url.toString())}" title="Project enquiry" loading="eager" allow="clipboard-write" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
 if(!dialog.open)dialog.showModal();document.body.classList.add('tally-modal-open');
}
function initTallyPopup(){const dialog=$('#tally-popup');if(!dialog)return;
 document.addEventListener('click',e=>{const link=e.target.closest('.js-tally-popup,.nav-contact');if(!link)return;e.preventDefault();openTallyPopup();$('.nav')?.classList.remove('open');$('#menu-toggle')?.setAttribute('aria-expanded','false')});
 dialog.querySelector('.tally-popup-close')?.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{document.body.classList.remove('tally-modal-open');$('#tally-popup-content').replaceChildren()});
}
let enquiryOpen=false;
function renderForm(){
 const host=$('#form-container');if(!host)return;
 const content={
  en:{heading:'Your next big idea starts here.',body:'A website, a fresh direction, or a smarter way to work? Share what you have in mind. I’ll take a look and get back to you personally.',button:'Turn your idea into a plan ↗',note:'A few details are all it takes to get started.',close:'Close enquiry',languages:'Form language'},
  zh:{heading:'好想法，值得认真开始。',body:'不管你想做网站、推广页面，还是让工作流程更顺畅，先告诉我你的想法。我会亲自查看，再和你聊下一步。',button:'让你的想法迈出第一步 ↗',note:'简单填写项目资料，我会尽快回复。',close:'收起咨询表单',languages:'表单语言'},
  zh_tw:{heading:'好想法，值得認真開始。',body:'不管你想做網站、推廣頁面，還是讓工作流程更順暢，先告訴我你的想法。我會親自查看，再和你聊下一步。',button:'讓你的想法邁出第一步 ↗',note:'簡單填寫項目資料，我會盡快回覆。',close:'收起諮詢表單',languages:'表單語言'}
 }[state.lang];
 const urls={en:'https://tally.so/r/LD7yAJ',zh:'https://tally.so/r/5Xj0vM',zh_tw:'https://tally.so/r/je6459'};
 const formUrl=new URL(urls[state.lang].replace('/r/','/embed/'));formUrl.searchParams.set('dynamicHeight','1');formUrl.searchParams.set('alignLeft','1');formUrl.searchParams.set('formEventsForwarding','1');formUrl.searchParams.set('utm_source',new URLSearchParams(location.search).get('utm_source')||'website');
 host.innerHTML=`<div class="form-placeholder"><span class="section-index">PROJECT ENQUIRY</span><h3>${content.heading}</h3><p>${content.body}</p><button type="button" class="button-primary enquiry-trigger" aria-expanded="${enquiryOpen}" aria-controls="enquiry-panel">${content.button}</button><p class="note">${content.note}</p><div id="enquiry-panel" class="enquiry-panel" ${enquiryOpen?'':'hidden'}><div class="enquiry-toolbar"><span>${content.languages}</span><div class="enquiry-languages" role="group" aria-label="Form language"><button type="button" data-form-lang="en" aria-pressed="${state.lang==='en'}">EN</button><button type="button" data-form-lang="zh" aria-pressed="${state.lang==='zh'}">简体</button><button type="button" data-form-lang="zh_tw" aria-pressed="${state.lang==='zh_tw'}">繁體</button></div><button type="button" class="enquiry-close">${content.close} ×</button></div>${enquiryOpen?`<div class="enquiry-form-surface"><iframe class="tally-embed" data-tally-src="${esc(formUrl.toString())}" title="${esc(content.heading)}" loading="eager" height="280" frameborder="0"></iframe></div>`:''}</div></div>`;
 if(enquiryOpen){if(window.Tally?.loadEmbeds)window.Tally.loadEmbeds();else if(!document.querySelector('script[data-tally-loader]')){const script=document.createElement('script');script.src='https://tally.so/widgets/embed.js';script.dataset.tallyLoader='true';script.onload=()=>window.Tally?.loadEmbeds();script.onerror=()=>host.querySelectorAll('iframe[data-tally-src]').forEach(frame=>{frame.src=frame.dataset.tallySrc});document.body.appendChild(script)}}
 host.querySelector('.enquiry-trigger')?.addEventListener('click',()=>{enquiryOpen=!enquiryOpen;renderForm();if(enquiryOpen)$('#enquiry-panel')?.scrollIntoView({behavior:'smooth',block:'nearest'})});
 host.querySelector('.enquiry-close')?.addEventListener('click',()=>{enquiryOpen=false;renderForm()});
 host.querySelectorAll('[data-form-lang]').forEach(button=>button.addEventListener('click',()=>{state.lang=button.dataset.formLang;localStorage.setItem('wister-lang',state.lang);applyLanguage()}));
}

function renderDetail() {
  const target = $('#project-detail');
  if (!target) return;

  const id = new URLSearchParams(location.search).get('id');
  const p = state.projects.find(a => a.id === id);

  if (!p) {
    text('#detail-title', state.lang === 'en' ? 'Project not found' : '找不到项目');
    return;
  }

/* Project Page SEO Metadata */
const seoTitle = p.title_en + ' | Wister Lim';
const seoDescription = String(p.description_en || '')
  .replace(/\s+/g, ' ').trim().slice(0, 160);

const canonicalUrl =
  'https://wisterlimweb.pages.dev/project?id=' +
  encodeURIComponent(p.id);

document.title = value(p, 'title') + ' — Wister Lim';

function setMeta(attribute, name, content) {
  let meta = document.head.querySelector(
    `meta[${attribute}="${name}"]`
  );

  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, name);
    document.head.appendChild(meta);
  }

  meta.setAttribute('content', content);
}

setMeta('name', 'description', seoDescription);
setMeta('name', 'robots', 'index, follow');
setMeta('property', 'og:title', seoTitle);
setMeta('property', 'og:description', seoDescription);
setMeta('property', 'og:url', canonicalUrl);
setMeta('property', 'og:type', 'website');
setMeta('property', 'og:site_name', 'Wister Lim');

if (p.cover) {
  setMeta('property', 'og:image',
    new URL(p.cover, location.origin).href);
}

let canonical = document.head.querySelector(
  'link[rel="canonical"]'
);

if (!canonical) {
  canonical = document.createElement('link');
  canonical.rel = 'canonical';
  document.head.appendChild(canonical);
}

canonical.href = canonicalUrl;
  text('#detail-title', value(p, 'title'));
  text('#detail-type', value(p, 'type'));
  text('#detail-description', value(p, 'description'));
  text('#detail-role', value(p, 'role'));

  const media = $('#detail-media');

  if (media) {
    if (p.category === 'carousel' && p.images?.length) {
      media.innerHTML = `
        <div class="carousel-detail-grid">
          ${p.images.map((src, i) => `
            <figure class="carousel-detail-item">
              <img src="${esc(src)}"
                alt="${esc(value(p, 'title'))} — ${i + 1}"
                loading="${i < 2 ? 'eager' : 'lazy'}"
                decoding="async">
              <figcaption>${i + 1} / ${p.images.length}</figcaption>
            </figure>
          `).join('')}
        </div>`;
    } else {
      media.innerHTML = `
        <img src="${esc(p.cover)}" alt="${esc(value(p, 'title'))}">
        ${p.video ? `<video src="${esc(p.video)}" controls playsinline preload="metadata" style="margin-top:24px"></video>` : ''}
      `;
    }
  }

  const ext = $('#detail-external');

  if (ext && p.external_url) {
    ext.href = p.external_url;
    ext.hidden = false;
  } else if (ext) {
    ext.hidden = true;
  }
}

// Touch devices cannot hover: rotate the hero photographs automatically on phones.
function initMobileHeroAutoplay(){
 const frame=$('#hero-photo'),slides=$$('.hero-slide'),counter=$('#hero-counter');
 if(!frame||slides.length<2)return;
 const phone=matchMedia('(max-width:760px) and (hover:none)');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let timer=null;
 const change=()=>{const current=slides.findIndex(s=>s.classList.contains('active'));const next=(current+1)%slides.length;slides.forEach((slide,index)=>slide.classList.toggle('active',index===next));if(counter)counter.textContent=`${String(next+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`};
 const stop=()=>{if(timer!==null){clearInterval(timer);timer=null}};
 const start=()=>{stop();if(phone.matches&&!reduced.matches&&!document.hidden)timer=setInterval(change,3000)};
 frame.addEventListener('mouseenter',e=>{if(phone.matches)e.stopImmediatePropagation()},true);
 frame.addEventListener('click',e=>{if(!phone.matches)return;e.stopImmediatePropagation();change();start()},true);
 document.addEventListener('visibilitychange',start);
 phone.addEventListener('change',start);
 reduced.addEventListener('change',start);
 start();
}
async function init(){try{const [s,p,t]=await Promise.all(['site','projects','testimonials'].map(n=>fetch('/data/'+n+'.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error(n+' failed');return r.json()})));state.site=s;state.projects=p;state.testimonials=t;renderHero();initMobileHeroAutoplay();applyLanguage();}catch(err){console.error('Could not load site content',err);const c=$('#work-grid');if(c)c.innerHTML='<p>Site data could not be loaded. Preview through a local server instead of opening the HTML file directly.</p>'}text('#year',new Date().getFullYear());initTallyPopup();$('#lang-toggle')?.addEventListener('change',e=>{state.lang=e.target.value;localStorage.setItem('wister-lang',state.lang);applyLanguage()});$('#menu-toggle')?.addEventListener('click',()=>{const nav=$('.nav');nav?.classList.toggle('open');$('#menu-toggle').setAttribute('aria-expanded',String(nav?.classList.contains('open')))});$$('.nav a').forEach(a=>a.addEventListener('click',()=>$('.nav')?.classList.remove('open')));$$('.filter').forEach(b=>b.addEventListener('click',()=>{state.filter=b.dataset.filter;$$('.filter').forEach(e=>e.classList.toggle('active',e===b));renderProjects()}));observeReveal()}
/* Video Editing Portfolio - Sound Control */
document.addEventListener('click', async (e) => {
  const button = e.target.closest('.portfolio-sound');
  if (!button) return;

  e.preventDefault();
  e.stopPropagation();

  const frame = button.closest('.work-media');
  const video = frame.querySelector('video');
  if (!video) return;

  document.querySelectorAll('.work-media video').forEach(v => {
    if (v !== video) v.muted = true;
  });

  video.muted = !video.muted;

  try {
    await video.play();
    frame.classList.add('playing');
  } catch {
    video.muted = true;
  }

  button.textContent = video.muted ? '🔇' : '🔊';
  button.setAttribute('aria-pressed', String(!video.muted));
});

const soundObserver = new MutationObserver(() => {
  document.querySelectorAll(
    
'.work-card[data-category="video-editing"] .work-media, .work-card[data-category="motion-graphics"] .work-media'

  ).forEach(frame => {
    if (frame.querySelector('.portfolio-sound')) return;

    const video = frame.querySelector('video');
    if (!video) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'portfolio-sound';
    button.textContent = '🔇';
    button.setAttribute('aria-label', 'Toggle video sound');
    button.setAttribute('aria-pressed', 'false');
    frame.appendChild(button);

    video.addEventListener('volumechange', () => {
      button.textContent = video.muted ? '🔇' : '🔊';
      button.setAttribute('aria-pressed', String(!video.muted));
    });

    video.addEventListener('pause', () => {
      video.muted = true;
    });

    frame.addEventListener('pointerleave', () => {
      if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
        video.muted = true;
      }
    });
  });
});

const portfolioGrid = document.querySelector('#work-grid');
if (portfolioGrid) {
  soundObserver.observe(portfolioGrid, {
    childList: true,
    subtree: true
  });
}


/* Carousel Portfolio */
function makeCarouselCard(p) {
  const title = esc(value(p, 'title'));
  const type = esc(value(p, 'type'));
  const images = p.images;
  const href = '/project.html?id=' + encodeURIComponent(p.id);

  return `
    <article class="work-card reveal carousel-card"
      data-category="carousel">
      <div class="carousel-stage">
        ${images.map((src, i) => `
          <img
            class="carousel-slide"
            src="${esc(src)}"
            alt="${title} — ${i + 1}"
            data-position="${i}"
            loading="${i === 0 ? 'eager' : 'lazy'}"
fetchpriority="${i === 0 ? 'high' : 'low'}"
decoding="async">
        `).join('')}
        <span class="carousel-counter">1/${images.length}</span>
        <button type="button" class="carousel-toggle"
          aria-label="Pause slideshow"
          aria-pressed="false">Ⅱ</button>
      </div>
      <div class="work-caption">
        <div>
          <h3><a href="${href}">${title}</a></h3>
          <p>${type}</p>
        </div>
        <a href="${href}" class="work-detail-link">
          ${esc(copy[state.lang].viewProject)}
        </a>
      </div>
    </article>`;
}

const carouselTimers = new Map();

function bindCarouselPortfolios() {
  carouselTimers.forEach((timer, stage) => {
    if (!stage.isConnected) {
      clearInterval(timer);
      carouselTimers.delete(stage);
    }
  });

  document.querySelectorAll('.carousel-stage').forEach(stage => {
    if (stage.dataset.initialized) return;
    stage.dataset.initialized = 'true';

    const slides = Array.from(
      stage.querySelectorAll('.carousel-slide')
    );
    const counter = stage.querySelector('.carousel-counter');
    const toggle = stage.querySelector('.carousel-toggle');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    let active = 0;
    let paused = reduced.matches;

    function update() {
      slides.forEach((slide, index) => {
        const position =
          (index - active + slides.length) % slides.length;
        slide.dataset.position = position;
        slide.setAttribute('aria-hidden', String(position !== 0));
      });

      counter.textContent = `${active + 1}/${slides.length}`;
      toggle.textContent = paused ? '▶' : 'Ⅱ';
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.setAttribute(
        'aria-label',
        paused ? 'Play slideshow' : 'Pause slideshow'
      );
    }

    toggle.addEventListener('click', () => {
      paused = !paused;
      update();
    });

    update();

    const timer = setInterval(() => {
      if (!stage.isConnected) {
        clearInterval(timer);
        carouselTimers.delete(stage);
        return;
      }

if (paused || document.hidden) return;

const next = (active + 1) % slides.length;

if (!slides[next].complete || !slides[next].naturalWidth) return;

active = next;
update();
}, 3000);

    carouselTimers.set(stage, timer);
  });
}

const carouselGrid = document.querySelector('#work-grid');

if (carouselGrid) {
  const carouselObserver = new MutationObserver(
    bindCarouselPortfolios
  );

  carouselObserver.observe(carouselGrid, {
    childList: true,
    subtree: true
  });
}

/* Tally Form Submission Tracking */
window.addEventListener('message', function (event) {
  if (event.origin !== 'https://tally.so') return;

  let data = event.data;

  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch {
      return;
    }
  }

 if (
  data?.event === 'Tally.FormSubmitted' &&
  window.analyticsConsent === true &&
  window.analyticsLoaded === true
) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'Tally.FormSubmitted'
    });
  }
});
/* Cookie Consent Management */
function initCookieConsent() {
  const banner = $('#cookie-banner');

  if (!banner || typeof window.loadAnalytics !== 'function') return;

  const storageKey = 'wister_cookie_consent_v1';
  const preferences = $('#cookie-preferences');
  const analytics = $('#cookie-analytics');
  const manage = $('#cookie-manage');

  let consent = null;

  try {
    consent = localStorage.getItem(storageKey);
  } catch {}

  window.analyticsConsent = consent === 'granted';

  const translations = {
    en: {
      title: 'Your privacy matters.',
      description: 'We use essential technologies to operate this website. With your permission, we also use analytics to understand website performance and improve your experience.',
      privacy: 'Privacy Policy',
      essential: 'Essential (Always active)',
      analytics: 'Analytics',
      accept: 'Accept All',
      reject: 'Reject All',
      manage: 'Manage Preferences',
      save: 'Save Preferences',
      settings: 'Cookie Settings'
    },
    zh: {
      title: '我们重视你的隐私。',
      description: '本网站使用必要技术维持正常运行。在获得你的授权后，我们也会使用分析工具了解网站表现并改善用户体验。',
      privacy: '隐私政策',
      essential: '必要功能（始终启用）',
      analytics: '网站分析',
      accept: '全部接受',
      reject: '全部拒绝',
      manage: '管理偏好设置',
      save: '保存偏好设置',
      settings: 'Cookie 设置'
    },
    zh_tw: {
      title: '我們重視你的隱私。',
      description: '本網站使用必要技術維持正常運作。在獲得你的授權後，我們也會使用分析工具了解網站表現並改善使用者體驗。',
      privacy: '隱私權政策',
      essential: '必要功能（始終啟用）',
      analytics: '網站分析',
      accept: '全部接受',
      reject: '全部拒絕',
      manage: '管理偏好設定',
      save: '儲存偏好設定',
      settings: 'Cookie 設定'
    }
  };

  function syncCookieLanguage() {
    const t = translations[state.lang] || translations.en;

    text('#cookie-title', t.title);
    text('#cookie-description', t.description);
    text('#cookie-privacy-link', t.privacy);
    text('#cookie-essential-label', t.essential);
    text('#cookie-analytics-label', t.analytics);
    text('#cookie-accept', t.accept);
    text('#cookie-reject', t.reject);
    text('#cookie-manage', t.manage);
    text('#cookie-save', t.save);
    text('#cookie-settings', t.settings);

    $('#cookie-privacy-link').href =
      '/privacy?lang=' + encodeURIComponent(state.lang);
  }

  function clearAnalyticsCookies() {
    const domains = [
      '',
      location.hostname,
      '.' + location.hostname
    ];

    document.cookie.split(';').forEach(cookie => {
      const name = cookie.split('=')[0].trim();

      if (/^(_ga($|_)|_gid$|_gat($|_))/.test(name)) {
        domains.forEach(domain => {
          document.cookie =
            name + '=; Max-Age=0; path=/' +
            (domain ? '; domain=' + domain : '');
        });
      }
    });
  }

  function saveConsent(granted) {
    const wasLoaded = window.analyticsLoaded === true;

    consent = granted ? 'granted' : 'denied';
    window.analyticsConsent = granted;

    let persisted = false;

    try {
      localStorage.setItem(storageKey, consent);
      persisted = true;
    } catch {}

    window['ga-disable-G-REPP2FTX75'] = !granted;

    if (granted) {
      if (wasLoaded) {
        window.gtag('consent', 'update', {
          analytics_storage: 'granted'
        });
      } else {
        window.loadAnalytics();
      }
    } else {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });

      clearAnalyticsCookies();
    }

    banner.hidden = true;
    preferences.hidden = true;
    manage.setAttribute('aria-expanded', 'false');

    if (!granted && wasLoaded && persisted) {
      location.reload();
    }
  }

  $('#cookie-accept').addEventListener('click', () => {
    saveConsent(true);
  });

  $('#cookie-reject').addEventListener('click', () => {
    saveConsent(false);
  });

  $('#cookie-save').addEventListener('click', () => {
    saveConsent(analytics.checked);
  });

  manage.addEventListener('click', () => {
    preferences.hidden = !preferences.hidden;

    manage.setAttribute(
      'aria-expanded',
      String(!preferences.hidden)
    );

    analytics.checked = window.analyticsConsent === true;
  });

  $('#cookie-settings')?.addEventListener('click', event => {
    event.preventDefault();

    banner.hidden = false;
    preferences.hidden = false;
    analytics.checked = window.analyticsConsent === true;

    manage.setAttribute('aria-expanded', 'true');
    manage.focus();
  });

  const languageObserver = new MutationObserver(
    syncCookieLanguage
  );

  languageObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });

  syncCookieLanguage();

  if (consent === 'granted') {
    window['ga-disable-G-REPP2FTX75'] = false;
    window.loadAnalytics();
  } else if (consent === 'denied') {
    window['ga-disable-G-REPP2FTX75'] = true;
    clearAnalyticsCookies();
  } else {
    banner.hidden = false;
  }
}

initCookieConsent();
init();
})();

