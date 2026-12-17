import {useState} from 'react';
import type {Route} from './+types/_index';

// Speed pass 2026-11-10: third-party players are tap-to-play facades.
// An iframe (and its scripts) loads only after a visitor taps play, so
// Apple / Spotify / SoundCloud / YouTube cost nothing on page load.
function EmbedFacade({label, sub, src, title, allow, allowFullScreen}: {
  label: string;
  sub: string;
  src: string;
  title: string;
  allow?: string;
  allowFullScreen?: boolean;
}) {
  const [active, setActive] = useState(false);
  if (active) {
    return <iframe src={src} title={title} allow={allow} allowFullScreen={allowFullScreen} autoFocus />;
  }
  return (
    <button type="button" className="oes-facade" onClick={() => setActive(true)} aria-label={`Play: ${title}`}>
      <span className="oes-facade-play" aria-hidden="true">▶</span>
      <span className="oes-facade-label">{label}</span>
      <span className="oes-facade-sub">{sub}</span>
    </button>
  );
}

function VideoFacade({id, title}: {id: string; title: string}) {
  const [active, setActive] = useState(false);
  if (active) {
    return <iframe src={`https://www.youtube.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media" allowFullScreen autoFocus />;
  }
  return (
    <button type="button" className="oes-facade oes-facade-video" onClick={() => setActive(true)} aria-label={`Play video: ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="oes-facade-play" aria-hidden="true">▶</span>
    </button>
  );
}

const TRACKS = [
  'CINEMATIC PRESSURE',
  'BIGGER THAN LIFE',
  'MAKE IT THROUGH',
  'ELEVATE',
  'HANDS IN THE SKY',
  'DISTRACTIONS',
  "CAN'T AFFORD REFLECTIONS",
  'PREPARE FOR LANDING',
];

const albumStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'MusicAlbum',
  name: 'Emotions in Motion',
  url: 'https://embed.music.apple.com/us/album/emotions-in-motion/1895465650',
  byArtist: {'@id': 'https://omniechelonsounds.com/#musicgroup'},
  track: TRACKS.map((track, index) => ({
    '@type': 'MusicRecording',
    name: track,
    position: index + 1,
  })),
};

const TICKER_TRACKS = [
  ...TRACKS.map((track) => ({track, key: 'first-' + track})),
  ...TRACKS.map((track) => ({track, key: 'repeat-' + track})),
];

const SERVICES = [
  {num: '01', title: 'POCKET LOCKING', body: 'Timing. Bounce. Flow. We hit different, your delivery sits IN the beat, not on top of it.', tone: 'gold'},
  {num: '02', title: 'VOCAL TRANSLATION', body: 'Bring the emotion forward. Make it felt. The feeling you had when you wrote it is the feeling they get when they hear it.', tone: 'pink'},
  {num: '03', title: 'ARTIST DEVELOPMENT', body: 'Find your sound. Build your lane. Level up with direction instead of guessing.', tone: 'cyan'},
  {num: '04', title: 'SOUND IDENTITY', body: 'So you don’t sound like everybody else. Sound like YOU, a signature, not a copy.', tone: 'violet'},
];

// Merch images are resolved at request time from each live WRA product
// page's og:image. Hardcoded Shopify CDN file URLs rot: when Printful /
// Shopify regenerates product media the old files are deleted and the
// cards render black (all four hardcoded URLs 404'd on 2026-12-16).
// The product page always points at the current variant image, so the
// cards self-heal. Any failure falls back to a local image, never black.
const MERCH = [
  {name: 'Celestial Flame Unisex Champion Graphic Hoodie', href: 'https://weriseabove.life/products/celestial-flame-unisex-champion-graphic-hoodie-1'},
  {name: 'Lucky Energy x WRA World Domination Hoodie', href: 'https://weriseabove.life/products/lucky-energy-x-wra-world-domination-hoodie-1'},
  {name: 'ALLWAYZ NEVER SETTLE™ | Cosmic Rebellion Hoodie', href: 'https://weriseabove.life/products/allwayz-never-settle™-cosmic-rebellion-hoodie'},
  {name: 'Darkest Nights Crew Sweatshirt | Graphic Streetwear', href: 'https://weriseabove.life/products/darkest-nights-crew-sweatshirt-graphic-streetwear'},
];

const MERCH_FALLBACK_IMAGE = '/OESHERO.webp';

