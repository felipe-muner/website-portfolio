// Markup of the Ballast gym template (/gym/v7). Structure and design: Arcline, 8B's free fitness
// template (MIT, see app/gym/v7/CREDITS.md). Copy, photos, plans and timetable are rewritten for a
// fictional multi-discipline gym. Keep the ids, data-8b-* attributes and --len values: the styles
// and BallastMotion read them (--len is the character count of that display line).
export const BALLAST_MARKUP = `
<header id="navigation" data-8b-section="navigation">
  <div class="nav__bar" data-8b-bar="hide" data-8b-bar-after="184px">
    <a class="nav__logo" href="#opening" aria-label="Ballast, back to the top">ballast</a>
    <p class="nav__line m-text-4">Five ways to train, one roof</p>
    <nav aria-label="Main">
      <ul class="nav__links" data-8b-items>
        <li><a class="m-link" href="#method">How it works</a></li>
        <li><a class="m-link" href="#disciplines">Training</a></li>
        <li><a class="m-link" href="#lab">The floor</a></li>
        <li><a class="m-link" href="#week">Week</a></li>
        <li><a class="m-link" href="#membership">Prices</a></li>
        <li><a class="m-link" href="#faq">FAQ</a></li>
      </ul>
    </nav>
    <a class="m-btn nav__cta" href="#contact"><span class="m-btn__label">Book a session</span></a>
    <button class="m-iconbtn nav__menu" type="button" popovertarget="menu"><span class="sr-only">Open the menu</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 9h16M4 15h16"/></svg></button>
  </div>
  <div class="menu" id="menu" popover>
    <button class="m-iconbtn menu__close" type="button" popovertarget="menu" popovertargetaction="hide" autofocus><span class="sr-only">Close the menu</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <nav aria-label="Menu">
      <ul class="menu__links" data-8b-items>
        <li><a class="m-text-3" href="#method">How it works</a></li>
        <li><a class="m-text-3" href="#disciplines">Training</a></li>
        <li><a class="m-text-3" href="#lab">The floor</a></li>
        <li><a class="m-text-3" href="#week">Week</a></li>
        <li><a class="m-text-3" href="#membership">Prices</a></li>
        <li><a class="m-text-3" href="#faq">FAQ</a></li>
        <li><a class="m-text-3" href="#contact">Contact</a></li>
      </ul>
    </nav>
    <a class="m-btn-2 menu__cta" href="#contact"><span class="m-btn__label">Book a session</span></a>
  </div>
</header>
<main>
<section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
  <div class="op-s1">
    <div class="op-ground" aria-hidden="true"></div>
    <div class="op-frame">
      <div class="op-slide m-slide-2">
        <div class="op-photo"><img src="/img/ballast/hero-back-squat.webp" alt="Athlete seen from behind with a loaded barbell across the shoulders" width="1200" height="801" fetchpriority="high"></div>
        <div class="op-ring" aria-hidden="true"><span class="op-ring__orb m-orb"></span></div>
        <h1 class="op-title m-text-2" id="opening-title">
          <span class="op-line op-line--1" style="--len:8"><span class="op-line__in">Heavy is</span></span>
          <span class="op-line op-line--2" style="--len:7"><span class="op-line__in">a place</span></span>
          <span class="op-line op-line--3" style="--len:8"><span class="op-line__in">to start</span></span>
        </h1>
        <div class="op-meta">
          <p class="m-text-5">An island gym for strength, cross-training, race prep, Muay Thai and mobility. Come for a day, a month or the whole season.</p>
          <div class="op-actions">
            <a class="m-btn-2" href="#contact"><span class="m-btn__label">Book a session</span></a>
            <a class="m-link" href="#membership">See prices</a>
          </div>
        </div>
        <div class="op-dim" aria-hidden="true"></div>
      </div>
    </div>
  </div>
  <div class="op-s2">
    <div class="op-card m-slide-3">
      <h2 class="op-title2 m-text-2" style="--len:14">Under one roof</h2>
      <span class="op-orb m-orb" aria-hidden="true"></span>
      <img class="op-chip m-chip" src="/img/ballast/chip-rings.webp" alt="" width="400" height="400" loading="lazy">
      <div class="op-cols">
        <p class="m-text">The open floor, the class room, the ring and the mats share one front desk. One timetable covers them all.</p>
        <p class="m-text">First pull-up or tenth competition, the coaching is the same: learn the movement, then add the weight.</p>
        <a class="m-link" href="#method">How it works</a>
      </div>
    </div>
  </div>
</section>
<section id="method" class="l-sec" data-8b-section="method" aria-labelledby="method-title">
  <div class="mt-slide m-slide">
    <div class="mt-side">
      <span class="mt-orb m-orb" aria-hidden="true"></span>
      <ol class="mt-steps" data-8b-items data-8b-fixed="3" data-8b-motion="rise" data-8b-enter="86%">
        <li><span class="mt-num m-text-4">01</span><h3 class="m-text-6">Walk in</h3><p class="m-text">A coach shows you the floor, asks what hurts and what you want, and finds your starting weights.</p></li>
        <li><span class="mt-num m-text-4">02</span><h3 class="m-text-6">Learn</h3><p class="m-text">Two coached basics sessions: squat, hinge, press, pull. No clock and no leaderboard.</p></li>
        <li><span class="mt-num m-text-4">03</span><h3 class="m-text-6">Load</h3><p class="m-text">The bar gets heavier when the movement holds. Every set goes in your log, so you can see it.</p></li>
      </ol>
    </div>
    <div class="mt-main">
      <h2 class="mt-title m-text-3" id="method-title">
        <span class="mt-row">Start <span class="mt-gap"><img class="mt-chip m-chip" src="/img/ballast/chip-hands.webp" alt="" width="240" height="240" loading="lazy"></span> <span class="mt-after">light.</span></span>
        <span class="mt-row">Own <span class="mt-gap"><img class="mt-chip m-chip" src="/img/ballast/chip-curl.webp" alt="" width="240" height="240" loading="lazy"></span> <span class="mt-after">the</span></span>
        <span class="mt-row">lift <span class="mt-gap"><img class="mt-chip m-chip" src="/img/ballast/chip-deadlift.webp" alt="" width="240" height="240" loading="lazy"></span></span>
      </h2>
      <div class="mt-foot">
        <p class="m-text-5">Most people arrive with one bag and no plan. You leave the first session with a plan for your stay, whether that is five days or five months.</p>
        <a class="m-btn" href="#lab"><span class="m-btn__label">Inside the gym</span></a>
      </div>
    </div>
  </div>
</section>
<section id="disciplines" class="l-sec" data-8b-section="disciplines" aria-labelledby="disciplines-title">
  <div class="ds-slide m-slide">
    <h2 class="ds-title m-text-3" id="disciplines-title" style="--len:20" data-8b-motion="streak"><span>Lift.</span> <span>Strike.</span> <span>Breathe.</span></h2>
    <div class="ds-grid" data-8b-items data-8b-box="disciplines-grid">
      <figure class="ds-tile ds-tile--lift" data-8b-box="disciplines-tile" style="--disciplines-tilt: -8"><img src="/img/ballast/tile-plates.webp" alt="Weight plates stacked on a gym floor beside a loaded bar" width="600" height="636" loading="lazy"><figcaption class="m-badge">Strength</figcaption></figure>
      <div class="ds-tile ds-tile--mark" aria-hidden="true" data-8b-box="disciplines-tile" style="--disciplines-tilt: 5"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></div>
      <figure class="ds-tile ds-tile--run" data-8b-box="disciplines-tile" style="--disciplines-tilt: -3"><img src="/img/ballast/tile-sled.webp" alt="Athlete leaning into a loaded sled push" width="900" height="600" loading="lazy"><figcaption class="m-badge">Race prep</figcaption></figure>
      <div class="ds-copy">
        <p class="m-text">Barbell, sled, rings, pads, mat. Five kinds of training on one timetable, and all of them are open to beginners.</p>
        <p class="m-text">Mix them. Two heavy days, one round of pads and one slow hour on the mat is a good week.</p>
      </div>
      <figure class="ds-tile ds-tile--ride" data-8b-box="disciplines-tile" style="--disciplines-tilt: 9"><img src="/img/ballast/tile-pullup.webp" alt="Athlete hanging at the top of a pull-up, seen from behind" width="800" height="1000" loading="lazy"><figcaption class="m-badge">Cross-training</figcaption></figure>
      <figure class="ds-tile ds-tile--swim" data-8b-box="disciplines-tile" style="--disciplines-tilt: -6"><img src="/img/ballast/tile-boxer.webp" alt="Boxer in white gloves holding guard beside a heavy bag" width="900" height="600" loading="lazy"><figcaption class="m-badge">Muay Thai</figcaption></figure>
      <figure class="ds-tile ds-tile--kit" data-8b-box="disciplines-tile" style="--disciplines-tilt: 3"><img src="/img/ballast/tile-shoe.webp" alt="Hand gripping a barbell beside a training shoe" width="500" height="469" loading="lazy"><figcaption class="m-badge">Open gym</figcaption></figure>
      <figure class="ds-tile ds-tile--court" data-8b-box="disciplines-tile" style="--disciplines-tilt: -10"><img src="/img/ballast/tile-warrior.webp" alt="Class holding a warrior pose in a bright studio" width="900" height="600" loading="lazy"><figcaption class="m-badge">Mobility</figcaption></figure>
      <a class="ds-tile ds-tile--link" href="#week" data-8b-box="disciplines-tile" style="--disciplines-tilt: 6"><svg aria-hidden="true" viewBox="0 0 52 52"><circle cx="26" cy="26" r="25"/><path d="M18 26h16M28 20l6 6-6 6"/></svg><span class="m-text-4">See a training week</span></a>
      <p class="ds-note m-text-6">Bring shoes and water. We bring the bars, the pads and a coach who learns your name.</p>
    </div>
  </div>
</section>
<section id="coaches" class="l-sec" data-8b-section="coaches" aria-labelledby="coaches-title">
  <div class="co-slide m-slide-3">
    <svg class="co-ring" data-8b-motion="orbit" viewBox="0 0 400 400" aria-hidden="true" data-8b-items><circle cx="200" cy="200" r="199" pathLength="1"/><circle cx="200" cy="200" r="140" pathLength="1"/></svg>
    <div class="co-head">
      <h2 class="m-text-3" id="coaches-title" data-8b-motion="streak">Coached by people who still train</h2>
      <p class="m-text-5">Classes are capped at twelve, so someone is always watching your back. You will see the coaches training on the same floor.</p>
    </div>
    <ul class="co-list" data-8b-items>
      <li class="co-person"><figure><div class="co-photo"><img data-8b-motion="focus" data-8b-enter="85%" src="/img/ballast/coach-1.webp" alt="Portrait of coach Tunde Bako with his arms crossed" width="600" height="750" loading="lazy"></div><figcaption><strong class="m-text-6">Tunde Bako</strong><span class="m-text-4">Head coach · strength</span></figcaption></figure></li>
      <li class="co-person"><figure><div class="co-photo"><img data-8b-motion="focus" data-8b-enter="85%" src="/img/ballast/coach-2.webp" alt="Portrait of coach Marina Alves looking over her shoulder" width="600" height="900" loading="lazy"></div><figcaption><strong class="m-text-6">Marina Alves</strong><span class="m-text-4">Cross-training and race prep</span></figcaption></figure></li>
      <li class="co-person"><figure><div class="co-photo"><img data-8b-motion="focus" data-8b-enter="85%" src="/img/ballast/coach-3.webp" alt="Coach Rafa Moreno in profile, smiling, in a dark studio" width="600" height="900" loading="lazy"></div><figcaption><strong class="m-text-6">Rafa Moreno</strong><span class="m-text-4">Muay Thai and boxing</span></figcaption></figure></li>
      <li class="co-person"><figure><div class="co-photo"><img data-8b-motion="focus" data-8b-enter="85%" src="/img/ballast/coach-4.webp" alt="Coach Ivy Laurent stretching before a session" width="600" height="900" loading="lazy"></div><figcaption><strong class="m-text-6">Ivy Laurent</strong><span class="m-text-4">Mobility and gymnastics</span></figcaption></figure></li>
    </ul>
  </div>
</section>
<section id="lab" class="l-sec" data-8b-section="lab" aria-labelledby="lab-title">
  <div class="lb-slide m-slide-2">
    <div class="lb-text">
      <h2 class="m-text-3" id="lab-title">What is on the floor</h2>
      <p class="m-text-5">Enough racks that you rarely wait, and a room for each kind of training so classes never take the floor from you.</p>
      <p class="m-text">Open seven days a week. Showers, lockers and cold drinking water are free for everyone who trains.</p>
      <a class="m-link" href="#contact">Book a look around</a>
    </div>
    <div class="lb-stage">
      <div class="lb-lens"><img src="/img/ballast/floor-bright.webp" alt="Bright gym floor with dumbbell racks, benches and cable machines" width="1200" height="800" loading="lazy"></div>
      <svg class="lb-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49.5" pathLength="1"/></svg>
      <ul class="lb-notes" data-8b-items data-8b-fixed="4">
        <li class="lb-note" style="--a:-38deg"><strong class="m-text-6">Free weights</strong><span class="m-text-4">Six racks, dumbbells to 50 kg</span></li>
        <li class="lb-note" style="--a:38deg"><strong class="m-text-6">Class room</strong><span class="m-text-4">Rowers, rings, sleds and turf</span></li>
        <li class="lb-note" style="--a:142deg"><strong class="m-text-6">Ring and bags</strong><span class="m-text-4">Pads and gloves to borrow</span></li>
        <li class="lb-note" style="--a:218deg"><strong class="m-text-6">Ice and steam</strong><span class="m-text-4">Out the back, in the shade</span></li>
      </ul>
    </div>
  </div>
</section>
<section id="week" class="l-sec" data-8b-section="week" aria-labelledby="week-title">
  <div class="wk-stage">
    <div class="wk-head">
      <h2 class="m-text-3" id="week-title" data-8b-motion="streak">A week at Ballast</h2>
      <p class="m-text-5">Classes run early and late, around the heat. The open floor never closes for a class, so you can always just lift.</p>
    </div>
    <div class="wk-view" data-8b-box="week-view@section">
      <ol class="wk-track" data-8b-items data-8b-box="week-track@section">
        <li class="wk-day m-slide"><h3 class="m-text-6">Monday</h3><p class="m-text-5">Strength: lower body</p><p class="m-text wk-time">07:00 and 17:30 · Open floor</p><p class="m-text">Squat, hinge and carry. Three lifts, done properly, with a coach on the platform.</p><div class="wk-photo"><img src="/img/ballast/week-deadlift.webp" alt="Lifter setting up a deadlift on dark rubber tiles" width="600" height="400" loading="lazy"></div></li>
        <li class="wk-day m-slide"><h3 class="m-text-6">Tuesday</h3><p class="m-text-5">Cross-training</p><p class="m-text wk-time">07:00 and 18:00 · Class room</p><p class="m-text">Skill first, then twelve honest minutes on the clock, scaled to you.</p><div class="wk-photo"><img src="/img/ballast/week-ropes.webp" alt="Athlete driving battle ropes in an open concrete hall" width="600" height="400" loading="lazy"></div></li>
        <li class="wk-day m-slide"><h3 class="m-text-6">Wednesday</h3><p class="m-text-5">Muay Thai pads</p><p class="m-text wk-time">08:00 and 17:00 · The ring</p><p class="m-text">Stance, jab, teep. Five rounds on pads and a lot of laughing at your own shins.</p><div class="wk-photo"><img src="/img/ballast/week-pads.webp" alt="Fighter in red gloves working pads with a trainer" width="600" height="400" loading="lazy"></div></li>
        <li class="wk-day m-slide"><h3 class="m-text-6">Thursday</h3><p class="m-text-5">Race prep</p><p class="m-text wk-time">06:30 and 17:30 · Turf and road</p><p class="m-text">Sled, row, run, repeat: pacing for race day, in groups of four.</p><div class="wk-photo"><img src="/img/ballast/week-run.webp" alt="Runner in motion against a blurred street" width="600" height="400" loading="lazy"></div></li>
        <li class="wk-day wk-day--rest m-slide"><h3 class="m-text-6">Friday</h3><p class="m-text-5">Ice and steam</p><p class="m-text wk-time">Any time · Out the back</p><p class="m-text">The day the training turns into strength. Plunge, sweat, or just go to the beach.</p><div class="wk-photo"><img src="/img/ballast/week-steam.webp" alt="Dark wooden sauna with a bench and a window" width="600" height="400" loading="lazy"></div></li>
        <li class="wk-day m-slide"><h3 class="m-text-6">Saturday</h3><p class="m-text-5">Team session</p><p class="m-text wk-time">09:00 · Whole gym</p><p class="m-text">Teams of three, one long workout, coffee after. Bring whoever you came with.</p><div class="wk-photo"><img src="/img/ballast/week-floor.webp" alt="Empty gym floor with a loaded rack in morning light" width="600" height="400" loading="lazy"></div></li>
        <li class="wk-day m-slide"><h3 class="m-text-6">Sunday</h3><p class="m-text-5">Slow mobility</p><p class="m-text wk-time">10:00 · The mats</p><p class="m-text">One quiet hour for hips, shoulders and everything the week left tight.</p><div class="wk-photo"><img src="/img/ballast/week-fold.webp" alt="Person folding forward over straight legs on a mat" width="600" height="400" loading="lazy"></div></li>
      </ol>
    </div>
    <div class="wk-progress" aria-hidden="true"><span></span></div>
  </div>
</section>
<section id="stories" class="l-sec" data-8b-section="stories" aria-labelledby="stories-title">
  <div class="st-slide m-slide-3">
    <h2 class="st-label m-text-6" id="stories-title">From the people who train here</h2>
    <figure class="st-main">
      <blockquote data-8b-motion="streak" data-from="left"><p class="m-text-7"><img class="st-chip m-chip" data-8b-motion="focus" data-8b-enter="85%" src="/img/ballast/chip-member.webp" alt="Portrait of a member on a running track" width="240" height="240" loading="lazy">“I came for one week and a day pass. Three months later I pulled twice my bodyweight, and the whole morning class stopped to watch.”</p></blockquote>
      <figcaption class="m-text-4">Nora Lind · member since March</figcaption>
    </figure>
    <ul class="st-notes" data-8b-items data-8b-motion="rise" data-8b-enter="86%">
      <li><p class="m-text">“I had never touched a barbell. Nobody made that feel like a problem.”</p><p class="m-text-4">Sami Haddou · open gym</p></li>
      <li><p class="m-text">“Pads at eight, work at ten, sea at five. I stopped looking for another gym.”</p><p class="m-text-4">Giulia Conti · Muay Thai</p></li>
    </ul>
  </div>
</section>
<section id="recovery" class="l-sec" data-8b-section="recovery" aria-labelledby="recovery-title">
  <div class="rc-slide m-slide">
    <div class="rc-text">
      <h2 class="m-text-3" id="recovery-title"><span class="rc-row">Recovery</span> <span class="rc-row">is part of</span> <span class="rc-row">the rep</span></h2>
      <p class="m-text-5">You get stronger after the session, not during it. Ice, steam and shade are out the back and included in every pass.</p>
      <ul class="rc-list" data-8b-items>
        <li><strong class="m-text-6">Ice bath</strong><span class="m-text">Three minutes. The first one is the longest.</span></li>
        <li><strong class="m-text-6">Steam room</strong><span class="m-text">Lemongrass steam, open until we close.</span></li>
        <li><strong class="m-text-6">Massage</strong><span class="m-text">Thai massage by the hour, booked at the desk.</span></li>
        <li><strong class="m-text-6">The sea</strong><span class="m-text">Four minutes by scooter. Best recovery we have.</span></li>
      </ul>
    </div>
    <div class="rc-window">
      <div class="rc-sky" aria-hidden="true"><div class="rc-cool"></div><span class="rc-sun m-orb"></span></div>
      <div class="rc-sea"><img src="/img/ballast/recovery-sea.webp" alt="Calm blue water, pale in the distance, with slow rings spreading across it" width="900" height="600" loading="lazy"></div>
    </div>
  </div>
</section>
<section id="membership" class="l-sec" data-8b-section="membership" aria-labelledby="membership-title">
  <div class="mb-slide m-slide">
    <svg class="mb-ring" data-8b-motion="orbit" viewBox="0 0 400 400" aria-hidden="true" data-8b-items><circle cx="200" cy="200" r="199" pathLength="1"/><circle cx="200" cy="200" r="150" pathLength="1"/></svg>
    <div class="mb-head">
      <h2 class="m-text-3" id="membership-title" data-8b-motion="streak">Prices</h2>
      <p class="m-text-5">Ice, steam and showers are in every pass. No joining fee and no contract: each pass is one payment.</p>
    </div>
    <div class="mb-plans" data-8b-items data-8b-motion="rise" data-8b-enter="86%">
      <article class="mb-plan">
        <h3 class="m-text-6">Day</h3>
        <p class="mb-price"><strong class="m-text-3">฿350</strong><span class="m-text-4">one day</span></p>
        <p class="mb-for m-text">For a layover or a first look.</p>
        <ul class="mb-inc"><li class="m-text">Open floor, all day</li><li class="m-text">One class of your choice</li><li class="m-text">Ice bath and steam room</li><li class="m-text">Towel and locker</li></ul>
        <a class="m-btn" href="#contact"><span class="m-btn__label">Get a day pass</span></a>
      </article>
      <article class="mb-plan mb-plan--featured">
        <h3 class="m-text-6">Everything</h3>
        <p class="mb-price"><strong class="m-text-3">฿4,900</strong><span class="m-text-4">one month</span></p>
        <p class="mb-for m-text">For people who want every class.</p>
        <ul class="mb-inc"><li class="m-text">Open floor without limits</li><li class="m-text">Every class on the timetable</li><li class="m-text">Two coached basics sessions</li><li class="m-text">A written plan for your stay</li></ul>
        <a class="m-btn-2" href="#contact"><span class="m-btn__label">Start Everything</span></a>
      </article>
      <article class="mb-plan">
        <h3 class="m-text-6">Floor</h3>
        <p class="mb-price"><strong class="m-text-3">฿2,400</strong><span class="m-text-4">one month</span></p>
        <p class="mb-for m-text">For people who just want to lift.</p>
        <ul class="mb-inc"><li class="m-text">Open floor without limits</li><li class="m-text">One coached basics session</li><li class="m-text">Ice bath and steam room</li><li class="m-text">Classes at half the drop-in price</li></ul>
        <a class="m-btn" href="#contact"><span class="m-btn__label">Start Floor</span></a>
      </article>
    </div>
  </div>
</section>
<section id="faq" class="l-sec" data-8b-section="faq" aria-labelledby="faq-title">
  <div class="fq-slide m-slide-3">
    <div class="fq-head">
      <h2 class="m-text-3" id="faq-title">Before your first session</h2>
      <p class="m-text">Still unsure? Send a message and a coach will answer, usually the one you will train with.</p>
    </div>
    <div class="fq-body">
      <div class="fq-rail" aria-hidden="true" data-8b-box="faq-rail@section"><span class="fq-ball m-orb" data-8b-box="faq-ball@section"></span></div>
      <div class="fq-list" data-8b-items>
        <details class="fq-item"><summary class="m-text-6">Do I need to be fit already?</summary><p class="m-text">No. Every class has a lighter version of everything, and the coach picks it with you.</p></details>
        <details class="fq-item"><summary class="m-text-6">What happens in the first session?</summary><p class="m-text">About an hour: a short chat, a walk around, a warm-up and the four basic lifts with light weights. You leave with a plan for your stay.</p></details>
        <details class="fq-item"><summary class="m-text-6">Can I just drop in?</summary><p class="m-text">Yes. A day pass covers the open floor and one class. Book the class ahead if you can: twelve places go quickly in high season.</p></details>
        <details class="fq-item"><summary class="m-text-6">Which pass should I get?</summary><p class="m-text">Up to a week, take day passes. Longer than that, Floor if you only lift and Everything if you like classes.</p></details>
        <details class="fq-item"><summary class="m-text-6">Can I pause my pass?</summary><p class="m-text">Yes, for injury, illness or a visa run. Tell the desk and the days wait for you.</p></details>
        <details class="fq-item"><summary class="m-text-6">What do I need to bring?</summary><p class="m-text">Shoes, water bottle, a towel if you have one. Gloves, pads, chalk and mats are here, and there is scooter parking at the door.</p></details>
      </div>
    </div>
  </div>
</section>
<section id="contact" class="l-sec" data-8b-section="contact" aria-labelledby="contact-title">
  <div class="ct-slide m-slide">
    <div class="ct-run" data-8b-box="contact-run@section">
      <h2 class="ct-title m-text-3" id="contact-title" data-8b-box="contact-title@section">Book your session</h2>
      <div class="ct-line" aria-hidden="true"></div>
    </div>
    <div class="ct-grid">
      <dl class="ct-info">
        <div><dt class="m-text-4">The gym</dt><dd class="m-text-6">88 Sunset Beach Road, Tropical Island, Thailand</dd></div>
        <div><dt class="m-text-4">Hours</dt><dd class="m-text">Mon–Sat 06:00–21:00<br>Sun 08:00–18:00</dd></div>
        <div><dt class="m-text-4">Phone</dt><dd><a class="m-link" href="#contact">+66 00 000 0000</a></dd></div>
        <div><dt class="m-text-4">Email</dt><dd><a class="m-link" href="#contact">hello@ballast.example</a></dd></div>
      </dl>
      <form class="ct-form" action="#" method="post" data-8b-motion="rise" data-8b-enter="86%" data-8b-items>
        <label class="m-field"><span class="m-field__label">Name</span><input name="name" type="text" autocomplete="name" required></label>
        <label class="m-field"><span class="m-field__label">Email</span><input name="email" type="email" autocomplete="email" required></label>
        <label class="m-field ct-wide"><span class="m-field__label">I want to try</span><select name="training"><option>Strength</option><option>Cross-training</option><option>Race prep</option><option>Muay Thai</option><option>Mobility</option><option>Just the open floor</option></select></label>
        <label class="m-field ct-wide"><span class="m-field__label">When are you here? (optional)</span><textarea name="dates" rows="3"></textarea></label>
        <div class="ct-send">
          <button class="m-btn" type="submit"><span class="m-btn__label">Request a session</span></button>
          <p class="ct-status m-text-4" role="status" data-ok="This is a demo, so nothing was sent. On a live site a coach would reply with a time." data-error="Please add your name and a valid email address."></p>
        </div>
      </form>
    </div>
  </div>
</section>
</main>
<footer id="footer" data-8b-section="footer">
  <div class="ft-slide m-slide-2">
    <p class="ft-word m-text-2" style="--len:8" data-8b-motion="streak" data-from="left">ballast</p>
    <div class="ft-cols">
      <p class="m-text">Strength, cross-training, race prep, Muay Thai and mobility under one roof. A fictional gym, made as a template.</p>
      <nav aria-label="Footer">
        <ul data-8b-items>
          <li><a class="m-link" href="#method">How it works</a></li>
          <li><a class="m-link" href="#lab">The floor</a></li>
          <li><a class="m-link" href="#week">Week</a></li>
          <li><a class="m-link" href="#membership">Prices</a></li>
        </ul>
      </nav>
      <ul data-8b-items>
        <li><a class="m-link" href="#footer">Instagram</a></li>
        <li><a class="m-link" href="#footer">YouTube</a></li>
      </ul>
      <p class="ft-legal m-text-4">© 2026 Ballast Training Club · Design: <a href="https://8b.com/" style="color:inherit" data-8b-credit>8B</a></p>
    </div>
  </div>
</footer>`;
