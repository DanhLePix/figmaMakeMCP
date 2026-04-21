import './LandingPage.css'

const images = {
  logo: 'https://www.figma.com/api/mcp/asset/5ef90233-37c4-4d6b-bf44-ae439304ef30',
  hero: 'https://www.figma.com/api/mcp/asset/b06a00a3-5ea1-4b2f-a1cc-ee154d886cb5',
  howItWorks: 'https://www.figma.com/api/mcp/asset/d9f79572-b748-4847-a6fa-bf808268de87',
  why1: 'https://www.figma.com/api/mcp/asset/bcb2aa6e-0270-4743-8ed7-815d605ee942',
  why2: 'https://www.figma.com/api/mcp/asset/28793b9b-e4f2-400f-a7aa-d1c58648741c',
  why3: 'https://www.figma.com/api/mcp/asset/738657da-6dda-45a2-a680-36124043bca3',
  why4: 'https://www.figma.com/api/mcp/asset/55cdbbb7-87a2-4803-89f8-5db8935515d0',
  step1: 'https://www.figma.com/api/mcp/asset/cc3dbfce-1b7b-46a5-9e62-9391f5d9ce19',
  step2: 'https://www.figma.com/api/mcp/asset/508f4b9a-60d1-42f8-8da5-324803e1cf90',
  step3: 'https://www.figma.com/api/mcp/asset/135e2d47-d81b-4cb6-a846-06925faf38b8',
  step4: 'https://www.figma.com/api/mcp/asset/f20a126a-019c-4a78-bc04-d69aba5df8ca',
  search: 'https://www.figma.com/api/mcp/asset/07720e51-4834-4ca1-b350-2ab0f8500925',
  cert: 'https://www.figma.com/api/mcp/asset/82d06645-55f1-4e69-adc8-ba73cee554cb',
  kitchen: 'https://www.figma.com/api/mcp/asset/1190e624-515f-4f5b-84cc-496aa802e6e0',
  safety: 'https://www.figma.com/api/mcp/asset/8e3da183-865d-48c1-9866-3f320fddfd7e',
  chevron: 'https://www.figma.com/api/mcp/asset/0f6d7a84-8ec9-44b4-8a61-d945ee2ee661',
  pin: 'https://www.figma.com/api/mcp/asset/31bb598d-3c66-4ae8-a885-494b37bb5b4e',
  mail: 'https://www.figma.com/api/mcp/asset/0b1e2803-5fb0-4a4e-ab37-30f1ff018421',
  facebook: 'https://www.figma.com/api/mcp/asset/10d1ec0b-4673-41bb-94ba-8a3c7ab0e5af',
  instagram: 'https://www.figma.com/api/mcp/asset/7dfca5de-1542-4fbd-a302-c6b4bee976e0',
  youtube: 'https://www.figma.com/api/mcp/asset/4b75800d-7824-4f8d-9686-d7e8701699b2'
}

const whyCards = [
  {
    image: images.why1,
    title: 'Your kitchen, your rules',
    text: 'No storefront or overhead-cook on your schedule and be your own boss.'
  },
  {
    image: images.why2,
    title: 'Hamilton is hungry',
    text: 'Reach thousands of locals craving real home-cooked comfort food.'
  },
  {
    image: images.why3,
    title: 'Earn more',
    text: 'Get paid for orders, your recipes, and content rewards.'
  },
  {
    image: images.why4,
    title: 'Grow with ease',
    text: 'We handle the tools, marketing, and logistics to help you scale from hobby to brand.'
  }
]

const steps = [
  {
    image: images.step1,
    title: '1. Incoming orders',
    text: 'Get real-time requests through the easy-to-use COOCO app.'
  },
  {
    image: images.step2,
    title: '2. Cook your magic',
    text: 'Focus on flavor-prep and cook with love in your own kitchen.'
  },
  {
    image: images.step3,
    title: '3. Seamless delivery',
    text: "A COOCO rider picks up on time and delivers fresh to the customer's door."
  },
  {
    image: images.step4,
    title: '4. Track your success',
    text: 'Monitor earnings and growth with our pro-level dashboard.'
  }
]

const supportCards = [
  {
    icon: images.cert,
    title: 'Certification Made Easy',
    text: 'We guide you on how to get your Food Handler Certificate quickly.'
  },
  {
    icon: images.kitchen,
    title: 'Kitchen Confidence',
    text: "We'll help you prep your space for the Home Kitchen Approval process."
  },
  {
    icon: images.safety,
    title: 'Pro Safety Training',
    text: 'Access our free, step-by-step video vault on food safety and kitchen excellence.'
  }
]