async function resolveMerchImage(href: string): Promise<string> {
  try {
    const response = await fetch(href, {
      headers: {accept: 'text/html'},
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return MERCH_FALLBACK_IMAGE;
    const html = await response.text();
    const match =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ??
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    if (!match) return MERCH_FALLBACK_IMAGE;
    const image = match[1].replace(/&amp;/g, '&');
    if (!image.startsWith('https://cdn.shopify.com/')) return image;
    const url = new URL(image);
    url.searchParams.set('width', '640');
    return url.toString();
  } catch {
    return MERCH_FALLBACK_IMAGE;
  }
}

export async function loader() {
  const merch = await Promise.all(
    MERCH.map(async (item) => ({...item, image: await resolveMerchImage(item.href)})),
  );
  return {merch};
}

export const meta: Route.MetaFunction = () => [
  {title: 'Omni Echelon Sounds | The Signal'},
  {name: 'description', content: 'Cinematic pressure. Sound with presence. The labelverse of ALLWAYZ: music, artist development, sound identity, and Shift Unleashed.'},
  {tagName: 'link', rel: 'canonical', href: 'https://omniechelonsounds.com/'},
  {property: 'og:type', content: 'website'},
  {property: 'og:site_name', content: 'Omni Echelon Sounds'},
  {property: 'og:title', content: 'Omni Echelon Sounds | The Signal'},
  {property: 'og:description', content: 'Cinematic pressure. Sound with presence. The labelverse of ALLWAYZ.'},
  {property: 'og:url', content: 'https://omniechelonsounds.com/'},
  {property: 'og:image', content: 'https://omniechelonsounds.com/OESHERO.webp'},
  {name: 'twitter:card', content: 'summary_large_image'},
  {name: 'twitter:title', content: 'Omni Echelon Sounds | The Signal'},
  {name: 'twitter:description', content: 'Cinematic pressure. Sound with presence. The labelverse of ALLWAYZ.'},
  {name: 'twitter:image', content: 'https://omniechelonsounds.com/OESHERO.webp'},
];

export default function OmniEchelonSounds({loaderData}: Route.ComponentProps) {
  const merch = loaderData?.merch ?? MERCH.map((item) => ({...item, image: MERCH_FALLBACK_IMAGE}));
  return (
    <div className="oes-shell oes-cosmic-chaos">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(albumStructuredData).replace(/</g, '\\u003c')}} />
      <div className="oes-stars" aria-hidden="true" />
      <div className="oes-glow oes-glow-top" aria-hidden="true" />
      <div className="oes-glow oes-glow-bottom" aria-hidden="true" />

      <header className="oes-header">
        <a className="oes-brand" href="#top" aria-label="Omni Echelon Sounds home">
          <img src="/logo-header.webp" alt="Omni Echelon Sounds" width="396" height="264" decoding="async" />
        </a>
        <nav className="oes-nav" aria-label="Main navigation">
          <a href="#releases">Releases</a>
          <a href="#sound">The Sound</a>
          <a href="#transmission">Watch / Listen</a>
          <a href="#services">Artist Development</a>
          <a href="#merch">Merch</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="oes-pill oes-pill-hot" href="https://www.instagram.com/allwayzinthemixx" target="_blank" rel="noreferrer">DM “LOCK IN”</a>
      </header>

      <main id="top">
        <section className="oes-hero">
          <div className="oes-hero-art" aria-hidden="true" />
          <div className="oes-orbit-system" aria-hidden="true"><span /><span /><span /><i /></div>
          <div className="oes-container oes-hero-inner">
            <div className="oes-live"><span /> SIGNAL LIVE — TRANSMISSION 002</div>
            <p className="oes-cosmic-kicker">INDEPENDENT LABEL // SOUND WITHOUT GRAVITY</p>
            <h1 className="oes-wordmark"><span>OMNI</span><span>ECHELON</span><span className="oes-outline">SOUNDS</span></h1>
            <div className="oes-hero-grid">
              <div>
                <p className="oes-hero-line">Your sound is there.<br /><span>I help you hear it.</span></p>
                <p className="oes-copy oes-lead">You don’t sound bad. You’re just not locked in yet. Cinematic production, artist development, and sound identity from the labelverse of ALLWAYZ.</p>
                <div className="oes-actions">
                  <a className="oes-button oes-button-hot" href="#sound">Enter the Sound</a>
                  <a className="oes-button oes-button-quiet" href="#services">Work With Me</a>
                </div>
              </div>
              <div className="oes-roles">
                <div><strong>01</strong><span>Artist</span></div>
                <div><strong>02</strong><span>Producer</span></div>
                <div><strong>03</strong><span>Engineer</span></div>
              </div>
            </div>
          </div>
          <div className="oes-ticker" aria-label="Selected tracks">
            <div>{TICKER_TRACKS.map(({track, key}) => <span key={key}>{track}<b>✦</b></span>)}</div>
          </div>
        </section>

        <section id="releases" className="oes-section oes-container oes-cosmic-releases">
          <div className="oes-release-heading">
            <p className="oes-kicker oes-cyan">LATEST DROP // LABEL ARCHIVE</p>
            <h2>THE SOUND HAS <span className="oes-spectrum-text">LEFT THE ORBIT.</span></h2>
            <p>Real releases. Real signals. Enter the catalog and follow the sound wherever it travels.</p>
          </div>
          <div className="oes-release-feature">
            <div className="oes-release-cover" aria-label="Emotions in Motion release artwork treatment">
              <span className="oes-cover-orbit oes-cover-orbit-one" />
              <span className="oes-cover-orbit oes-cover-orbit-two" />
              <span className="oes-cover-core" />
              <span className="oes-cover-label">OMNI ECHELON SOUNDS // ALLWAYZ</span>
              <strong>EMOTIONS<br /><i>IN MOTION</i></strong>
              <small>ENTER THE SOUND</small>
            </div>
            <div className="oes-release-info">
              <p className="oes-kicker oes-magenta">FEATURED RELEASE</p>
              <h3>EMOTIONS <span className="oes-spectrum-text">IN MOTION</span></h3>
              <p className="oes-release-artist">ALLWAYZ // OMNI ECHELON SOUNDS</p>
              <p className="oes-copy">A body of work built around movement, feeling, and cinematic pressure. Step inside the release.</p>
              <div className="oes-actions">
                <a className="oes-button oes-button-hot" href="https://embed.music.apple.com/us/album/emotions-in-motion/1895465650" target="_blank" rel="noreferrer">Open on Apple Music ↗</a>
                <a className="oes-button oes-button-quiet" href="https://open.spotify.com/artist/7lu8CK1gQztFv3rlB0hqsb" target="_blank" rel="noreferrer">Find ALLWAYZ on Spotify ↗</a>
              </div>
            </div>
          </div>
          <div className="oes-section-head oes-stream-heading">
            <div><p className="oes-kicker oes-cyan">TUNE IN</p><h2>STREAM THE <span className="oes-spectrum-text">SIGNAL</span></h2></div>
            <p>Choose your frequency. The players load when you press play.</p>
          </div>
          <div className="oes-player-grid">
            <div className="oes-player"><EmbedFacade label="EMOTIONS IN MOTION" sub="Play on Apple Music" src="https://embed.music.apple.com/us/album/emotions-in-motion/1895465650" title="Emotions in Motion on Apple Music" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" /></div>
            <div className="oes-player"><EmbedFacade label="ALLWAYZ" sub="Play on Spotify" src="https://open.spotify.com/embed/artist/7lu8CK1gQztFv3rlB0hqsb?utm_source=generator&theme=0" title="ALLWAYZ on Spotify" allow="autoplay; clipboard-write; encrypted-media" /></div>
          </div>
          <div className="oes-player oes-soundcloud"><EmbedFacade label="ALLWAYZ" sub="Play on SoundCloud" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2329824383&color=%23f5c518&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true" title="ALLWAYZ on SoundCloud" allow="autoplay" /></div>
        </section>

        <section id="sound" className="oes-band oes-cosmic-sound">
          <div className="oes-container oes-section">
            <p className="oes-kicker">THE SOUND</p>
            <h2>WHAT LIVES IN THIS WORLD</h2>
            <div className="oes-four-grid">
              {[
                ['Cinematic', 'Heavy emotion, movement, scale, and impact.'],
                ['Dark', 'Shadow, pressure, tension, and weight.'],
                ['Post-Time', 'Not retro. Not futuristic. Somewhere beyond both.'],
                ['Personal', 'A signature sound world, not filler for the shelf.'],
              ].map(([title, body]) => <article className="oes-card" key={title}><h3>{title}</h3><p>{body}</p></article>)}
            </div>
            <div className="oes-catalog">
              <p className="oes-kicker oes-gold">CATALOG // SELECTED WORKS</p>
              {TRACKS.map((track, index) => <a className="oes-track" key={track} href="https://open.spotify.com/artist/7lu8CK1gQztFv3rlB0hqsb" target="_blank" rel="noreferrer"><span><small>{String(index + 1).padStart(2, '0')}</small>{track}</span><i aria-hidden="true"><b /><b /><b /><b /><b /></i></a>)}
            </div>
          </div>
        </section>

        <section id="services" className="oes-container oes-section">
          <p className="oes-kicker oes-gold">ARTIST DEVELOPMENT LABEL</p>
          <h2>MIXING · TIMING · <span className="oes-gold-gradient">IDENTITY</span></h2>
          <p className="oes-copy oes-section-copy">We don’t just develop artists. We develop presence. Every session is about refining your sound, defining your identity, and building a catalog that connects long after the music stops. The goal isn’t to be heard. It’s to be remembered.</p>
          <div className="oes-service-grid">
            {SERVICES.map((service) => <article className="oes-card oes-service" key={service.num}><p className={`oes-service-num tone-${service.tone}`}>{service.num}</p><h3>{service.title}</h3><p>{service.body}</p></article>)}
          </div>
          <div className="oes-lockin">
            <p className="oes-kicker oes-gold">SERIOUS ARTISTS ONLY</p>
            <h3>RELEASE READY, NOT DEMO READY.</h3>
            <p>One message starts it. DM the words and we build your sound from where it actually is.</p>
            <div className="oes-actions">
              <a className="oes-button oes-button-hot" href="https://www.instagram.com/allwayzinthemixx" target="_blank" rel="noreferrer">DM “LOCK IN” →</a>
              <a className="oes-button oes-button-quiet" href="mailto:label@omniechelonsounds.com?subject=LOCK%20IN%20%E2%80%94%20Artist%20Development&body=Name:%0AArtist%20name:%0AWhere%20your%20sound%20is%20right%20now:%0AWhere%20you%20want%20it:">Email the Label</a>
            </div>
          </div>
        </section>

        <section id="transmission" className="oes-band oes-transmission">
          <div className="oes-container oes-section">
            <div className="oes-live"><span /> NEW SIGNAL</div>
            <h2>UNSTOPPABLE</h2>
            <p className="oes-kicker oes-gold">TONY LONH • 2026</p>
            <div className="oes-lockin oes-feature">
              <p className="oes-kicker oes-gold">UNSTOPPABLE PROJECT // TONY LONH</p>
              <h3>I JUST KEPT MOVING.</h3>
              <p>Running on pure instinct in my early days of life I wasn’t aware of the hardships and speed bumps I just kept moving. Now that story is in the running for Rolling Stone and $20,000. Public voting begins December 14, 2026 at 10:00 AM PST.</p>
              <a className="oes-button oes-button-hot" href="https://unstoppable-project.org/2026/tony-668a" target="_blank" rel="noreferrer">Vote for Tony Lonh →</a>
            </div>
            <div className="oes-video-grid">
              <div><p className="oes-kicker">BIGGER THAN LIFE — OFFICIAL VIDEO</p><div className="oes-video"><VideoFacade id="5Bb81O1u2o0" title="Bigger Than Life" /></div></div>
              <div><p className="oes-kicker">ARTIST DEVELOPMENT — THE SIGNAL</p><div className="oes-video"><VideoFacade id="MLIAyB5Efq8" title="Artist Development Signal" /></div></div>
            </div>
          </div>
        </section>

        <section className="oes-container oes-section oes-podcast oes-cosmic-watch">
          <div><p className="oes-kicker oes-gold">THE PODCAST</p><h2>SHIFT<br />UNLEASHED</h2><p className="oes-copy">Branding, fashion, music, entrepreneurship, intentional living, real talk from inside the grind, by ALLWAYZintheMIXX.</p><div className="oes-equalizer" aria-hidden="true">{[14,24,10,30,16,26,8,20,12,28,18,9,22,15].map((height)=><b key={height} style={{height}} />)}</div></div>
          <div className="oes-player"><EmbedFacade label="SHIFT UNLEASHED" sub="Play the podcast on Spotify" src="https://open.spotify.com/embed/show/033qOrQMBPcl0YymleZYNE?utm_source=generator" title="Shift Unleashed podcast" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowFullScreen /></div>
        </section>

        <section id="merch" className="oes-band">
          <div className="oes-container oes-section">
            <p className="oes-kicker">NEW ARRIVALS</p>
            <h2>WE RISE ABOVE <span className="oes-gold-gradient">COLLECTION</span></h2>
            <p className="oes-copy oes-section-copy">Forged under pressure, built to endure. Each piece embodies resilience, for those who rise above the noise and move with quiet intention.</p>
            <div className="oes-merch-grid">
              {merch.map((item) => <a className="oes-merch" key={item.name} href={item.href} target="_blank" rel="noreferrer"><div><img src={item.image} alt={item.name} loading="lazy" onError={(event) => { if (!event.currentTarget.src.endsWith(MERCH_FALLBACK_IMAGE)) event.currentTarget.src = MERCH_FALLBACK_IMAGE; }} /></div><p>{item.name}</p></a>)}
            </div>
            <a className="oes-button oes-button-quiet" href="https://weriseabove.life/collections/all" target="_blank" rel="noreferrer">Shop the Full Collection →</a>
          </div>
        </section>

        <section id="world" className="oes-container oes-section oes-world">
          <div>
            <p className="oes-kicker">ABOUT</p><h2>FILL THE VOID</h2>
            <div className="oes-world-copy"><p>OMNI ECHELON SOUNDS is where sound turns into identity. The goal is not just to make something you hear. The goal is to make something you feel moving through you.</p><p>Dark edges. Cinematic weight. Motion. Tension. Release. This is the home of the vision behind the sound, and the energy driving it.</p></div>
            <div className="oes-three-grid">
              <article className="oes-card"><small>01</small><h3>Statement</h3><p>A raw message about what the brand means and where it’s headed.</p></article>
              <article className="oes-card"><small>02</small><h3>Audio</h3><p>Featured players, reels, and sonic trailers from the catalog.</p></article>
              <article className="oes-card"><small>03</small><h3>Presence</h3><p>Visual identity, mood, and a clean contact point for serious work.</p></article>
            </div>
          </div>
          <aside className="oes-core"><p className="oes-kicker oes-gold">CORE SIGNAL</p><strong>Emotion in motion.</strong><strong>Cinematic pressure.</strong><strong>Sound with presence.</strong><strong className="oes-gold-gradient">Built from instinct, vision, and atmosphere.</strong></aside>
        </section>

        <section id="building-dreams" className="oes-band oes-building">
          <div className="oes-container oes-section oes-building-grid">
            <div><p className="oes-kicker oes-gold">BEYOND THE MUSIC • THE PARENT MISSION</p><h2>BUILDING <span className="oes-gold-gradient">DREAMS.</span></h2><p className="oes-copy">The creative universe has a greater purpose. Building Dreams is a mission-led initiative focused on helping people rebuild their lives through structure, dignity, practical resources, and human support.</p><p className="oes-copy">Its work is organized around five pillars: RESTORE, FUEL, BUILD, CONNECT, and GROW. PREZZURE AI is being developed as a companion technology in service of that mission, with people always at the center.</p><a className="oes-button oes-button-hot" href="https://buildingdreams.life">Explore Building Dreams ↗</a></div>
            <div className="oes-pillars"><p className="oes-kicker oes-gold">FIVE PILLARS • ONE MISSION</p><div className="oes-pillar-grid">{[['01','RESTORE','Stability & restoration'],['02','FUEL','Essential needs'],['03','BUILD','Skills & opportunity'],['04','CONNECT','People & community'],['05','GROW','Independence & progress']].map(([num,title,body])=><div key={num}><small>{num}</small><strong>{title}</strong><span>{body}</span></div>)}</div><p className="oes-disclaimer">Building Dreams is currently in formation. This connection introduces its mission and directs visitors to its dedicated website; it does not imply incorporated or tax-exempt status.</p></div>
          </div>
        </section>

        <footer id="contact" className="oes-footer oes-cosmic-footer">
          <div className="oes-container oes-section">
            <p className="oes-kicker">CONTACT</p><h2>CONNECT TO THE VISION.</h2><p className="oes-copy">Keep it direct. Keep it personal. Serious work only.</p>
            <div className="oes-actions">
              <a className="oes-button oes-button-hot" href="mailto:label@omniechelonsounds.com?subject=OMNI%20ECHELON%20INQUIRY&body=Name:%0AProject:%0ABudget:%0AMessage:">Email the Label</a>
              <a className="oes-button oes-button-quiet" href="https://www.instagram.com/allwayzinthemixx" target="_blank" rel="noreferrer">Instagram</a>
              <a className="oes-button oes-button-quiet" href="https://soundcloud.com/allwayzinthemixx" target="_blank" rel="noreferrer">SoundCloud</a>
              <a className="oes-button oes-button-quiet" href="https://www.youtube.com/@ALLWAYZWORLD" target="_blank" rel="noreferrer">YouTube</a>
            </div>
            <div className="oes-footer-bottom"><span>© 2026 Omni Echelon Sounds — All Rights Reserved</span><span><span className="oes-footer-handle">@omniechelonsounds</span> · An independent label universe</span></div>
          </div>
        </footer>
      </main>
    </div>
  );
}

