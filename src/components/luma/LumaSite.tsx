import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight, Plus, Check, ChevronRight, ChevronDown, X, Menu, Bell, Sparkles, Trophy, Flame, Target, Users, Home, Newspaper, ShoppingBag, UserRound, Code2, Bot, Smartphone, ShieldCheck, Layers, Zap, Heart, Globe, Star, Mail, Send, MessageCircle, Monitor, Cpu, CircleCheck, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { suite, terms, type SuiteProduct } from '@/data/luma';
import { reviews } from '@/data/site';
import { useCounter, useReveal } from '@/hooks/use-reveal';
import profile from '@/assets/profile.jpg';
import { Visual } from './Visual';
import { ChatBot } from './ChatBot';

const navigation = [
  { label: 'Products', to: '/products' }, { label: 'Services', to: '/services' },
  { label: 'Our story', to: '/about' }, { label: 'Pricing', to: '/pricing' },
] as const;

export function Brand() {
  return <span className="brand"><span>Madlab<span className="brand-dot">.</span></span><small>A DIVISION OF LUMA LABS INC.</small></span>;
}

const EULA_KEY = 'madlab-eula-accepted';
const eulaIntro = 'By downloading, installing, copying, or otherwise using this software tool (the "Software"), You agree to be bound by the terms of this Agreement. If You do not agree to the terms of this Agreement, DO NOT download, install, or use the Software.';
const eulaSections: [string, string][] = [
  ['NATURE OF THE SOFTWARE', 'The Software is designed and developed exclusively as a dual-use technical simulation and automated software testing tool. It contains functionalities that simulate malware behavior solely for the purpose of analyzing software resilience, evaluating system vulnerability, and conducting authorized security audits.'],
  ['LICENSE GRANT', 'The Developer grants You a non-exclusive, non-transferable, revocable license to use the Software solely for educational, research, and authorized security testing purposes, subject to the restrictions set forth in this Agreement.'],
  ['STRICTLY PROHIBITED USES & USER ELIGIBILITY', 'You explicitly agree and warrant that You will NOT: (a) Use the Software on any computer, server, network, or digital resource that You do not own, or for which You do not possess explicit, written, and lawful permission from the authorized owner. (b) Deploy the Software to cause unauthorized disruption, denial of service, data theft, or any form of digital damage to third-party infrastructure. (c) Use the Software in violation of Section 43, Section 66, or any other provisions of the Indian Information Technology (IT) Act, 2000, or any applicable international cyber laws.'],
  ['USER LIABILITY & COMPLIANCE', 'You acknowledge that the Software behaves similarly to malware for testing purposes. Therefore, You assume 100% of the legal, financial, and civil responsibility for its deployment. You agree to comply with all local, national, and international laws regarding cybersecurity and unauthorized computer access.'],
  ['EXCLUSION OF WARRANTIES (AS-IS)', 'The Software is provided to You "AS IS" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Developer expressly disclaims all warranties, whether express, implied, statutory, or otherwise, including all implied warranties of merchantability and fitness for a particular purpose.'],
  ['LIMITATION OF LIABILITY', 'IN NO EVENT SHALL THE DEVELOPER BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.'],
  ['INDEMNIFICATION', 'You agree to indemnify, defend, and hold harmless the Developer from and against any and all claims, liabilities, damages, losses, costs, expenses, or fees (including reasonable attorneys\u2019 fees) arising from Your misuse of the Software or Your violation of this Agreement.'],
  ['TERMINATION', 'This Agreement and Your right to use the Software will terminate automatically and immediately if You fail to comply with any term or condition of this Agreement. Upon termination, You must immediately cease all use of the Software and destroy all copies in Your possession.'],
];
const eulaClosing = 'BY PROCEEDING TO DOWNLOAD OR RUN THE SOFTWARE, YOU ACKNOWLEDGE THAT YOU HAVE READ THIS AGREEMENT, UNDERSTAND IT, AND AGREE TO BE BOUND BY ITS TERMS AND CONDITIONS.';

