import { useState } from 'react'

const features = [
  { icon: '◫', title: 'One clear business view', text: 'Bring projects, customers, tasks and business activity into one organized workspace.' },
  { icon: '⌘', title: 'Workflows that flow', text: 'Connect everyday work with repeatable processes, useful context and clear ownership.' },
  { icon: '✳', title: 'AI where it helps', text: 'Give your team a practical starting point for writing, planning and understanding business data.' },
  { icon: '↗', title: 'Websites and projects', text: 'Plan website work, track progress and keep every customer conversation connected.' },
  { icon: '▤', title: 'Know what is happening', text: 'See a readable overview of leads, project status and important business activity.' },
  { icon: '◎', title: 'Built to grow with you', text: 'Start with the essentials and add more workspace capabilities as your business evolves.' },
]

const plans = [
  { name: 'Starter', description: 'A simple starting point for organizing your work.', price: 'Free', detail: 'For exploring the BusinessOS experience', items: ['Business workspace concept', 'Project overview', 'Basic customer records'] },
  { name: 'Growth', description: 'More structure for a growing team and customer base.', price: 'Coming soon', detail: 'Planned features; not currently purchasable', items: ['Team workflows', 'Expanded CRM tools', 'Business insights'] },
  { name: 'Scale', description: 'A connected operating layer for complex operations.', price: 'Coming soon', detail: 'Planned features; not currently purchasable', items: ['Advanced workspace controls', 'Automation capabilities', 'Expanded analytics'] },
]

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>
}