const faqs = ['Cost?', 'Storefront?', 'Am I a fit?', 'How do I start?', 'What do I need to sign up?']

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-container header-inner">
          <div className="brand">
            <img src={images.logo} alt="COOCO" />
          </div>
          <nav className="header-nav" aria-label="Primary">
            <a href="/">MY FRIDGE</a>
            <a href="/">RECIPES</a>
            <a href="/">MEAL PLAN</a>
            <a href="/">BLOG</a>
            <a href="/">COMMUNITY</a>
            <a href="/">DEAL</a>
          </nav>
          <div className="header-actions">
            <label className="header-search" aria-label="Search">
              <img src={images.search} alt="" />
              <input type="search" placeholder="Search" />
            </label>
            <div className="avatar">A</div>
          </div>
        </div>
      </header>

      <section className="landing-hero">
        <img className="hero-image" src={images.hero} alt="Cooking" />
        <div className="hero-overlay" />
        <div className="landing-container hero-inner">
          <div className="hero-form">
            <h2>Ready to boost your sales?</h2>
            <form>
              <input type="text" placeholder="Your Business Name *" />
              <input type="text" placeholder="Business Owner First Name *" />
              <input type="text" placeholder="Business Owner Last Name *" />
              <input type="email" placeholder="Enter Your Business Email *" />
              <input type="tel" placeholder="Mobile Number *" />
              <label className="checkbox">
                <input type="checkbox" />
                <span>My Business Phone is the same as my Mobile Number</span>
              </label>
              <label className="checkbox">
                <input type="checkbox" />
                <span>I'd like to get updates and promotions by WhatsApp</span>
              </label>
              <button type="submit" className="primary-btn">Submit</button>
            </form>
            <div className="form-meta">
              <p>
                Already have an account? <span className="link">Login</span>
              </p>
              <p>
                This site is protected by reCAPTCHA and the Google
                <span className="link"> Privacy Policy</span> and
                <span className="link"> Terms of Service</span> apply.
              </p>
            </div>
          </div>
          <div className="hero-copy">
            <h1>Turn Your Kitchen into Hamilton's Favorite Neighborhood Spot.</h1>
            <p>
              Join COOCO's community of passionate home cooks. Share your secret recipes,
              reach thousands of hungry neighbors, and get paid for doing what you love.
            </p>
            <button className="primary-btn outline">Start Your Home Kitchen Journey - For Free</button>
          </div>
        </div>
      </section>

      <section className="landing-section">
        <div className="landing-container">
          <h2 className="section-title">Why Partner with COOCO?</h2>
          <div className="card-grid">
            {whyCards.map((card) => (
              <article key={card.title} className="feature-card">
                <div className="feature-image">
                  <img src={card.image} alt="" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section how-it-works">
        <div className="landing-container">
          <div className="hero-strip">
            <img src={images.howItWorks} alt="Cooking in kitchen" />
            <span className="strip-overlay" />
          </div>
          <h2 className="section-title">
            How It Works:
            <span>You Cook, We Handle the Rest</span>
          </h2>
          <div className="card-grid">
            {steps.map((card) => (
              <article key={card.title} className="feature-card">
                <div className="feature-image">
                  <img src={card.image} alt="" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section zero-experience">
        <div className="landing-container zero-header">
          <div>
            <h2 className="section-title">
              Zero Experience Needed.
              <span>We Set the Stage.</span>
            </h2>
          </div>
          <p>
            Joining is 100% Free. We walk you through every legal step to ensure you're
            Hamilton-certified and ready to thrive.
          </p>
        </div>
        <div className="landing-container support-grid">
          {supportCards.map((card) => (
            <article key={card.title} className="support-card">
              <div className="support-icon">
                <img src={card.icon} alt="" />
              </div>
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section faq">
        <div className="landing-container faq-grid">
          <div>
            <p className="eyebrow">Welcome to COOCO FAQ!</p>
            <h2 className="section-title">Everything You Need to Know About Us</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <div key={item} className="faq-row">
                <span>{item}</span>
                <img src={images.chevron} alt="" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-container footer-grid">
          <div className="footer-brand">
            <img src={images.logo} alt="COOCO" />
            <div>
              <p className="footer-title">COOCO CORPORATION</p>
              <p className="footer-line">
                <img src={images.pin} alt="" />
                175 Longwood Rd S, B21, Hamilton, Ontario, Canada, L8P 0A1
              </p>
              <p className="footer-line">
                <img src={images.mail} alt="" />
                contact@cooco.app
              </p>
              <div className="socials">
                <span className="social fb">
                  <img src={images.facebook} alt="" />
                </span>
                <span className="social ig">
                  <img src={images.instagram} alt="" />
                </span>
                <span className="social yt">
                  <img src={images.youtube} alt="" />
                </span>
              </div>
            </div>
          </div>
          <div className="footer-links">
            <div>
              <h4>Our secret sauces</h4>
              <div className="links-columns">
                <div>
                  <a href="/">Virtual Fridge</a>
                  <a href="/">Recipes</a>
                  <a href="/">Meal Plans</a>
                  <a href="/">Blogs</a>
                </div>
                <div>
                  <a href="/">Deals</a>
                  <a href="/">Community</a>
                  <a href="/">Search</a>
                  <a href="/">Blogs</a>
                </div>
              </div>
            </div>
            <div>
              <h4>Our company</h4>
              <div className="links-columns">
                <div>
                  <a href="/">About us</a>
                  <a href="/">Press</a>
                  <a href="/">Contact</a>
                  <a href="/">FAQ</a>
                </div>
                <div>
                  <a href="/">Terms of services</a>
                  <a href="/">Privacy policy</a>
                  <a href="/">Cookie policy</a>
                </div>
              </div>
              <button className="subscribe">Subscribe now</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