export function EulaGate() {
  const [gate, setGate] = useState<'checking' | 'locked' | 'denied' | 'open'>('checking');
  useEffect(() => {
    let accepted = false;
    try { accepted = localStorage.getItem(EULA_KEY) === 'true'; } catch { accepted = false; }
    setGate(accepted ? 'open' : 'locked');
  }, []);
  useEffect(() => {
    if (gate !== 'locked' && gate !== 'denied') return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [gate]);
  if (gate === 'checking' || gate === 'open') return null;
  function accept() {
    try { localStorage.setItem(EULA_KEY, 'true'); } catch { /* storage unavailable */ }
    document.documentElement.removeAttribute('data-eula');
    setGate('open');
  }
  return <div className="eula-overlay" role="dialog" aria-modal="true" aria-labelledby="eula-title">
    <div className="eula-modal">
      <span className="eula-brand">Madlab<span>.</span></span>
      {gate === 'denied' ? <>
        <h2 id="eula-title">Access denied</h2>
        <p className="eula-denied-text">You must accept the End-User License Agreement to access this website.</p>
        <div className="eula-actions"><Button className="eula-accept" onClick={accept}>Accept &amp; continue <ArrowRight size={16} /></Button></div>
      </> : <>
        <h2 id="eula-title">READ CAREFULLY: This End-User License Agreement</h2>
        <div className="eula-body">
          <p>{eulaIntro}</p>
          {eulaSections.map(([title, text]) => <div className="eula-section" key={title}><h3>• {title}</h3><p>{text}</p></div>)}
          <p className="eula-closing">{eulaClosing}</p>
        </div>
        <div className="eula-actions">
          <Button variant="secondary" onClick={() => setGate('denied')}>Decline</Button>
          <Button className="eula-accept" onClick={accept}>Accept &amp; continue <ArrowRight size={16} /></Button>
        </div>
      </>}
    </div>
  </div>;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => setMenu(false), [path]);
  const bottom = [
    { label: 'Main', icon: Home, to: '/' }, { label: 'News', icon: Newspaper, to: '/news' },
    { label: 'Shop', icon: ShoppingBag, to: '/products' }, { label: 'Profile', icon: UserRound, to: '/profile' },
  ] as const;
  return <div className="luma-site">
    <EulaGate />
    <header className="site-header"><nav className="header-inner">
      <Link to="/" aria-label="Madlab — a Luma Labs Inc. division"><Brand /></Link>
      <div className="desktop-nav">{navigation.map(n => <Link key={n.to} to={n.to} activeProps={{ className: 'selected' }}>{n.label}</Link>)}</div>
      <div className="header-actions"><span className="available"><i /> Available for projects</span><Button asChild className="rounded-full" size="sm"><Link to="/contact">Let’s talk <ArrowUpRight /></Link></Button><Button variant="ghost" size="icon" className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}>{menu ? <X /> : <Menu />}</Button></div>
    </nav>{menu && <div className="mobile-links">{navigation.map(n => <Link key={n.to} to={n.to}>{n.label}<ArrowUpRight size={16} /></Link>)}</div>}</header>
    <main>{children}</main>
    <ChatBot />
    <footer className="site-footer"><div className="wrap footer-top"><Link to="/"><Brand /></Link><p>We build the future, one line at a time.</p><span>Madlab is the digital products division of Luma Labs Inc.</span></div><div className="wrap footer-bottom"><span>Powered by Luma Labs Inc. | Copyright © 2026 MadLab</span><Link to="/terms">Terms & Services <ArrowUpRight size={12} /></Link><Link to="/contact">Get in touch <ArrowUpRight size={12} /></Link></div></footer>
    <nav className="bottom-nav" aria-label="Quick navigation">{bottom.map(n => <Button key={n.to} asChild variant="ghost" className={`bottom-item ${path === n.to ? 'active' : ''}`}><Link to={n.to}><n.icon /><span>{n.label}</span>{path === n.to && <i />}</Link></Button>)}</nav>
  </div>;
}

