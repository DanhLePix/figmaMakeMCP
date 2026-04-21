import './Footer.css'

const images = {
  logo: 'https://www.figma.com/api/mcp/asset/66e8b8e4-6d8a-4121-b3bd-bb5eaafc7ec0',
  location: 'https://www.figma.com/api/mcp/asset/d7e9c22d-fb41-436e-9ab9-1767087b0e08',
  mail: 'https://www.figma.com/api/mcp/asset/65d6863f-84da-4b0b-9531-39a8f4501067',
  facebook: 'https://www.figma.com/api/mcp/asset/ae725c1e-faba-4d5a-8397-f3e63ae3e8d4',
  instagram: 'https://www.figma.com/api/mcp/asset/b63002ce-de74-4884-a824-f7f26bc1365c',
  youtube: 'https://www.figma.com/api/mcp/asset/991df576-de35-453d-9b99-a0d0f837d25c'
}

export default function Footer() {
  return (
    <footer className="footer" data-node-id="24003:767">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-logo">
            <img src={images.logo} alt="Cooco" />
          </div>
          <div className="footer-brand-content">
            <p className="footer-brand-title">COOCO CORPORATION</p>
            <div className="footer-contact">
              <img src={images.location} alt="" />
              <span>175 Longwood Rd S, B21, Hamilton, Ontario, Canada, L8P 0A1</span>
            </div>
            <div className="footer-contact">
              <img src={images.mail} alt="" />
              <span>contact@cooco.app</span>
            </div>
            <div className="footer-socials">
              <button className="footer-social footer-social--facebook" type="button" aria-label="Facebook">
                <img src={images.facebook} alt="" />
              </button>
              <button className="footer-social footer-social--instagram" type="button" aria-label="Instagram">
                <img src={images.instagram} alt="" />
              </button>
              <button className="footer-social footer-social--youtube" type="button" aria-label="YouTube">
                <img src={images.youtube} alt="" />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <p className="footer-heading">Our secret sauces</p>
          <div className="footer-links-grid">
            <div className="footer-links">
              <a href="#">Virtual Fridge</a>
              <a href="#">Recipes</a>
              <a href="#">Meal Plans</a>
              <a href="#">Blogs</a>
            </div>
            <div className="footer-links">
              <a href="#">Deals</a>
              <a href="#">Community</a>
              <a href="#">Search</a>
              <a href="#">Blogs</a>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <p className="footer-heading">Our company</p>
          <div className="footer-links-grid">
            <div className="footer-links">
              <a href="#">About us</a>
              <a href="#">Press</a>
              <a href="#">Contact</a>
              <a href="#">FAQ</a>
            </div>
            <div className="footer-links">
              <a href="#">Terms of services</a>
              <a href="#">Privacy policy</a>
              <a href="#">Cookie policy</a>
            </div>
          </div>
          <button className="footer-subscribe" type="button">Subcribe now</button>
        </div>
      </div>
    </footer>
  )
}