function DashboardPreview() {
  return (
    <div className="preview-shell" aria-label="Illustrative BusinessOS dashboard preview">
      <div className="preview-topbar">
        <div className="window-dots"><i /><i /><i /></div>
        <span>businessos.app / workspace</span>
        <div className="avatar">B</div>
      </div>
      <div className="preview-body">
        <aside className="preview-sidebar">
          <div className="mini-brand"><span className="brand-mark">B</span> BusinessOS</div>
          <small>WORKSPACE</small>
          <div className="side-active">▦ Overview</div>
          <div>◫ Projects</div>
          <div>◎ Customers</div>
          <div>✳ AI Studio</div>
          <div>▤ Reports</div>
          <small className="side-label">MANAGE</small>
          <div>⚙ Settings</div>
          <div className="side-help">Your work, connected.</div>
        </aside>
        <div className="preview-content">
          <div className="preview-heading">
            <div><span className="eyebrow">MONDAY, YOUR WORKSPACE</span><h3>Good morning.</h3><p>Here’s what’s moving across your business.</p></div>
            <button className="mini-button">＋ New project</button>
          </div>
          <div className="metric-grid">
            <div className="metric"><span>Active projects</span><strong>08</strong><em>Across your workspace</em></div>
            <div className="metric"><span>Open leads</span><strong>24</strong><em>Ready for follow-up</em></div>
            <div className="metric"><span>Tasks completed</span><strong>76%</strong><em>This month</em></div>
          </div>
          <div className="preview-lower">
            <div className="activity-card">
              <div className="card-title">Recent activity <span>View all ↗</span></div>
              <div className="activity-row"><b className="activity-icon blue">W</b><div><strong>Website refresh</strong><small>Project status updated</small></div><time>2h ago</time></div>
              <div className="activity-row"><b className="activity-icon purple">C</b><div><strong>New customer record</strong><small>Added to your workspace</small></div><time>5h ago</time></div>
              <div className="activity-row"><b className="activity-icon green">✓</b><div><strong>Homepage review</strong><small>Task marked complete</small></div><time>1d ago</time></div>
            </div>
            <div className="progress-card"><div className="card-title">Project progress</div><div className="progress-number">76%</div><div className="progress-track"><span /></div><small>6 of 8 milestones completed</small><div className="progress-note">↗ <span>On track this week</span></div></div>
          </div>
          <p className="preview-disclaimer">Illustrative interface preview — not a live dashboard.</p>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="announcement"><span className="announcement-pill">INTRODUCING</span> A more connected way to run your business. <a href="#features">Explore BusinessOS <Arrow /></a></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="BusinessOS home"><span className="brand-mark">B</span><span>BusinessOS</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          <a href="#platform" onClick={closeMenu}>Platform</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#experience" onClick={closeMenu}>Experience Center</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </nav>
        <div className="header-actions"><a className="login-link" href="mailto:hello@businessos.example?subject=BusinessOS%20access">Contact</a><a className="button button-dark button-small" href="#contact">Get started <Arrow /></a></div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> THE BUSINESS WORKSPACE</div>
            <h1>Run your business.<br /><span>Not your tools.</span></h1>
            <p className="hero-description">Your customers, projects, website work and business workflows — brought together in one clear place.</p>
            <div className="hero-actions"><a className="button button-blue" href="#contact">Discover BusinessOS <Arrow /></a><a className="text-link" href="#platform">Explore the platform <span>↓</span></a></div>
            <div className="hero-proof"><div className="proof-avatars"><span> B </span><span>OS</span><span>+</span></div><p>One workspace. A clearer way forward.</p></div>
          </div>
          <div className="hero-visual"><div className="visual-glow" /><DashboardPreview /><div className="floating-note"><span className="note-check">✓</span><span><strong>Everything in context</strong><small>Work stays connected</small></span></div></div>
        </section>

        <section className="trust-strip"><p>DESIGNED TO BRING YOUR BUSINESS WORK TOGETHER</p><div><span>WEBSITE</span><b>·</b><span>CUSTOMERS</span><b>·</b><span>PROJECTS</span><b>·</b><span>WORKFLOWS</span><b>·</b><span>INSIGHTS</span></div></section>

        <section className="platform-section section-wrap" id="platform">
          <div className="section-heading centered"><span className="eyebrow">A CONNECTED PLATFORM</span><h2>Less switching.<br /><span>More meaningful work.</span></h2><p>BusinessOS is being designed as a practical operating workspace for the everyday work behind a business.</p></div>
          <div className="platform-grid">
            <article className="platform-card platform-large"><div className="platform-card-copy"><span className="card-kicker">01 / WORKSPACE</span><h3>Your business,<br />in one view.</h3><p>Bring the moving parts of your business into a workspace that feels organized and easy to understand.</p><a href="#features">Explore the workspace <Arrow /></a></div><div className="workspace-illustration"><div className="workspace-bar"><span /> <span /> <span /></div><div className="workspace-lines"><i /><i /><i /><i /></div><div className="workspace-panels"><b /><b /><b /></div></div></article>
            <article className="platform-card platform-ai"><div className="card-kicker">02 / AI TOOLS</div><div className="ai-orbit"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core">✳</div><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /></div><h3>Useful AI.<br />Connected to work.</h3><p>Thoughtful AI assistance for planning, marketing and business productivity.</p><a href="#ai">Explore AI products <Arrow /></a></article>
            <article className="platform-card platform-web"><div className="card-kicker">03 / WEBSITE STUDIO</div><div className="browser-illustration"><div className="browser-top"><i /><i /><i /><span /></div><div className="browser-canvas"><b /><i /><i /><span /></div></div><h3>From idea<br />to online presence.</h3><p>Keep website projects, previews and customer feedback connected.</p><a href="#experience">Explore Website Studio <Arrow /></a></article>
          </div>
        </section>

        <section className="feature-section" id="features"><div className="section-wrap"><div className="section-heading"><span className="eyebrow">BUILT AROUND YOUR WORK</span><h2>Everything has<br /><span>a place.</span></h2><p>A considered set of tools designed to make everyday business operations easier to follow.</p></div><div className="feature-grid">{features.map((feature, index) => <article className="feature-item" key={feature.title}><div className="feature-icon">{feature.icon}</div><span className="feature-number">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></div></section>

        <section className="ai-section section-wrap" id="ai"><div className="ai-copy"><span className="eyebrow">BUSINESSOS AI</span><h2>A thoughtful assistant<br />for the work <span>ahead.</span></h2><p>Explore a connected family of AI product experiences designed to support business planning, marketing, website creation and customer workflows.</p><a className="button button-dark" href="#contact">Explore AI experiences <Arrow /></a><small>AI product interfaces are planned experiences; availability depends on future implementation.</small></div><div className="ai-product-list"><div className="ai-product active"><span className="ai-product-icon">✳</span><div><strong>AI Business Assistant</strong><small>Think through the next step</small></div><Arrow /></div><div className="ai-product"><span className="ai-product-icon">◈</span><div><strong>AI Marketing Studio</strong><small>Shape your next campaign</small></div><Arrow /></div><div className="ai-product"><span className="ai-product-icon">⌘</span><div><strong>AI Website Studio</strong><small>Explore a website direction</small></div><Arrow /></div><div className="ai-product"><span className="ai-product-icon">◎</span><div><strong>AI CRM Assistant</strong><small>Make customer context useful</small></div><Arrow /></div></div></section>

        <section className="experience-section" id="experience"><div className="section-wrap experience-inner"><div className="experience-copy"><span className="eyebrow">EXPERIENCE CENTER</span><h2>See what your<br />business <span>could become.</span></h2><p>Explore the planned template experience: industry directions, layouts, color systems and typography combinations — organized so you can compare ideas with clarity.</p><a className="button button-blue" href="#contact">Explore the concept <Arrow /></a><small>Template gallery and live customization are part of the planned roadmap.</small></div><div className="template-board"><div className="template-board-head"><span>BUSINESS WEBSITE CONCEPTS</span><span>PREVIEW COLLECTION ↗</span></div><div className="template-grid"><div className="template template-one"><div className="template-art art-one"><i /><b /><span /></div><strong>Studio / Creative</strong><small>Editorial · Minimal</small></div><div className="template template-two"><div className="template-art art-two"><i /><b /><span /></div><strong>Commerce / Modern</strong><small>Clean · Product-led</small></div><div className="template template-three"><div className="template-art art-three"><i /><b /><span /></div><strong>Services / Professional</strong><small>Structured · Clear</small></div><div className="template template-four"><div className="template-art art-four"><i /><b /><span /></div><strong>Wellness / Calm</strong><small>Warm · Spacious</small></div></div><div className="template-board-foot"><span>Curated directions</span><strong>Designed for many kinds of business <Arrow /></strong></div></div></div></section>

        <section className="pricing-section section-wrap" id="pricing"><div className="section-heading centered"><span className="eyebrow">SIMPLE BY DESIGN</span><h2>Room to grow.<br /><span>Clarity at every step.</span></h2><p>BusinessOS plans are being shaped around different stages of business operations.</p><div className="billing-toggle"><button className={billing === 'monthly' ? 'selected' : ''} onClick={() => setBilling('monthly')}>Overview</button><button className={billing === 'yearly' ? 'selected' : ''} onClick={() => setBilling('yearly')}>Roadmap</button></div></div><div className="pricing-grid">{plans.map((plan, index) => <article className={index === 1 ? 'price-card featured' : 'price-card'} key={plan.name}><span className="plan-name">{plan.name}</span><h3>{billing === 'monthly' ? plan.price : (index === 0 ? 'Available concept' : 'Planned')}</h3><p>{plan.description}</p><small className="plan-detail">{billing === 'monthly' ? plan.detail : 'Roadmap direction — details may change'}</small><a className={index === 1 ? 'button button-blue full-button' : 'button button-outline full-button'} href="#contact">Talk to us <Arrow /></a><div className="plan-divider" /><span className="included-label">PLANNED HIGHLIGHTS</span>{plan.items.map(item => <div className="plan-item" key={item}><span>✓</span>{item}</div>)}</article>)}</div><p className="pricing-note">No payment is collected on this website. Paid plans are not currently available for purchase.</p></section>

        <section className="about-section" id="about"><div className="section-wrap about-inner"><div><span className="eyebrow">OUR POINT OF VIEW</span><h2>Technology should<br />make work <span>feel simpler.</span></h2></div><div className="about-copy"><p>BusinessOS is an India-first project with a global outlook: a connected business workspace that aims to make useful tools feel more accessible, understandable and cohesive.</p><a href="#contact" className="text-link">Get in touch <Arrow /></a></div></div></section>

        <section className="faq-section section-wrap"><div className="faq-title"><span className="eyebrow">GOOD TO KNOW</span><h2>Questions,<br /><span>answered.</span></h2></div><div className="faq-list"><details><summary>What is BusinessOS?<span>＋</span></summary><p>BusinessOS is a planned business management and website development workspace that brings customers, projects, website work and productivity tools together.</p></details><details><summary>Is BusinessOS available now?<span>＋</span></summary><p>This website is an early public product presentation. The dashboard, AI tools, CRM and other modules must be implemented and connected before they can be used as live services.</p></details><details><summary>Will it support mobile devices?<span>＋</span></summary><p>Yes. The product direction is mobile-first, with responsive layouts and touch-friendly controls for Android and iPhone screens.</p></details><details><summary>Will there be an Experience Center?<span>＋</span></summary><p>The Experience Center is planned as a curated collection of website and dashboard concepts. Its template generation and preview features are not live yet.</p></details><details><summary>How can I get in touch?<span>＋</span></summary><p>Use the contact section below to send a message or discuss the project direction.</p></details></div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><span className="eyebrow">START A CONVERSATION</span><h2>Let’s build a<br />clearer way <span>to work.</span></h2><p>Have a question or want to follow the BusinessOS journey? Send a message.</p></div><a className="button button-white" href="mailto:hello@businessos.example?subject=Hello%20BusinessOS">Contact BusinessOS <Arrow /></a></div></section>
      </main>

      <footer className="site-footer"><div className="section-wrap"><div className="footer-main"><div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark">B</span><span>BusinessOS</span></a><p>A more connected workspace<br />for the work behind your business.</p></div><div className="footer-column"><strong>PLATFORM</strong><a href="#platform">Overview</a><a href="#features">Features</a><a href="#ai">AI products</a><a href="#experience">Experience Center</a></div><div className="footer-column"><strong>BUSINESSOS</strong><a href="#about">About</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a></div><div className="footer-column"><strong>INFORMATION</strong><a href="mailto:hello@businessos.example?subject=Privacy%20Policy">Privacy enquiry</a><a href="mailto:hello@businessos.example?subject=Terms%20Enquiry">Terms enquiry</a><a href="#home">Back to top ↑</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BusinessOS. All rights reserved.</span><span>Made for clearer work.</span></div></div></footer>
    </>
  )
}

export default App