export function Heading({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children?: ReactNode }) {
  return <div className="section-heading"><div><span className="eyebrow"><i />{eyebrow}</span><h2 className="script-heading">{title}</h2>{description && <p>{description}</p>}</div>{children}</div>;
}

export function HeroNew() {
  return <section className="hero" id="home">
    <div className="hero-grid" aria-hidden="true" />
    <Visual />
    <div className="wrap hero-content"><motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      <span className="eyebrow hero-eyebrow"><i /> A LUMA LABS INC. DIVISION · EST. 2025</span>
      <h1 className="hero-title"><span>Madlab</span><strong>by Luma Labs Inc.</strong></h1>
      <p className="hero-tagline">We build the future,<br />one line at a time.</p>
      <p className="hero-description">Intelligent tools. Meaningful experiences.<br />Technology that moves you forward.</p>
      <div className="hero-buttons"><Button size="lg" className="rounded-full" asChild><Link to="/products">Explore the suite <ArrowUpRight /></Link></Button><Button variant="ghost" size="lg" asChild><Link to="/services">What we build <ArrowRight /></Link></Button></div>
      <div className="hero-proof"><div className="avatar-stack"><img src={profile} alt="Madlab community" width={40} height={40} /><span>AH</span><span>YN</span><span>+181</span></div><div><div className="stars">★★★★★</div><small>Trusted by 181+ forward-thinkers</small></div></div>
    </motion.div></div>
    <span className="scene-label"><span>01 / THE MADLAB CORE</span><small>IDEAS IN CONSTANT MOTION</small></span>
    <div className="hero-bottom wrap"><span><i /> HUMAN IDEAS. DIGITAL POSSIBILITIES.</span><Link to="/profile">Enter your next level <ChevronDown size={15} /></Link><span>SCROLL TO DISCOVER ↓</span></div>
  </section>;
}

export function Dashboard() {
  const [day, setDay] = useState(2);
  const [completed, setCompleted] = useState(false);
  const [notice, setNotice] = useState(false);
  const [friends, setFriends] = useState(false);
  return <section className="section dashboard-section"><div className="wrap">
    <Heading eyebrow="YOUR PERSONAL SPACE" title="A little progress. Every day." description="Build your skills. Find your people. Unlock what’s next."><span className="pill">Demo profile <span className="live-dot" /></span></Heading>
    <div className="dashboard-grid">
      <article className="profile-card dark-card"><div className="profile-top"><span className="tiny-label">USER DASHBOARD</span><Button variant="ghost" size="icon" aria-label="View notifications" onClick={() => setNotice(!notice)}><Bell size={17} /></Button></div>{notice && <p className="notification">Your next challenge is ready. Earn 150 XP today.</p>}
        <div className="profile-person"><img src={profile} alt="Demo profile avatar" width={80} height={80} loading="lazy" /><div><h3>Hey, Rayyan <span>✌</span></h3><p>@rayyan.builds <span className="live-dot" /></p></div><span className="level-pill">LVL {completed ? 13 : 12}</span></div>
        <div className="profile-stats"><div><Target /><strong>{completed ? '90' : '86'}<small>%</small></strong><span>Win / Lose</span></div><div><Zap /><strong>{completed ? '13' : '12'}</strong><span>Level</span></div><div><Flame /><strong>24</strong><span>Days streak</span></div></div>
        <div className="calendar-heading"><span>This week</span><small>October 05 – 11</small></div><div className="week-strip">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => <Button key={d} variant="ghost" onClick={() => setDay(i)} aria-pressed={day === i} className={day === i ? 'day selected' : 'day'}><span>{d}</span><strong>{5 + i}</strong><i /></Button>)}</div>
      </article>
      <article className="progress-card dark-card"><div className="card-top"><span className="tiny-label">YOU’RE ON A ROLL</span><Sparkles size={16} /></div><div className="trophy-visual"><Trophy strokeWidth={1.3} /></div><h3>Keep it up!</h3><p>{completed ? 'Challenge complete. A new level unlocked.' : 'Small wins make extraordinary things.'}</p><div className="progress-dots">{[0, 1, 2, 3, 4, 5, 6].map(i => <i key={i} className={i < (completed ? 7 : 4) ? 'filled' : ''} />)}</div><span className="progress-count">{completed ? '7' : '4'} of 7 milestones complete</span></article>
      <div className="dashboard-side"><article className="friends-card dark-card"><div className="card-top"><h3>Friends online</h3><span className="online-count">4 online</span></div><div className="friends-row"><div className="avatar-stack"><img src={profile} alt="Rayyan" width={42} height={42} loading="lazy" /><span className="forest-avatar">AH</span><span className="peach-avatar">FN</span><span>YM</span></div><Button variant="ghost" size="icon" onClick={() => setFriends(true)} aria-label="View online friends"><ArrowUpRight /></Button></div></article>
        <article className="task-card"><span className="tiny-label">YOUR NEXT CHALLENGE</span><div className="task-title"><h3>Complete<br />new tasks.</h3><ArrowUpRight size={26} /></div><p>{completed ? '+150 XP earned · Level 13 unlocked' : 'Build a workflow. Earn 150 XP.'}</p><Button onClick={() => setCompleted(!completed)} variant="secondary" className="task-button">{completed ? <><Check /> Challenge completed</> : <>Accept challenge <ArrowRight /></>}</Button></article></div>
    </div>
    <Dialog open={friends} onOpenChange={setFriends}><DialogContent><DialogTitle>Friends online</DialogTitle><DialogDescription>Madlab community · demo members</DialogDescription>{['Ahmed · Building with Falcon', 'Fatima · Exploring the product suite', 'Yusuf · Learning Kotlin', 'Aisha · Automating a workflow'].map(f => <div className="friend-entry" key={f}><Users size={18} /><span>{f}</span><i className="live-dot" /></div>)}</DialogContent></Dialog>
  </div></section>;
}

