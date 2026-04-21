import './Header.css'

const images = {
  logo: 'https://www.figma.com/api/mcp/asset/0c652bde-3862-4e28-b39d-29affb041d37',
  search: 'https://www.figma.com/api/mcp/asset/bed15cfa-8c84-4e95-831c-d126f70b454d',
  cart: 'https://www.figma.com/api/mcp/asset/923ed51c-403d-448a-8680-c22e1fff4942'
}

const navLinks = [
  'MY FRIDGE',
  'RECIPES',
  'MEAL PLAN',
  'BLOG',
  'COMMUNITY',
  'DEAL'
]

export default function Header() {
  return (
    <header className="page-header">
      <div className="page-container header-inner">
        <div className="logo">
          <img src={images.logo} alt="Cooco" />
        </div>
        <nav className="nav-links">
          {navLinks.map((label) => (
            <a key={label} className="nav-link" href="#">
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <label className="search-box" aria-label="Search">
            <img src={images.search} alt="" className="search-icon" />
            <input
              className="search-input"
              type="search"
              placeholder="Search"
            />
          </label>
          <button className="cart-button" aria-label="Cart">
            <img src={images.cart} alt="" />
            <span className="cart-badge">3</span>
          </button>
          <button className="avatar" aria-label="Account">
            A
          </button>
        </div>
      </div>
    </header>
  )
}
