(()=>{'use strict';const stage=document.querySelector('.hero-stage'),contact=document.querySelector('#contact');if(!stage||!contact||document.querySelector('#wl-f-paper'))return;const link=document.querySelector('link[href="/css/festive.css"]');if(!link||!link.sheet)return;stage.insertAdjacentHTML('beforeend',"<div class=\"wl-f-paper\" id=\"wl-f-paper\"><div class=\"wl-f-eyebrow\">Wister Lim / Christmas &amp; New Year edition</div><div class=\"wl-f-ribbon\"></div><div class=\"wl-f-year\">2027</div><div class=\"wl-f-headline\">The next chapter.</div><p class=\"wl-f-eyebrow\">A little something for you · December 2026</p><div class=\"wl-f-stamp\">Warm wishes<br/>✳</div></div><div class=\"wl-f-fold\" id=\"wl-f-fold\"></div><div class=\"wl-f-scrap\" id=\"wl-f-scrap\"></div><button class=\"wl-f-pull\" id=\"wl-f-pull\">↙ Pull to unwrap</button><button class=\"wl-f-skip\" id=\"wl-f-skip\">Skip wrapping</button>");stage.closest('.hero').insertAdjacentHTML('afterend',"<div class=\"wl-f-strip\"><span>MERRY CHRISTMAS ✳   HELLO 2027</span><button id=\"wl-f-replay\">Wrap again ↗</button></div>");contact.insertAdjacentHTML('beforebegin',"<section class=\"wl-f-section\" id=\"wl-f-note\"><div class=\"wl-f-note-grid\"><div><small>02 / A personal moment</small><h2>Before the<br/>year ends.</h2><p>Something I wanted to share with you.</p></div><div><button aria-expanded=\"false\" class=\"wl-f-envelope\" id=\"wl-f-env\"><div class=\"wl-f-flap\"></div><span>To you, from Wister.</span></button><div class=\"wl-f-letter\" id=\"wl-f-letter\">Thank you for being part of my journey this year.<br/><br/>Here's to new ideas, meaningful connections and creating something extraordinary together.<br/><br/>Merry Christmas &amp; Happy New Year.<br/><br/>— Wister</div></div></div></section><section class=\"wl-f-section wl-f-wish\" id=\"wl-f-wish\"><small>03 / A little hope</small><h2>Good things<br/>are ahead.</h2><form id=\"wl-f-wishform\"><input id=\"wl-f-wishinput\" maxlength=\"120\" placeholder=\"Your little wish for 2027…\" required=\"\"/><button>Release your wish ↗</button></form><p aria-live=\"polite\" id=\"wl-f-status\"></p></section>");

const hero=stage,paper=document.querySelector('#wl-f-paper'),fold=document.querySelector('#wl-f-fold'),scrap=document.querySelector('#wl-f-scrap'),pull=document.querySelector('#wl-f-pull'),skip=document.querySelector('#wl-f-skip');let p=0,start=null,base=0,done=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const poly=a=>'polygon('+a.map(([x,y])=>x+'% '+y+'%').join(',')+')';function draw(v){p=Math.max(0,Math.min(1,v));let edge=[];for(let i=0;i<=75;i++){let y=i*100/75,x=100-205*p+y+Math.sin(i*2.71)*.65+Math.cos(i*5.2)*.38;edge.push([x,y])}paper.style.clipPath=poly([[0,0],...edge,[0,100]]);let inner=edge.map(([x,y])=>[x-3-9*Math.sin(y*Math.PI/100),y]);fold.style.clipPath=poly([...edge,...inner.reverse()]);fold.style.opacity=p>0&&p<1?1:0;pull.style.transform=`translate(${-p*hero.clientWidth*.82}px,${p*hero.clientHeight*.72}px) rotate(${-p*15}deg)`;if(p>=.999)finish()}
function finish(){if(done)return;done=true;try{sessionStorage.setItem('wl-f-unwrapped','1')}catch{};paper.style.visibility='hidden';fold.style.opacity=0;pull.hidden=true;skip.hidden=true;if(!reduced){scrap.style.display='block';scrap.style.clipPath='polygon(0 65%,12% 59%,20% 63%,32% 48%,45% 55%,60% 39%,75% 45%,100% 24%,100% 100%,0 100%)';scrap.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate(-35%,110%) rotate(-24deg)',opacity:0}],{duration:850,easing:'cubic-bezier(.4,.1,.7,1)',fill:'forwards'}).onfinish=()=>scrap.style.display='none'}}
pull.onpointerdown=e=>{start=[e.clientX,e.clientY];base=p;pull.setPointerCapture(e.pointerId)};pull.onpointermove=e=>{if(!start||done)return;draw(Math.max(p,base+((start[0]-e.clientX)/hero.clientWidth+(e.clientY-start[1])/hero.clientHeight)*.85))};pull.onpointerup=()=>{start=null;if(p>.65)draw(1)};pull.onpointercancel=()=>start=null;pull.onclick=e=>{if(e.detail===0||p===0)draw(1)};pull.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();draw(p+.25)}};skip.onclick=()=>draw(1);document.querySelector('#wl-f-replay').onclick=()=>{scrap.getAnimations().forEach(a=>a.cancel());scrap.style.display='none';done=false;paper.style.visibility='visible';pull.hidden=false;skip.hidden=false;draw(0);hero.scrollIntoView({behavior:reduced?'instant':'smooth'})};let seen=false;try{seen=sessionStorage.getItem('wl-f-unwrapped')==='1'}catch{};if(seen){done=true;paper.style.visibility='hidden';pull.hidden=true;skip.hidden=true;fold.style.opacity=0}else draw(0);document.querySelector('#wl-f-env').onclick=function(){let open=this.classList.toggle('open');this.setAttribute('aria-expanded',open);document.querySelector('#wl-f-letter').classList.toggle('open',open)};document.querySelector('#wl-f-wishform').onsubmit=e=>{e.preventDefault();let input=document.querySelector('#wl-f-wishinput');if(!input.value.trim())return;document.querySelector('#wl-f-status').textContent='“'+input.value.trim()+'” — '+(words[lang]?.[17]||'May good things find their way to you in 2027.');input.value='';if(!reduced)for(let i=0;i<18;i++){let s=document.createElement('span');s.className='wl-f-spark';s.textContent='✧';s.style.left=(Math.random()*90)+'%';s.style.bottom='0';s.style.fontSize=(12+Math.random()*30)+'px';s.style.animationDelay=(i*.04)+'s';document.querySelector('#wl-f-wish').append(s);setTimeout(()=>s.remove(),3000)}};


const words={zh:['Wister Lim / 圣诞与新年限定','新的篇章','送给你的一份小心意 · 2026年12月','温暖祝福','↙ 拖动拆开礼物','跳过包装','圣诞快乐 ✳ 你好 2027','重新包装 ↗','02 / 一份心意','在这一年结束之前','有些话想与你分享','送给你，来自 Wister','感谢你成为我今年旅程的一部分\n\n期待新的一年，我们一起探索新的想法、建立有意义的联系，并创造更多精彩\n\n圣诞快乐，新年快乐\n\n— Wister','03 / 一点期待','美好的事即将发生','写下你对2027年的小愿望…','放飞愿望 ↗','愿美好的事在2027年与你相遇'],zh_tw:['Wister Lim / 聖誕與新年限定','新的篇章','送給你的一份小心意 · 2026年12月','溫暖祝福','↙ 拖動拆開禮物','跳過包裝','聖誕快樂 ✳ 你好 2027','重新包裝 ↗','02 / 一份心意','在這一年結束之前','有些話想與你分享','送給你，來自 Wister','感謝你成為我今年旅程的一部分\n\n期待新的一年，我們一起探索新的想法、建立有意義的連結，並創造更多精彩\n\n聖誕快樂，新年快樂\n\n— Wister','03 / 一點期待','美好的事即將發生','寫下你對2027年的小願望…','放飛願望 ↗','願美好的事在2027年與你相遇']};
const selectors=['#wl-f-paper .wl-f-eyebrow','#wl-f-paper .wl-f-headline','#wl-f-paper p','#wl-f-paper .wl-f-stamp','#wl-f-pull','#wl-f-skip','.wl-f-strip span','#wl-f-replay','#wl-f-note small','#wl-f-note h2','#wl-f-note p','#wl-f-env span','#wl-f-letter','#wl-f-wish small','#wl-f-wish h2','#wl-f-wishinput','#wl-f-wishform button'];
const nodes=selectors.map(s=>document.querySelector(s));const original=nodes.map((n,i)=>i===15?n.placeholder:n.innerHTML);let lang='en';function sync(){lang=document.documentElement.lang.toLowerCase()==='zh-tw'?'zh_tw':document.documentElement.lang.toLowerCase().startsWith('zh')?'zh':'en';nodes.forEach((n,i)=>{if(i===15)n.placeholder=words[lang]?.[i]||original[i];else if(words[lang]){n.textContent=words[lang][i];if(i===12)n.style.whiteSpace='pre-line'}else n.innerHTML=original[i]});document.querySelector('#wl-f-wishinput').setAttribute('aria-label',nodes[15].placeholder)};new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});sync();

})();