const marqueePairs: SuiteProduct[][] = [];
for (let i = 0; i < suite.length; i += 2) marqueePairs.push(suite.slice(i, i + 2));

export function ProductSuite() {
  const [filter, setFilter] = useState('All products');
  const [selected, setSelected] = useState<SuiteProduct | null>(null);
  const [all, setAll] = useState(false);
  const filtered = suite.filter(p => filter === 'All products' || p.category === filter);
  const shown = all ? filtered : filtered.slice(0, 3);
  return <section className="section product-section"><div className="wrap">
    <Heading eyebrow="CRAFTED TO MAKE A DIFFERENCE" title="The Product Suite." description="Less busywork. More possibility. Meet your new unfair advantage."><span className="section-note">PURPOSE-BUILT. FUTURE-READY. <ArrowUpRight size={16} /></span></Heading>
    <div className="product-toolbar"><div className="filter-tabs" role="tablist" aria-label="Product categories">{['All products', 'AI & Automation', 'Digital Tools', 'Developer', 'Web Development'].map(f => <Button key={f} role="tab" aria-selected={filter === f} variant="ghost" className={filter === f ? 'selected' : ''} onClick={() => { setFilter(f); setAll(false); }}>{f}</Button>)}</div><span>{filtered.length.toString().padStart(2, '0')} products <Layers size={15} /></span></div>
    <div className="product-grid">{shown.map((p, i) => <article className="shop-card" key={p.name}>
      <div className="product-image"><span className="product-type">{p.category}</span><span className="product-number">{String(i + 1).padStart(2, '0')}</span><img src={p.image} alt={`${p.name} logo`} loading="lazy" width={512} height={512} /></div>
      <div className="product-info"><div><span className="product-kind">{p.kind}</span><h3>{p.name}</h3></div><Button className="product-plus" variant="secondary" size="icon" aria-label={`View ${p.name}`} onClick={() => setSelected(p)}><Plus /></Button>{p.service && <div className="product-stack"><span>Languages</span><p>{p.languages.join(' · ')}</p><span>Technology</span><p>{p.technologies.join(' · ')}</p><small>Hosting & deployment excluded</small></div>}<div className="product-meta"><strong>${p.offer}<span>USD</span></strong><span><ShieldCheck size={14} /><Zap size={14} />{!p.service && <span><Star size={13} /> {p.rating}</span>}</span></div></div>
    </article>)}</div>
    {filtered.length > 3 && <div className="view-all"><Button variant="outline" className="rounded-full" onClick={() => setAll(!all)}>{all ? 'Show featured products' : 'View all products'} <ArrowUpRight /></Button></div>}
    <div className="product-marquee" aria-label="Full product lineup">
      <span className="marquee-label">THE FULL LINEUP · TWO PRODUCTS PER SLOT · TAP FOR DETAILS</span>
      <div className="marquee-viewport">
        <div className="marquee-track">{[0, 1].map(group => <div className="marquee-group" key={group} aria-hidden={group === 1}>
          {marqueePairs.map((pair, idx) => <div className="marquee-item" key={idx}>
            {pair.map(p => <button type="button" className="marquee-product" key={p.name} tabIndex={group === 0 ? 0 : -1} onClick={() => setSelected(p)}>
              <img src={p.image} alt="" width={512} height={512} loading="lazy" />
              <span className="marquee-name">{p.name}<small>{p.kind}</small></span>
              <strong>${p.offer}</strong>
              <em>{p.description}</em>
            </button>)}
          </div>)}
        </div>)}</div>
      </div>
    </div>

    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="product-dialog">{selected && <><div className="product-detail-logo"><img src={selected.image} width={512} height={512} alt={`${selected.name} logo`} loading="lazy" /></div><div className="detail-content"><span className="eyebrow">{selected.category}</span><DialogTitle>{selected.name}</DialogTitle><strong className="detail-price">${selected.offer} <small>USD</small></strong><DialogDescription>{selected.description}</DialogDescription><div className="detail-specs"><span><Monitor />{selected.platform}</span><span><ShieldCheck />{selected.service ? 'Custom project' : 'Authorized use'}</span><span><Download />Digital delivery</span></div>{selected.service && <div className="detail-stack"><strong>Languages</strong><p>{selected.languages.join(' · ')}</p><strong>Technology</strong><p>{selected.technologies.join(' · ')}</p></div>}<ul>{(selected.features || ['Streamlined workflows', 'Dedicated product support', 'Personal-use license']).map(f => <li key={f}><Check size={16} />{f}</li>)}</ul><Button asChild className="w-full enquiry-button"><Link to="/contact" search={{ product: `${selected.name}${selected.service ? ` — $${selected.offer}` : ''}` }}>Enquire about this {selected.service ? 'website' : 'product'} <ArrowUpRight /></Link></Button></div></>}</DialogContent></Dialog>
  </div></section>;
}

