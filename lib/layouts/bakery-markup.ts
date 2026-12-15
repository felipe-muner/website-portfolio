// Okapi Bakehouse (/bakery): body markup of 8B's free bakery template
// (https://8b.com/templates/okapi/, MIT, see app/bakery/CREDITS.md), with the photos
// served from public/img/bakery. Generated from the template file; edit copy here.
// Rendered as static HTML: OkapiMotion (components/layouts/bakery) wires up the nav,
// forms and scroll motion on top of it.

export const OKAPI_MARKUP = String.raw`<header id="navigation" data-8b-section="navigation">
  <a class="nav__logo" href="#opening" aria-label="Okapi Bakehouse, back to the top">
    <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 28 18.5 11M17.5 31 25 14M24 31 29 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
    <span class="nav__word">Okapi</span><span class="nav__sub">Bake<br>house</span>
  </a>
  <nav class="nav__links" aria-label="Main">
    <a class="m-link-2" href="#october">This month</a>
    <a class="m-link-2" href="#steps">How boxes work</a>
    <a class="m-link-2" href="#cakes">Cakes</a>
    <a class="m-link-2" href="#faq">FAQ</a>
    <a class="m-link-2" href="#visit">Visit</a>
  </nav>
  <a class="m-btn-2 nav__cta" href="#october"><span class="m-btn-2__label">Pre-order a box</span><span class="m-btn-2__lid" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg></span></a>
  <button class="m-link-2 nav__toggle" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
  <div class="menu" id="menu" hidden>
    <button class="m-icon menu__close" type="button" aria-label="Close the menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <a class="menu__link" href="#october">This month</a>
    <a class="menu__link" href="#steps">How boxes work</a>
    <a class="menu__link" href="#cakes">Cakes</a>
    <a class="menu__link" href="#faq">FAQ</a>
    <a class="menu__link" href="#visit">Visit</a>
    <a class="m-btn" href="#october"><span class="m-btn__label">Pre-order a box</span><span class="m-btn__lid" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg></span></a>
  </div>
</header>

<main>
<section id="opening" data-8b-section="opening">
  <div class="o-inside m-surface" id="october">
    <div class="o-lidpanel o-print">
      <h1 class="m-text-2">Six bakes. One box. <span class="o-chip">Still warm.</span></h1>
      <p class="m-text">October’s six joined the counter on the 1st. Pre-order by 8&nbsp;pm, collect from 7&nbsp;am, or let us ride your box over to anywhere within three miles.</p>
      <a class="m-btn" href="#visit"><span class="m-btn__label">Build your box</span><span class="m-btn__lid" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg></span></a>
      <p class="m-text-4 o-lidnote">Picked by the 4&nbsp;am crew.</p>
    </div>
    <ul class="o-tray" data-8b-items=":scope > .m-card">
      <li class="m-card" style="--i: 0; --n: 6">
        <div class="m-card__photo"><img fetchpriority="high" src="/img/bakery/croissants-coffee.webp" alt="Butter croissants on a yellow plate beside a cup of coffee" width="800" height="1000"></div>
        <ul class="m-card__tags"><li class="m-badge-2">Classic</li><li class="m-badge">Vegetarian</li></ul>
        <h3 class="m-text-3">Butter croissant</h3>
        <p class="m-text m-card__copy">Seventy-two layers and one very early morning.</p>
        <span class="m-text-5 o-price">$4.50</span>
      </li>
      <li class="m-card">
        <div class="m-card__photo"><img src="/img/bakery/babka.webp" alt="A ring of chocolate babka on a white plate" width="800" height="1000"></div>
        <ul class="m-card__tags"><li class="m-badge-2">New</li><li class="m-badge">Nuts</li></ul>
        <h3 class="m-text-3">Chocolate hazelnut babka</h3>
        <p class="m-text m-card__copy">Twisted, glossy and impossible to share.</p>
        <span class="m-text-5 o-price">$7.00</span>
      </li>
      <li class="m-card">
        <div class="m-card__photo"><img src="/img/bakery/focaccia.webp" alt="Squares of olive oil focaccia stacked on a plate" width="800" height="1000" loading="lazy"></div>
        <ul class="m-card__tags"><li class="m-badge">Vegan</li></ul>
        <h3 class="m-text-3">Olive oil focaccia</h3>
        <p class="m-text m-card__copy">Dimpled by hand, finished with flaky salt.</p>
        <span class="m-text-5 o-price">$5.00</span>
      </li>
      <li class="m-card">
        <div class="m-card__photo"><img src="/img/bakery/cinnamon-swirls.webp" alt="Glazed cinnamon swirls cooling on a wire rack" width="800" height="1000" loading="lazy"></div>
        <ul class="m-card__tags"><li class="m-badge-2">New</li><li class="m-badge">Vegetarian</li></ul>
        <h3 class="m-text-3">Maple cinnamon swirl</h3>
        <p class="m-text m-card__copy">Maple glaze over a brown-sugar heart.</p>
        <span class="m-text-5 o-price">$4.75</span>
      </li>
      <li class="m-card">
        <div class="m-card__photo"><img src="/img/bakery/berry-tart.webp" alt="A berry tart on a blue plate on a café table" width="800" height="1000" loading="lazy"></div>
        <ul class="m-card__tags"><li class="m-badge">Seasonal</li></ul>
        <h3 class="m-text-3">Blackberry &amp; bay tart</h3>
        <p class="m-text m-card__copy">The last berries of summer on almond cream.</p>
        <span class="m-text-5 o-price">$6.00</span>
      </li>
      <li class="m-card">
        <div class="m-card__photo"><img src="/img/bakery/fig-tartlet.webp" alt="A fig tartlet on a white plate" width="800" height="1000" loading="lazy"></div>
        <ul class="m-card__tags"><li class="m-badge-2">New</li><li class="m-badge">Seasonal</li></ul>
        <h3 class="m-text-3">Fig &amp; honey tartlet</h3>
        <p class="m-text m-card__copy">Roasted figs, wildflower honey, short crust.</p>
        <span class="m-text-5 o-price">$5.50</span>
      </li>
    </ul>
  </div>
</section>
<section id="oven" data-8b-section="oven-list">
  <div class="m-surface ov">
    <h2 class="m-text-2 ov__title" data-8b-motion="pop" data-8b-split="chars">Out of the oven by 7</h2>
    <p class="m-text-4 ov__note" data-8b-motion="scribble">Everything on this list is baked before the doors open.</p>
    <ul class="ov__list" data-8b-items=":scope > li" data-8b-fixed="10">
      <li class="m-text-6 ov__item">Sourdough loaves</li>
      <li class="m-text-6 ov__item">Butter croissants</li>
      <li class="m-text-6 ov__item">Cardamom knots</li>
      <li class="m-text-6 ov__item">Chocolate babka</li>
      <li class="m-text-6 ov__item">Rosemary focaccia</li>
      <li class="m-text-6 ov__item">Salted cookies</li>
      <li class="m-text-6 ov__item">Seasonal galettes</li>
      <li class="m-text-6 ov__item">Morning buns</li>
      <li class="m-text-6 ov__item">Birthday cakes</li>
      <li class="m-text-6 ov__item">&amp; strong coffee</li>
    </ul>
  </div>
</section>

<section id="steps" data-8b-section="steps">
  <div class="m-surface st">
    <div class="st__head">
      <div>
        <h2 class="m-text-2" data-8b-motion="pop" data-8b-split="chars">Pre-order tonight, collect it warm</h2>
        <p class="m-text-4 st__note" data-8b-motion="scribble">Consider us your 4&nbsp;am alarm clock.</p>
      </div>
      <a class="m-btn" href="#visit"><span class="m-btn__label">Start a box</span><span class="m-btn__lid" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg></span></a>
    </div>
    <ol class="st__fan" data-8b-items=":scope > .st__card" data-8b-fixed="4">
      <li class="m-card st__card" style="--steps-li-m-card-rotate-4-from: -1.5deg; --steps-li-m-card-rotate-4-to: -4deg">
        <div class="m-card__photo"><img src="/img/bakery/cookie-box.webp" alt="An open box of assorted cookies" width="800" height="600" loading="lazy"></div>
        <span class="m-text-4 st__step">Step 1</span>
        <h3 class="m-text-3">Pick your six</h3>
        <p class="m-text m-card__copy">Choose any six from this month’s counter online, by 8&nbsp;pm the night before.</p>
      </li>
      <li class="m-card st__card" style="--steps-li-m-card-rotate-4-from: 1deg; --steps-li-m-card-rotate-4-to: 2.5deg">
        <div class="m-card__photo"><img src="/img/bakery/counter-loaves.webp" alt="Fresh loaves and rolls behind a bakery counter" width="800" height="600" loading="lazy"></div>
        <span class="m-text-4 st__step">Step 2</span>
        <h3 class="m-text-3">We bake at 4</h3>
        <p class="m-text m-card__copy">The crew shapes, proofs and bakes your box while the street is still asleep.</p>
      </li>
      <li class="m-card st__card" style="--steps-li-m-card-rotate-4-from: -0.5deg; --steps-li-m-card-rotate-4-to: -2deg">
        <div class="m-card__photo"><img src="/img/bakery/latte-croissant.webp" alt="A latte to go beside a croissant on a wooden table" width="800" height="600" loading="lazy"></div>
        <span class="m-text-4 st__step">Step 3</span>
        <h3 class="m-text-3">Collect from 7</h3>
        <p class="m-text m-card__copy">Your name is on the lid. Skip the line, grab a coffee, out in a minute.</p>
      </li>
      <li class="m-card st__card" style="--steps-li-m-card-rotate-4-from: 1.5deg; --steps-li-m-card-rotate-4-to: 3.5deg">
        <div class="m-card__photo"><img src="/img/bakery/danish-board.webp" alt="Danish pastries shared on a wooden board" width="800" height="600" loading="lazy"></div>
        <span class="m-text-4 st__step">Step 4</span>
        <h3 class="m-text-3">Share the box</h3>
        <p class="m-text m-card__copy">Office, park, kitchen table. Tell us which bake won; next month’s list listens.</p>
      </li>
    </ol>
  </div>
</section>

<section id="favourites" data-8b-section="bake-of-the-year">
  <div class="m-surface fv">
    <div class="fv__head">
      <h2 class="m-text-2" data-8b-motion="pop" data-8b-split="chars">Bake of the year</h2>
      <p class="m-text fv__lead">Every December our regulars vote. The winner keeps a spot on the counter for good, and its recipe card goes up by the till.</p>
      <p class="m-text-4 fv__note" data-8b-motion="scribble">Voting for 2026 opens December 1st.</p>
    </div>
    <ul class="fv__row" data-8b-items=":scope > li">
      <li class="fv__item" data-8b-motion="tumble" style="--tumble-rotate-from: 26deg; --tumble-rotate-to: 0deg">
        <div class="fv__frame"><img src="/img/bakery/brown-butter-cookies.webp" alt="A stack of brown-butter chocolate chip cookies" width="800" height="1000" loading="lazy"></div>
        <span class="m-burst fv__year" data-8b-motion="stamp">2025</span>
        <h3 class="m-text-3">Brown-butter cookie</h3>
        <p class="m-text fv__by">Crisp edge, soft middle, sea salt on top.</p>
      </li>
      <li class="fv__item" data-8b-motion="tumble" style="--tumble-rotate-from: 26deg; --tumble-rotate-to: 0deg">
        <div class="fv__frame"><img src="/img/bakery/sourdough.webp" alt="A dark-crusted sourdough loaf on a wooden board" width="800" height="1000" loading="lazy"></div>
        <span class="m-burst fv__year" data-8b-motion="stamp">2024</span>
        <h3 class="m-text-3">Country sourdough</h3>
        <p class="m-text fv__by">Thirty-six hours, a loud crust, an open crumb.</p>
      </li>
      <li class="fv__item" data-8b-motion="tumble" style="--tumble-rotate-from: 26deg; --tumble-rotate-to: 0deg">
        <div class="fv__frame"><img src="/img/bakery/morning-buns.webp" alt="Golden morning buns close together on a tray" width="800" height="1000" loading="lazy"></div>
        <span class="m-burst fv__year" data-8b-motion="stamp">2023</span>
        <h3 class="m-text-3">Morning bun</h3>
        <p class="m-text fv__by">Orange zest, cinnamon sugar, croissant dough.</p>
      </li>
      <li class="fv__item" data-8b-motion="tumble" style="--tumble-rotate-from: 26deg; --tumble-rotate-to: 0deg">
        <div class="fv__frame"><img src="/img/bakery/croissants-tray.webp" alt="Croissants fresh from the oven on a baking sheet" width="800" height="1000" loading="lazy"></div>
        <span class="m-burst fv__year" data-8b-motion="stamp">2022</span>
        <h3 class="m-text-3">Plain croissant</h3>
        <p class="m-text fv__by">The one that started the line out the door.</p>
      </li>
    </ul>
  </div>
</section>

<section id="shift" data-8b-section="morning-shift">
  <div class="m-surface sh">
    <div class="sh__aside">
      <div class="sh__sticky">
        <div class="sh__sun" aria-hidden="true"></div>
        <h2 class="m-text-2 sh__title"><span class="sh__chip">Who’s up at 4&nbsp;am?</span></h2>
        <p class="m-text sh__card">Four bakers, one oven the size of a small car and a radio nobody is allowed to touch. This is how every morning goes before you get here.</p>
      </div>
    </div>
    <ol class="sh__times" data-8b-items=":scope > li">
      <li class="sh__entry">
        <img src="/img/bakery/dough-hands.webp" alt="Hands working a piece of dough on a floured bench" width="600" height="600" loading="lazy">
        <div class="sh__text"><time class="m-text-5" datetime="04:00">4:00 am</time><h3 class="m-text-3">Ovens on, starter fed</h3><p class="m-text">The first person in lights the deck oven and feeds Gerald, our twelve-year-old sourdough starter.</p></div>
      </li>
      <li class="sh__entry">
        <img src="/img/bakery/flour-dusting.webp" alt="A baker dusting flour over shaped loaves" width="600" height="600" loading="lazy">
        <div class="sh__text"><time class="m-text-5" datetime="05:15">5:15 am</time><h3 class="m-text-3">Loaves shaped, buns rolled</h3><p class="m-text">Overnight dough is divided, shaped and scored. Every pre-ordered box gets its six set aside first.</p></div>
      </li>
      <li class="sh__entry">
        <img src="/img/bakery/croissant-racks.webp" alt="Racks full of golden croissants" width="600" height="600" loading="lazy">
        <div class="sh__text"><time class="m-text-5" datetime="06:20">6:20 am</time><h3 class="m-text-3">Croissants out</h3><p class="m-text">Racks roll out of the oven, the glaze goes on, and the boxes get their names on the lid.</p></div>
      </li>
      <li class="sh__entry">
        <img src="/img/bakery/pastry-counter.webp" alt="A counter covered in cinnamon rolls and pastries" width="600" height="600" loading="lazy">
        <div class="sh__text"><time class="m-text-5" datetime="07:00">7:00 am</time><h3 class="m-text-3">Doors open</h3><p class="m-text">The counter is full, the coffee is on and the first regular is already waiting outside.</p></div>
      </li>
    </ol>
  </div>
</section>

<section id="why" data-8b-section="why-okapi">
  <div class="m-surface wy">
    <svg class="wy__blobs" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true"><path d="M-40 520C80 430 210 470 300 560 390 650 330 760 460 820L-40 820ZM1480 -20C1360 40 1300 140 1340 250 1380 360 1300 430 1180 400 1060 370 980 250 1020 140 1060 30 1000 -20 960 -20Z"/></svg>
    <h2 class="sr-only">Why Okapi?</h2>
    <div class="wy__stage">
      <div class="wy__mark" aria-hidden="true">
        <svg class="wy__ring" viewBox="0 0 300 300"><defs><path id="wy-path" d="M150 150m-112 0a112 112 0 1 1 224 0a112 112 0 1 1-224 0"/></defs><circle cx="150" cy="150" r="70"/><text><textPath href="#wy-path" textLength="700" lengthAdjust="spacing">Why Okapi? · Why Okapi? · Why Okapi? ·</textPath></text></svg>
        <svg class="wy__logo" viewBox="0 0 40 40"><path d="M11 28 18.5 11M17.5 31 25 14M24 31 29 20" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>
      </div>
      <ul class="wy__stickers" data-8b-items=":scope > li">
        <li class="m-text-6 wy__sticker" style="--why-li-m-text-6-rotate-from: 28deg; --why-li-m-text-6-rotate-to: -5deg">Real butter, always</li>
        <li class="m-text-6 wy__sticker" style="--why-li-m-text-6-rotate-from: -28deg; --why-li-m-text-6-rotate-to: 4deg">Flour from one farm</li>
        <li class="m-text-6 wy__sticker" style="--why-li-m-text-6-rotate-from: 28deg; --why-li-m-text-6-rotate-to: 3deg">Never sold day-old</li>
        <li class="m-text-6 wy__sticker" style="--why-li-m-text-6-rotate-from: -28deg; --why-li-m-text-6-rotate-to: -4deg">Free delivery, 3 miles</li>
        <li class="m-text-6 wy__sticker" style="--why-li-m-text-6-rotate-from: 28deg; --why-li-m-text-6-rotate-to: -2.5deg">Vegan bakes daily</li>
        <li class="m-text-6 wy__sticker" style="--why-li-m-text-6-rotate-from: -28deg; --why-li-m-text-6-rotate-to: 5deg">Coffee from next door</li>
      </ul>
    </div>
  </div>
</section>

<section id="reviews" data-8b-section="reviews">
  <h2 class="sr-only">What the regulars say</h2>
  <div class="rv__band rv__band--a">
    <div class="rv__track" data-loop>
      <ul class="rv__row" data-8b-items=":scope > li">
        <li class="m-text-6 rv__quote"><span>“The cardamom knot ruined every other bun for me.” <span class="rv__who">Priya, Tuesdays</span></span></li>
        <li class="m-text-6 rv__quote"><span>“I order at 11 pm in my pajamas and it’s warm at 7.” <span class="rv__who">Marcus</span></span></li>
        <li class="m-text-6 rv__quote"><span>“They know my kid’s name and his cookie.” <span class="rv__who">Dana</span></span></li>
      </ul>
    </div>
  </div>
  <div class="rv__band rv__band--b">
    <div class="rv__track" data-loop>
      <ul class="rv__row" data-8b-items=":scope > li">
        <li class="m-text-6 rv__quote"><span>“The babka did not survive the walk home.” <span class="rv__who">Theo</span></span></li>
        <li class="m-text-6 rv__quote"><span>“Best focaccia this side of the river. I checked.” <span class="rv__who">Lou</span></span></li>
        <li class="m-text-6 rv__quote"><span>“Our office meetings start on time now.” <span class="rv__who">Ren, office platters</span></span></li>
      </ul>
    </div>
  </div>
</section>

<section id="cakes" data-8b-section="cakes-and-catering">
  <div class="ck__head">
    <h2 class="m-text-2" data-8b-motion="pop" data-8b-split="chars">Cakes that make the room go quiet</h2>
    <p class="m-text ck__lead">Birthdays, weddings, a Tuesday that needs it. Any cake with 48 hours’ notice; office platters for 10 to 80 people with a day’s notice.</p>
  </div>
  <div class="ck__frame">
    <div class="ck__fill" aria-hidden="true"></div>
    <p class="m-text-4 ck__quote ck__quote--a">“The rainbow cake made a six-year-old cry, in the good way.” Jess</p>
    <article class="ck__card">
      <div class="ck__photo"><img src="/img/bakery/rainbow-cake.webp" alt="A round celebration cake piped with rainbow frosting" width="800" height="1000" loading="lazy"></div>
      <span class="m-burst ck__burst" data-8b-motion="stamp">48h notice</span>
      <h3 class="m-text-3">Celebration cakes</h3>
      <p class="m-text">Three layers, your flavors, your words piped on top. From $48 for a six-inch.</p>
      <a class="m-btn" href="#visit"><span class="m-btn__label">Order a cake</span><span class="m-btn__lid" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg></span></a>
    </article>
    <p class="m-text-4 ck__quote ck__quote--b">“Fed sixty people at our launch. Not one crumb left on the boards.” Omar</p>
    <figure class="ck__platter"><img src="/img/bakery/catering-box.webp" alt="An open catering box of pastries, waffles and sweets" width="600" height="600" loading="lazy"><figcaption class="m-text-5">Office platters from $65</figcaption></figure>
  </div>
</section>

<section id="faq" data-8b-section="faq">
  <svg class="fq__blobs" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true"><path d="M-60 120C120 60 260 160 240 320 220 480 60 520 120 700 160 820 60 900-60 900ZM1500 300C1320 260 1180 360 1220 500 1260 640 1400 640 1380 800 1370 880 1440 920 1500 920Z"/></svg>
  <h2 class="m-text-2" data-8b-motion="pop" data-8b-split="chars">Fair questions</h2>
  <p class="m-text-4 fq__note" data-8b-motion="scribble">Asked at the counter at least once a day.</p>
  <div class="fq__list" data-8b-items=":scope > details">
    <details class="fq__item"><summary><span class="m-text-3 fq__q">When do I need to pre-order a box?</span><span class="fq__icon" aria-hidden="true"></span></summary><p class="m-text">By 8&nbsp;pm the night before. Orders after that go into the next morning’s bake, and we’ll tell you which day.</p></details>
    <details class="fq__item"><summary><span class="m-text-3 fq__q">Can I mix the six?</span><span class="fq__icon" aria-hidden="true"></span></summary><p class="m-text">Any six from this month’s list, up to two of the same bake. Breads count as one item each.</p></details>
    <details class="fq__item"><summary><span class="m-text-3 fq__q">Do you deliver?</span><span class="fq__icon" aria-hidden="true"></span></summary><p class="m-text">Within three miles of the shop, between 7 and 10&nbsp;am, free on boxes, cakes and platters.</p></details>
    <details class="fq__item"><summary><span class="m-text-3 fq__q">What about allergies?</span><span class="fq__icon" aria-hidden="true"></span></summary><p class="m-text">Every month has a vegan bake and a gluten-free one. We bake with nuts and wheat every day, so we can’t promise a free-from kitchen.</p></details>
  </div>
  <a class="m-link fq__more" href="#visit">Still wondering? Ask the bakers</a>
</section>

<section id="gift" data-8b-section="gift-boxes">
  <div class="m-surface gf">
    <div class="gf__copy">
      <h2 class="m-text-2" data-8b-motion="pop" data-8b-split="chars">Give someone a better morning</h2>
      <p class="m-text">Gift a box of six or a cake. They choose the day and the bakes; you take the credit. The card arrives by email the minute you order, or in a printed sleeve from the counter.</p>
      <a class="m-btn" href="#visit"><span class="m-btn__label">Buy a gift card</span><span class="m-btn__lid" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg></span></a>
    </div>
    <div class="gf__object">
      <img class="gf__photo" src="/img/bakery/cookie-gift-box.webp" alt="A dark box filled with cookies" width="600" height="750" loading="lazy">
      <div class="gf__card">
        <span class="gf__brand m-text-5"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 28 18.5 11M17.5 31 25 14M24 31 29 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>Okapi Bakehouse gift card</span>
        <strong class="m-text-3">A box of six, on us.</strong>
      </div>
      <div class="gf__sleeve"><p class="m-text-4">For you, from the 4&nbsp;am crew</p></div>
    </div>
  </div>
</section>

<section id="visit" data-8b-section="contact">
  <div class="vs__info">
    <h2 class="m-text-2" data-8b-motion="pop" data-8b-split="chars">Come by, or just ask</h2>
    <address class="m-text-3 vs__addr">1 Example Avenue<br>Portland, OR 97200</address>
    <dl class="vs__hours">
      <div><dt class="m-text-5">Tue – Fri</dt><dd class="m-text">7&nbsp;am – 3&nbsp;pm</dd></div>
      <div><dt class="m-text-5">Sat – Sun</dt><dd class="m-text">7:30&nbsp;am – 2&nbsp;pm</dd></div>
      <div><dt class="m-text-5">Monday</dt><dd class="m-text">Closed, the oven rests</dd></div>
    </dl>
    <p class="m-text vs__contact"><a data-8b-placeholder="phone" class="m-link" href="tel:+15030000000">(503) 000-0000</a> · <a data-8b-placeholder="email" class="m-link" href="mailto:hello@okapi.example">hello@okapi.example</a></p>
    <figure class="vs__photo" data-8b-motion="tumble" style="--tumble-rotate-from: 22deg; --tumble-rotate-to: -4deg"><img src="/img/bakery/counter-lamps.webp" alt="The bakery counter lined with bread and pastries under warm lamps" width="800" height="600" loading="lazy"></figure>
  </div>
  <form data-8b-placeholder="form" class="vs__form" action="#" method="post">
    <h3 class="m-text-3">Order a box, a cake or a platter</h3>
    <label class="m-text-5" for="vs-name">Your name</label>
    <input class="m-field" id="vs-name" name="name" type="text" autocomplete="name" required>
    <label class="m-text-5" for="vs-email">Email</label>
    <input class="m-field" id="vs-email" name="email" type="email" autocomplete="email" required>
    <label class="m-text-5" for="vs-what">What are we baking?</label>
    <select class="m-field" id="vs-what" name="what">
      <option>A box of six</option>
      <option>A celebration cake</option>
      <option>An office platter</option>
      <option>A gift card</option>
    </select>
    <label class="m-text-5" for="vs-note">Day, flavors, anything else</label>
    <textarea class="m-field" id="vs-note" name="note" rows="4"></textarea>
    <button class="m-btn" type="submit"><span class="m-btn__label">Send it to the bakers</span><span class="m-btn__lid" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg></span></button>
    <p class="m-text vs__status" role="status" hidden>Thanks! A baker will reply before tomorrow’s first batch.</p>
  </form>
</section>
</main>
<footer id="footer" data-8b-section="footer">
  <div class="ft">
    <div class="ft__brand">
      <p class="m-text-6 ft__word" style="--len:5" data-8b-motion="pop" data-8b-split="chars">Okapi</p>
      <p class="m-text ft__tag">Bakehouse and coffee counter, 1 Example Avenue, Portland.</p>
    </div>
    <form data-8b-placeholder="form" class="ft__news" action="#" method="post">
      <label class="m-text-5" for="ft-email">Get the 1st-of-the-month list by email</label>
      <div class="ft__row">
        <input class="m-field" id="ft-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
        <button class="m-btn-2" type="submit"><span class="m-btn-2__label">Subscribe</span><span class="m-btn-2__lid" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg></span></button>
      </div>
      <p class="m-text ft__status" role="status" hidden>You’re on the list. See you on the 1st.</p>
    </form>
    <nav class="ft__links" aria-label="Footer">
      <a class="m-link" href="#october">This month</a>
      <a class="m-link" href="#steps">How boxes work</a>
      <a class="m-link" href="#cakes">Cakes &amp; platters</a>
      <a class="m-link" href="#gift">Gift cards</a>
      <a class="m-link" href="#faq">FAQ</a>
      <a class="m-link" href="#visit">Visit</a>
    </nav>
    <div class="ft__social">
      <a data-8b-placeholder="social" class="m-icon" href="https://www.instagram.com/" aria-label="Okapi Bakehouse on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/></svg></a>
      <a data-8b-placeholder="social" class="m-icon" href="https://www.tiktok.com/" aria-label="Okapi Bakehouse on TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 3.5v11a3.5 3.5 0 1 1-3.5-3.5"/><path d="M13.5 3.5c.6 2.6 2.6 4.4 5 4.6"/></svg></a>
      <a data-8b-placeholder="email" class="m-icon" href="mailto:hello@okapi.example" aria-label="Email Okapi Bakehouse"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg></a>
    </div>
    <div class="ft__small m-text">
      <span>© 2026 Okapi Bakehouse. Baked in Portland at an unreasonable hour. · Design: <a href="https://8b.com/" style="color:inherit" data-8b-credit>8B</a></span>
      <span><a class="m-link" href="#visit">Privacy</a> · <a class="m-link" href="#visit">Terms</a></span>
    </div>
  </div>
</footer>
`;
