 import { useMemo, useState } from 'react'
import {
  BatteryCharging,
  Calculator,
  ChevronRight,
  CircleCheck,
  Droplets,
  Grid2X2,
  Headphones,
  Home,
  Leaf,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  UserRound,
  X,
  Zap,
} from 'lucide-react'
import './index.css'

const PHONE = '919102076485'
const DISPLAY_PHONE = '+91 91020 76485'
const CURRENT_YEAR = new Date().getFullYear()

const services = [
  { icon: Sun, title: 'Solar Installation', text: 'Premium rooftop solar solutions for homes and businesses.', color: 'yellow' },
  { icon: BatteryCharging, title: 'Hybrid Solar', text: 'Reliable power with solar, battery and grid backup.', color: 'green' },
  { icon: Grid2X2, title: 'On-Grid Solar', text: 'Reduce your electricity bill with net-metering systems.', color: 'blue' },
  { icon: Droplets, title: 'Panel Cleaning', text: 'Professional cleaning for higher performance and lifespan.', color: 'cyan' },
]

const comparisons = [
  { name: 'On-Grid', icon: Grid2X2, best: 'Lower electricity bills', battery: 'No battery', backup: 'Grid only', note: 'Best for homes with reliable grid power' },
  { name: 'Hybrid', icon: BatteryCharging, best: 'Maximum flexibility', battery: 'Battery included', backup: 'Day & night', note: 'Best for homes needing backup power' },
  { name: 'Off-Grid', icon: Sun, best: 'Complete independence', battery: 'Large battery bank', backup: 'Battery based', note: 'Best for remote locations' },
]

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [capacity, setCapacity] = useState('5')
  const [unit, setUnit] = useState('kW')
  const [systemType, setSystemType] = useState('On-Grid')
  const [quality, setQuality] = useState('Standard')
  const [customerType, setCustomerType] = useState('Domestic')
  const [district, setDistrict] = useState('Arrah')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [loginOpen, setLoginOpen] = useState(false)

  const estimate = useMemo(() => {
    const entered = Number(capacity) || 0
    const kw = unit === 'MW' ? entered * 1000 : entered
    let perKw = 0

    if (systemType === 'Hybrid') {
      perKw = quality === 'Standard' ? 120000 : 140000
    } else if (systemType === 'Off-Grid') {
      perKw = quality === 'Standard' ? 110000 : 130000
    } else if (kw >= 500 || customerType === 'Commercial' && kw >= 11) {
      perKw = kw >= 500
        ? (quality === 'Standard' ? 70000 : 80000)
        : (quality === 'Standard' ? 70000 : 80000)
    } else {
      perKw = quality === 'Standard' ? 70000 : 80000
    }

    return {
      kw,
      perKw,
      total: kw * perKw,
      production: kw * 4.2,
      roof: kw * 100,
    }
  }, [capacity, unit, systemType, quality, customerType])

  const openWhatsApp = (message = 'Namaste! I want to know more about solar installation.') => {
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="site">
      <div className="top-strip">
        <span><CircleCheck size={14} /> Bihar's trusted solar partner</span>
        <a href={`tel:+${PHONE}`}><Phone size={14} /> {DISPLAY_PHONE}</a>
      </div>

      <header className="header">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
          <span className="brand-mark"><Sun size={28} /></span>
          <span><strong>ANAND</strong><small>SOLAR ADVICE</small></span>
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <button onClick={() => scrollTo('home')}>Home</button>
          <button onClick={() => scrollTo('services')}>Services</button>
          <button onClick={() => scrollTo('calculator')}>Calculator</button>
          <button onClick={() => scrollTo('cleaning')}>Cleaning</button>
          <button onClick={() => scrollTo('rates')}>Rates</button>
        </nav>
        <div className="header-actions">
          <button className="login-btn" onClick={() => setLoginOpen(true)}><UserRound size={18} /> Login</button>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg" />
          <div className="hero-content">
            <div className="eyebrow"><span /> Smart solar. Lower bills.</div>
            <h1>Power Your Future with <em>Clean Solar Energy</em></h1>
            <p>Expert solar consultation and installation for homes, businesses and industries across Bihar.</p>
            <div className="hero-actions">
              <button className="btn primary" onClick={() => scrollTo('calculator')}><Calculator size={19} /> Calculate Price</button>
              <button className="btn light" onClick={() => openWhatsApp()}><MessageCircle size={19} /> WhatsApp Us</button>
            </div>
            <div className="trust-row">
              <span><ShieldCheck /> Verified Experts</span>
              <span><Zap /> Fast Service</span>
              <span><Leaf /> Go Green</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="stat-card stat-one"><strong>₹0</strong><span>Electricity worry</span></div>
            <div className="stat-card stat-two"><strong>25+</strong><span>Years warranty</span></div>
          </div>
        </section>

        <section className="quick-actions" aria-label="Quick actions">
          <button onClick={() => scrollTo('calculator')}><span className="qa-icon yellow"><Calculator /></span><span><strong>Calculator</strong><small>Estimate cost</small></span><ChevronRight /></button>
          <button onClick={() => scrollTo('rates')}><span className="qa-icon blue"><Grid2X2 /></span><span><strong>Rates & Subsidy</strong><small>Check solar rates</small></span><ChevronRight /></button>
          <button onClick={() => scrollTo('cleaning')}><span className="qa-icon green"><Droplets /></span><span><strong>Panel Cleaning</strong><small>Book a cleaning</small></span><ChevronRight /></button>
          <button onClick={() => openWhatsApp()}><span className="qa-icon whatsapp"><MessageCircle /></span><span><strong>WhatsApp</strong><small>Chat instantly</small></span><ChevronRight /></button>
        </section>

        <section className="section" id="services">
          <div className="section-heading">
            <div><span className="kicker">OUR SERVICES</span><h2>Solar solutions for every need</h2></div>
            <p>From consultation to installation and maintenance, we handle everything.</p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text, color }) => (
              <article className="service-card" key={title}>
                <div className={`service-icon ${color}`}><Icon /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <button onClick={() => title === 'Panel Cleaning' ? scrollTo('cleaning') : title === 'Solar Installation' ? scrollTo('inquiry') : scrollTo('calculator')}>
                  Learn more <ChevronRight size={17} />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="calculator-section" id="calculator">
          <div className="calculator-shell">
            <div className="calculator-form">
              <span className="kicker">SOLAR PRICE CALCULATOR</span>
              <h2>Find your estimated solar cost</h2>
              <p className="muted">Enter your requirements for a quick estimate.</p>

              <label>Solar Capacity
                <div className="capacity-row">
                  <input type="number" min="0.1" step="0.1" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
                  <select value={unit} onChange={(e) => setUnit(e.target.value)}><option>kW</option><option>MW</option></select>
                </div>
              </label>

              <div className="form-grid">
                <label>System Type
                  <select value={systemType} onChange={(e) => setSystemType(e.target.value)}>
                    <option>On-Grid</option><option>Hybrid</option><option>Off-Grid</option>
                  </select>
                </label>
                <label>Quality
                  <select value={quality} onChange={(e) => setQuality(e.target.value)}>
                    <option>Standard</option><option>Premium</option>
                  </select>
                </label>
                <label>Customer Type
                  <select value={customerType} onChange={(e) => setCustomerType(e.target.value)}>
                    <option>Domestic</option><option>Commercial</option>
                  </select>
                </label>
                <label>Location / District
                  <select value={district} onChange={(e) => setDistrict(e.target.value)}>
                    <option>Arrah</option><option>Bhojpur</option><option>Patna</option><option>Other Bihar District</option>
                  </select>
                </label>
              </div>
              {systemType === 'On-Grid' && <div className="discount-note"><Sparkles size={16} /> ₹5,000/kW special discount applied</div>}
            </div>

            <div className="estimate-card">
              <div className="estimate-top"><span>Estimated Cost</span><span className="live-dot">Live estimate</span></div>
              <strong className="total">{formatINR(estimate.total)}</strong>
              <span className="per-kw">{formatINR(estimate.perKw)} / kW</span>
              <div className="estimate-stats">
                <div><Zap /><span><small>Annual Units</small><strong>{Math.round(estimate.production * 365).toLocaleString('en-IN')} kWh</strong></span></div>
                <div><Grid2X2 /><span><small>Roof Area</small><strong>{Math.round(estimate.roof)} sq. ft.</strong></span></div>
              </div>
              <button className="btn estimate-btn" onClick={() => openWhatsApp(`Namaste! I got an estimate of ${formatINR(estimate.total)} for a ${capacity} ${unit} ${systemType} solar system in ${district}. Please share more details.`)}>
              <div style={{ display: 'grid', gap: '10px', marginTop: '14px', marginBottom: '12px' }}>
  <input
    type="text"
    placeholder="आपका पूरा नाम (Full Name) *"
    value={customerName}
    onChange={(e) => setCustomerName(e.target.value)}
    style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', width: '100%' }}
  />
  <input
    type="tel"
    placeholder="मोबाइल नंबर (Mobile Number) *"
    value={customerPhone}
    onChange={(e) => setCustomerPhone(e.target.value)}
    style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', width: '100%' }}
  />
  <input
    type="text"
    placeholder="पूरा पता / गाँव / शहर (Full Address) *"
    value={customerAddress}
    onChange={(e) => setCustomerAddress(e.target.value)}
    style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', width: '100%' }}
  />
</div>
<button
  type="button"
  className="estimate-btn"
  onClick={() => {
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      alert('कृपया कोटेशन के लिए अपना नाम, मोबाइल नंबर और पूरा पता भरें।')
      return
    }
    const msg = `Namaste ANAND SOLAR ADVICE!\n*Name:* ${customerName}\n*Mobile:* ${customerPhone}\n*Address:* ${customerAddress}, ${district}\n*System:* ${capacity} ${unit} ${systemType} (${quality} - ${customerType})\n*Estimated Cost:* ${formatINR(estimate.total)}\nPlease share more details.`
    openWhatsApp(msg)
  }}