const services = [
  { icon: Code2, name: 'Web Development', detail: 'Considered websites and powerful web apps. From the first idea to the final interaction.', tech: 'REACT · TYPESCRIPT · TAILWIND' },
  { icon: Bot, name: 'AI & Automation', detail: 'Intelligent assistants that connect your tools and put repetitive work on autopilot.', tech: 'PYTHON · NODE.JS · KOTLIN' },
  { icon: Smartphone, name: 'Native Android', detail: 'Purpose-built Kotlin apps, background services, and permission-aware device automation.', tech: 'KOTLIN · ANDROID · JAVA' },
  { icon: Layers, name: 'Product Design', detail: 'Human-centered interfaces with a sharp eye for the details that make a product feel right.', tech: 'UI / UX · DESIGN SYSTEMS' },
  { icon: ShieldCheck, name: 'Security Research', detail: 'Responsible testing in authorized labs. Understand your systems, and make them stronger.', tech: 'AUTHORIZED TESTING · PRIVACY' },
  { icon: Globe, name: 'Connected Systems', detail: 'Reliable integrations, APIs, and scalable foundations built for your next chapter.', tech: 'NODE.JS · EXPRESS · FIREBASE' },
];
export function ServicesSection() {
  return <section className="section services-section"><div className="wrap"><Heading eyebrow="FROM POSSIBILITY TO PRODUCT" title="Ideas deserve to be built." description="A small studio. A full spectrum of digital craftsmanship." /><div className="services-grid">{services.map((s, i) => <article key={s.name} className="service-card"><div className="service-top"><span className="service-icon"><s.icon /></span><span>0{i + 1}</span></div><h3>{s.name}</h3><p>{s.detail}</p><div className="service-tech">{s.tech}<ArrowUpRight size={15} /></div></article>)}</div><div className="kotlin-band"><span className="kotlin-icon">K</span><div><h3>Why Kotlin? Native by nature.</h3><p>Google’s officially supported Android language. Background services, system APIs, AccessibilityService, and DeviceAdmin — with explicit user consent and full Java interoperability.</p></div><span className="pill">Made for Android <Smartphone size={14} /></span></div></div></section>;
}