/* Festive Wish - Google Sheets & Lead Capture */
(() => {
  'use strict';

  const section = document.querySelector('#wl-f-wish');
  const form = document.querySelector('#wl-f-wishform');
  const input = document.querySelector('#wl-f-wishinput');
  const status = document.querySelector('#wl-f-status');

  if (!section || !form || !input || !status) return;

  const wishButton = form.querySelector('button');
  const reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const copy = {
    en: {
      privacy: 'Your wish will be shared with Wister. Please avoid including sensitive personal information.',
      policy: 'Privacy Policy',
      sending: 'Sending your wish…',
      success: 'Your wish has found its way to Wister. May 2027 bring you closer to everything you’re dreaming of. Good luck and Happy New Year!',
      title: 'Let’s make good things happen together.',
      intro: 'Have a goal, a business idea, or something exciting planned for 2027? I’d love to stay connected.',
      name: 'Your name',
      email: 'Email address',
      phone: 'WhatsApp number',
      optional: 'Leave at least one contact method below',
      consent: 'I agree to be contacted by Wister about my goals and potential projects.',
      connect: 'Let’s stay connected ↗',
      skip: 'Maybe next time',
      saving: 'Saving your details…',
      thanks: 'Thank you for connecting. Wishing you an extraordinary 2027!',
      error: 'Something went wrong. Please try again.',
      contactError: 'Please provide your email or a valid WhatsApp number with country code.',
      again: 'Make another wish ↗'
    },
    zh: {
      privacy: '你的愿望将分享给 Wister，请勿填写敏感个人资料',
      policy: '隐私政策',
      sending: '正在传送你的愿望…',
      success: 'Wister 已收到你的愿望，愿你在2027年离梦想更近一步，祝你好运，新年快乐',
      title: '让美好的事情一起发生',
      intro: '2027年有什么目标、创业想法或新的计划吗？期待与你保持联系',
      name: '你的名字',
      email: '电子邮箱',
      phone: 'WhatsApp 号码',
      optional: '请至少填写一种联系方式',
      consent: '我同意 Wister 就我的目标及潜在合作与我联系',
      connect: '保持联系 ↗',
      skip: '下次再说',
      saving: '正在保存你的资料…',
      thanks: '感谢与你建立联系，祝你拥有精彩的2027年',
      error: '暂时无法提交，请再试一次',
      contactError: '请填写邮箱或包含国家区号的有效 WhatsApp 号码',
      again: '再许一个愿望 ↗'
    },
    zh_tw: {
      privacy: '你的願望將分享給 Wister，請勿填寫敏感個人資料',
      policy: '隱私政策',
      sending: '正在傳送你的願望…',
      success: 'Wister 已收到你的願望，願你在2027年離夢想更近一步，祝你好運，新年快樂',
      title: '讓美好的事情一起發生',
      intro: '2027年有什麼目標、創業想法或新的計畫嗎？期待與你保持聯繫',
      name: '你的名字',
      email: '電子郵件',
      phone: 'WhatsApp 號碼',
      optional: '請至少填寫一種聯絡方式',
      consent: '我同意 Wister 就我的目標及潛在合作與我聯繫',
      connect: '保持聯繫 ↗',
      skip: '下次再說',
      saving: '正在儲存你的資料…',
      thanks: '感謝與你建立聯繫，祝你擁有精彩的2027年',
      error: '暫時無法提交，請再試一次',
      contactError: '請填寫電子郵件或包含國家區號的有效 WhatsApp 號碼',
      again: '再許一個願望 ↗'
    }
  };

  function language() {
    const lang = document.documentElement.lang.toLowerCase();
    return lang === 'zh-tw' || lang === 'zh-hant'
      ? 'zh_tw'
      : lang.startsWith('zh') ? 'zh' : 'en';
  }

  function t(key) {
    return copy[language()][key];
  }

  let wishId = null;
  let pendingWish = '';
  let wishBusy = false;
  let leadBusy = false;
  let statusKey = '';
  let leadStatusKey = '';

  input.maxLength = 120;

  form.insertAdjacentHTML('beforeend', `
    <div class="wl-f-honeypot" aria-hidden="true">
      <input name="website" tabindex="-1"
        autocomplete="off">
    </div>
    <p class="wl-f-privacy-note">
      <span data-wl-copy="privacy"></span>
      <a href="/privacy" data-wl-copy="policy"></a>
    </p>
  `);

  status.insertAdjacentHTML('afterend', `
    <div class="wl-f-lead-panel" id="wl-f-lead-panel" hidden>
      <h3 data-wl-copy="title"></h3>
      <p data-wl-copy="intro"></p>

      <form id="wl-f-leadform">
        <label class="wl-f-field">
          <span data-wl-copy="name"></span>
          <input name="name" maxlength="100"
            autocomplete="name" required>
        </label>

        <p data-wl-copy="optional"></p>

        <label class="wl-f-field">
          <span data-wl-copy="email"></span>
          <input name="email" type="email"
            maxlength="254" autocomplete="email">
        </label>

        <label class="wl-f-field">
          <span data-wl-copy="phone"></span>
          <input name="whatsapp" type="tel"
            maxlength="25" autocomplete="tel"
            placeholder="+60">
        </label>

        <div class="wl-f-honeypot" aria-hidden="true">
          <input name="website" tabindex="-1"
            autocomplete="off">
        </div>

        <label class="wl-f-consent">
          <input name="consent" type="checkbox" required>
          <span data-wl-copy="consent"></span>
        </label>

        <p class="wl-f-privacy-note">
          <a href="/privacy" data-wl-copy="policy"></a>
        </p>

        <div class="wl-f-lead-actions">
          <button type="submit" data-wl-copy="connect"></button>
          <button type="button" class="wl-f-dismiss"
            data-wl-copy="skip"></button>
        </div>

        <p id="wl-f-leadstatus" aria-live="polite"></p>
      </form>
    </div>

    <button type="button" id="wl-f-again"
      data-wl-copy="again" hidden></button>
  `);

  const panel = section.querySelector('#wl-f-lead-panel');
  const leadForm = section.querySelector('#wl-f-leadform');
  const leadStatus = section.querySelector('#wl-f-leadstatus');
  const leadButton = leadForm.querySelector('[type="submit"]');
  const dismiss = leadForm.querySelector('.wl-f-dismiss');
  const again = section.querySelector('#wl-f-again');

  function syncCopy() {
    section.querySelectorAll('[data-wl-copy]').forEach(el => {
      el.textContent = t(el.dataset.wlCopy);
    });

    section.querySelectorAll('a[href^="/privacy"]').forEach(a => {
      const lang = language();
      a.href = '/privacy?lang=' +
        (lang === 'zh_tw' ? 'zh-Hant' :
          lang === 'zh' ? 'zh-Hans' : 'en');
    });

    if (statusKey) status.textContent = t(statusKey);
    if (leadStatusKey) leadStatus.textContent = t(leadStatusKey);
    if (wishBusy) wishButton.textContent = t('sending');
    if (leadBusy) leadButton.textContent = t('saving');
  }

  function showStatus(key, error = false) {
    statusKey = key;
    status.textContent = t(key);
    status.classList.toggle('wl-f-error', error);
  }

  function showLeadStatus(key, error = false) {
    leadStatusKey = key;
    leadStatus.textContent = t(key);
    leadStatus.classList.toggle('wl-f-error', error);
  }

  async function submit(payload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch('/api/wish', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      const result = await response.json();

      if (!response.ok || result.success !== true ||
          result.wishId !== payload.wishId) {
        throw new Error('Submission failed');
      }

      return result;
    } finally {
      clearTimeout(timer);
    }
  }

  function stars() {
    if (reduced) return;

    for (let i = 0; i < 18; i++) {
      const s = document.createElement('span');
      s.className = 'wl-f-spark';
      s.textContent = '✧';
      s.setAttribute('aria-hidden', 'true');
      s.style.left = (Math.random() * 90) + '%';
      s.style.bottom = '0';
      s.style.fontSize = (12 + Math.random() * 30) + 'px';
      s.style.animationDelay = (i * .04) + 's';
      section.append(s);
      setTimeout(() => s.remove(), 3000);
    }
  }

  // Replace only the original wish submission handler.
  form.onsubmit = async e => {
    e.preventDefault();

    const wish = input.value.trim();

    if (!wish || wishBusy || form.hidden) return;

    if (!wishId || pendingWish !== wish) {
      wishId = crypto.randomUUID();
      pendingWish = wish;
    }

    const originalButton = wishButton.textContent;
    wishBusy = true;
    wishButton.disabled = true;
    input.readOnly = true;
    wishButton.textContent = t('sending');
    showStatus('sending');

    try {
      await submit({
        action: 'wish',
        wishId,
        wish,
        language: language(),
        website: form.elements.website.value
      });

      showStatus('success');
      stars();

      input.value = '';
      form.hidden = true;
      panel.hidden = false;
      again.hidden = true;

    } catch {
      showStatus('error', true);
    } finally {
      wishBusy = false;
      wishButton.disabled = false;
      input.readOnly = false;
      wishButton.textContent = originalButton;
      syncCopy();
    }
  };

  leadForm.onsubmit = async e => {
    e.preventDefault();

    if (leadBusy || !wishId || panel.hidden) return;

    const fields = leadForm.elements;
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const whatsapp = fields.whatsapp.value
      .replace(/[\s()-]/g, '');

    if ((!email && !whatsapp) ||
        (whatsapp && !/^\+[0-9]{7,15}$/.test(whatsapp))) {
      showLeadStatus('contactError', true);
      return;
    }

    if (!name || !fields.consent.checked) return;

    leadBusy = true;
    leadButton.disabled = true;
    dismiss.disabled = true;
    leadButton.textContent = t('saving');
    showLeadStatus('saving');

    try {
      await submit({
        action: 'lead',
        wishId,
        name,
        email,
        whatsapp,
        consent: fields.consent.checked,
        website: fields.website.value
      });

      panel.hidden = true;
      again.hidden = false;
      leadForm.reset();
      showStatus('thanks');

    } catch {
      showLeadStatus('error', true);
    } finally {
      leadBusy = false;
      leadButton.disabled = false;
      dismiss.disabled = false;
      syncCopy();
    }
  };

  dismiss.onclick = () => {
    if (leadBusy) return;
    panel.hidden = true;
    leadForm.reset();
    again.hidden = false;
  };

  again.onclick = () => {
    wishId = null;
    pendingWish = '';
    statusKey = '';
    leadStatusKey = '';
    status.textContent = '';
    leadStatus.textContent = '';
    status.classList.remove('wl-f-error');
    leadStatus.classList.remove('wl-f-error');
    leadForm.reset();
    form.hidden = false;
    panel.hidden = true;
    again.hidden = true;
    input.focus();
  };

  new MutationObserver(syncCopy).observe(
    document.documentElement,
    { attributes: true, attributeFilter: ['lang'] }
  );

  syncCopy();
})();