>
  Get Exact Quote on WhatsApp
</button> 
         <MessageCircle size={19} /> Get Exact Quote
              </button>
              <small>*Approximate estimate. Final pricing depends on site survey.</small>
            </div>
          </div>
        </section>

        <section className="section cleaning" id="cleaning">
          <div className="cleaning-card">
            <div className="cleaning-copy">
              <span className="kicker">PANEL CLEANING</span>
              <h2>Clean panels. Maximum output.</h2>
              <p>Dust and pollution can reduce solar generation. Our trained team keeps your panels safe, clean and efficient.</p>
              <ul>
                <li><CircleCheck /> Safe professional cleaning</li>
                <li><CircleCheck /> No damage to solar panels</li>
                <li><CircleCheck /> Improved power generation</li>
              </ul>
              <button className="btn primary" onClick={() => openWhatsApp('Namaste! I want to book a solar panel cleaning service.')}>Book Cleaning <ChevronRight /></button>
            </div>
            <div className="cleaning-visual">
              <div className="shine"><Sparkles /></div>
              <div className="panel-art">
                {[0, 1, 2].map((row) => <div className="panel-row" key={row}>{[0, 1, 2].map((cell) => <span key={cell} />)}</div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="rates">
          <div className="section-heading centered">
            <div><span className="kicker">CURRENT RATES</span><h2>Transparent solar pricing</h2></div>
          </div>
          <div className="rates-grid">
            <article>
              <div className="rate-head"><Grid2X2 /><span>On-Grid</span></div>
              <table><tbody>
                <tr><td>Residential Standard</td><td>₹70,000/kW</td></tr>
                <tr><td>Residential Premium</td><td>₹80,000/kW</td></tr>
                <tr><td>Commercial Standard</td><td>₹70,000/kW</td></tr>
                <tr><td>MW Standard</td><td>₹80,000/kW</td></tr>
              </tbody></table>
              <small>All on-grid rates include ₹0/kW discount.</small>
            </article>
            <article>
              <div className="rate-head"><BatteryCharging /><span>Hybrid</span></div>
              <table><tbody>
                <tr><td>Standard Lithium</td><td>₹1,20,000/kW</td></tr>
                <tr><td>Premium Lithium</td><td>₹1,40,000/kW</td></tr>
              </tbody></table>
              <small>Includes battery backup system.</small>
            </article>
            <article>
              <div className="rate-head"><Sun /><span>Off-Grid</span></div>
              <table><tbody>
                <tr><td>Standard</td><td>₹1,10,000/kW</td></tr>
                <tr><td>Premium</td><td>₹1,30,000/kW</td></tr>
              </tbody></table>
              <small>Complete independent power solution.</small>
            </article>
          </div>
        </section>

        <section className="section comparison" id="compare">
          <div className="section-heading centered">
            <div><span className="kicker">COMPARE SYSTEMS</span><h2>Choose the right solar system</h2></div>
          </div>
          <div className="comparison-grid">
            {comparisons.map(({ name, icon: Icon, best, battery, backup, note }) => (
              <article key={name}>
                <div className="compare-icon"><Icon /></div>
                <h3>{name}</h3>
                <div><small>Best for</small><strong>{best}</strong></div>
                <div><small>Battery</small><strong>{battery}</strong></div>
                <div><small>Power Backup</small><strong>{backup}</strong></div>
                <p>{note}</p>
                <button onClick={() => { setSystemType(name); scrollTo('calculator') }}>Choose {name}</button>
              </article>
            ))}
          </div>
        </section>

        <section className="section inquiry" id="inquiry">
          <div className="inquiry-card">
            <div className="inquiry-copy">
              <span className="kicker">FREE CONSULTATION</span>
              <h2>Ready to switch to solar?</h2>
              <p>Share your details and our expert team will help you find the best solution.</p>
              <div className="contact-list">
                <a href={`tel:+${PHONE}`}><span><Phone /></span><div><small>Call us</small><strong>{DISPLAY_PHONE}</strong></div></a>
                <a href="mailto:diwakarecotrivasolution@gmail.com"><span><MessageCircle /></span><div><small>Email us</small><strong>diwakarecotrivasolution@gmail.com</strong></div></a>
              </div>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              openWhatsApp(`Namaste! Solar inquiry:\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nDistrict: ${data.get('district')}\nRequirement: ${data.get('message')}`)
            }}>
              <div className="form-grid">
                <label>Full Name<input name="name" placeholder="Enter your name" required /></label>
                <label>Phone Number<input name="phone" type="tel" placeholder="+91 98765 43210" required /></label>
              </div>
              <label>District
                <select name="district"><option>Arrah</option><option>Bhojpur</option><option>Patna</option><option>Other Bihar District</option></select>
              </label>
              <label>Tell us your requirement<textarea name="message" placeholder="Home rooftop, business, capacity..." rows="3" /></label>
              <button className="btn primary" type="submit">Send Inquiry <ChevronRight /></button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <div className="brand">
            <span className="brand-mark"><Sun size={26} /></span>
            <span><strong>ANAND</strong><small>SOLAR ADVICE</small></span>
          </div>
          <p>Clean energy solutions across Bihar for a brighter and sustainable future.</p>
        </div>
        <div><h4>Quick Links</h4><button onClick={() => scrollTo('services')}>Services</button><button onClick={() => scrollTo('calculator')}>Calculator</button><button onClick={() => scrollTo('rates')}>Solar Rates</button></div>
        <div><h4>Contact</h4><a href={`tel:+${PHONE}`}><Phone /> {DISPLAY_PHONE}</a><a href="mailto:diwakarecotrivasolution@gmail.com"><Headphones /> Email Us</a><span><Grid2X2 /> Bihar, India</span></div>
      </footer>
      <div className="copyright">© {CURRENT_YEAR} ANAND SOLAR ADVICE. All rights reserved.</div>

      <nav className="bottom-nav">
        <button onClick={() => scrollTo('home')}><Home /><span>Home</span></button>
        <button onClick={() => scrollTo('calculator')}><Calculator /><span>Calculator</span></button>
        <button onClick={() => scrollTo('cleaning')}><Droplets /><span>Cleaning</span></button>
        <button onClick={() => scrollTo('rates')}><Grid2X2 /><span>Rates</span></button>
        <a href={`tel:+${PHONE}`}><Phone /><span>Call</span></a>
      </nav>

      {loginOpen && (
        <div className="modal-backdrop" onMouseDown={() => setLoginOpen(false)}>
          <div className="login-modal" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setLoginOpen(false)}><X /></button>
            <div className="login-icon"><UserRound /></div>
            <h3>Customer Login</h3>
            <p>Enter your details to continue</p>
            <form onSubmit={(e) => { e.preventDefault(); setLoginOpen(false); alert('Login request received. This demo stores no credentials.') }}>
              <label>Phone Number<input type="tel" placeholder="+91 98765 43210" required /></label>
              <button className="btn primary" type="submit">Continue</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