export function WhyUs() {
  return <section className="section why-section"><div className="wrap"><Heading eyebrow="A DIFFERENT KIND OF STUDIO" title="Good tech. Better intentions." description="We believe the way you build matters just as much as what you build." /><div className="why-grid">{[{ icon: Zap, title: 'Fast by design', text: 'Lean processes. Thoughtful code. No unnecessary layers between your idea and the real world.' }, { icon: ShieldCheck, title: 'Secure at the core', text: 'Privacy, permissions, and responsible development are foundations, never afterthoughts.' }, { icon: Layers, title: 'Ready to grow', text: 'Scalable systems that make room for what comes next. Built for today, prepared for tomorrow.' }, { icon: Heart, title: 'Faith-centered', text: 'Rooted in our Muslim community. Guided by integrity, purpose, and a commitment to do good.' }].map(s => <div key={s.title}><s.icon /><h3>{s.title}</h3><p>{s.text}</p></div>)}</div></div></section>;
}

export function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const count = useCounter(181, visible);
  const [page, setPage] = useState(0);
  return <section className="section reviews-section"><div className="wrap"><Heading eyebrow="GOOD WORDS. REAL CONNECTIONS." title="Built together. Loved worldwide."><div className="client-counter" ref={ref}><strong>{count}+</strong><span>Clients served</span></div></Heading><div className="reviews-grid">{reviews.slice(page * 3, page * 3 + 3).map(r => <article className="review-card" key={r.name}><span className="stars">★★★★★</span><p>“{r.text}”</p><div className="review-person"><span className="initial-avatar">{r.name.split(' ').map(n => n[0]).join('')}</span><div><h3>{r.name}</h3><small>{r.location}</small></div><CircleCheck size={17} /></div></article>)}</div><div className="review-controls">{[0, 1, 2, 3].map(i => <Button key={i} aria-label={`Testimonials page ${i + 1}`} aria-pressed={page === i} variant="ghost" onClick={() => setPage(i)} className={page === i ? 'review-dot selected' : 'review-dot'} />)}</div></div></section>;
}

export function PricingSection() {
  return <section className="section pricing-section"><div className="wrap pricing-layout"><div><span className="eyebrow"><i /> ONE BUNDLE. EVERY POSSIBILITY.</span><h2 className="script-heading">Your next chapter,<br />all included.</h2><p>All Madlab products. One simple price.<br />More time building, less time choosing.</p><div className="bundle-features">{['All Madlab digital products', 'Lifetime product updates', 'Priority support', 'One-time payment. No subscription.'].map(f => <span key={f}><Check size={17} />{f}</span>)}</div><small className="pricing-disclaimer">Custom services, deployment, and third-party fees excluded.</small></div><div className="bundle-price"><span className="pill"><Sparkles size={14} /> THE COMPLETE COLLECTION</span><div><strong>$500</strong><span>USD · ONE TIME</span></div><Button asChild size="lg" className="rounded-full"><Link to="/contact" search={{ product: 'All Madlab Products — $500 bundle' }}>Get the complete bundle <ArrowUpRight /></Link></Button><small>A lifetime of possibilities starts here.</small></div></div></section>;
}

export function TermsSection() {
  const [expanded, setExpanded] = useState<number | null>(0);
  return <section className="section terms-section"><div className="wrap"><Heading eyebrow="CLEAR EXPECTATIONS. MUTUAL RESPECT." title="Terms & Services." description="The essentials for a transparent, responsible partnership. Updated October 7, 2026." /><div className="terms-list">{terms.map(([title, detail], i) => <div className="term" key={title}><Button variant="ghost" onClick={() => setExpanded(expanded === i ? null : i)} aria-expanded={expanded === i}><span className="term-number">{String(i + 1).padStart(2, '0')}</span><span>{title}</span>{expanded === i ? <X /> : <Plus />}</Button>{expanded === i && <p>{detail}</p>}</div>)}</div></div></section>;
}

export function ContactSection({ product = '' }: { product?: string }) {
  const [prepared, setPrepared] = useState(false);
  const [draft, setDraft] = useState('');
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    const url = `mailto:lumalabs339@gmail.com?subject=${encodeURIComponent(String(data.get('subject')))}&body=${encodeURIComponent(body)}`;
    setDraft(url); setPrepared(true); window.location.href = url;
  }
  return <section className="section contact-section"><div className="wrap contact-layout"><div><span className="eyebrow"><i /> LET’S CREATE SOMETHING MEANINGFUL</span><h2 className="script-heading">Your idea.<br />Our next obsession.</h2><p>Tell us what you have in mind.<br />Big ambitions and small beginnings welcome.</p><a className="contact-email" href="mailto:lumalabs339@gmail.com">lumalabs339@gmail.com <ArrowUpRight size={19} /></a><div className="contact-channels"><Button asChild variant="outline" className="rounded-full"><a href="https://t.me/lumalabs" target="_blank" rel="noreferrer"><Send />Telegram</a></Button><Button variant="outline" className="rounded-full" disabled title="WhatsApp contact number awaiting confirmation"><MessageCircle />WhatsApp · coming soon</Button></div></div><form onSubmit={submit} className="contact-form"><div className="form-row"><label>Your name<input name="name" required placeholder="Rayyan Ahmed" autoComplete="name" /></label><label>Email address<input name="email" type="email" required placeholder="you@company.com" autoComplete="email" /></label></div><label>What are you interested in?<input name="subject" required key={product} defaultValue={product} placeholder="A product, a project, a possibility…" /></label><label>A little about your idea<textarea name="message" rows={4} required placeholder="Let’s hear it…" /></label><Button type="submit" size="lg" className="rounded-full">Prepare email <ArrowUpRight /></Button>{prepared && <p className="form-feedback"><Check size={16} />Email draft prepared — send it from your email app. <a href={draft}>Open draft</a></p>}</form></div></section>;
}

export function NewsSection() {
  return <section className="section"><div className="wrap"><Heading eyebrow="FROM THE STUDIO" title="The next chapter." description="Product spotlights and ideas from the Madlab ecosystem." /><div className="services-grid">{[{ title: 'Meet your everyday AI companions', body: 'Falcon brings automation to your desktop. Jarvis makes mobile workflows feel effortless.', icon: Bot }, { title: 'Native Android, built with intention', body: 'Discover why Kotlin is at the center of our mobile development practice.', icon: Smartphone }, { title: 'One collection. Endless possibilities.', body: 'Explore our complete $500 product bundle with lifetime updates and priority support.', icon: Sparkles }].map(n => <article className="service-card" key={n.title}><span className="service-icon"><n.icon /></span><h3>{n.title}</h3><p>{n.body}</p><Button asChild variant="link"><Link to={n.icon === Smartphone ? '/services' : '/products'}>Explore <ArrowUpRight /></Link></Button></article>)}</div></div></section>;
}

export function HomePage() {
  return <SiteShell><HeroNew /><Dashboard /><ProductSuite /><ServicesSection /><WhyUs /><Testimonials /><PricingSection /><TermsSection /><ContactSection /></SiteShell>;
}

export function ContentPage({ children }: { children: ReactNode }) {
  return <SiteShell><div className="content-page">{children}</div></SiteShell>;
}