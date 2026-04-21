import './SignupPage.css'

const images = {
  avatar: 'https://www.figma.com/api/mcp/asset/736a20a1-f355-4c63-b882-b57377b822fa',
  google: 'https://www.figma.com/api/mcp/asset/2f018b9e-7361-4a25-80c5-8642b924fc01',
  facebook: 'https://www.figma.com/api/mcp/asset/82398258-55dc-4b6a-90f4-bfdc7318718c'
}

export default function SignupPage() {
  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-avatar">
          <img src={images.avatar} alt="" />
        </div>
        <p className="signup-title">WELCOME TO COOCO !</p>
        <div className="signup-subtitle">
          <span>Aleary member ?</span>
          <a href="/login">Sign In</a>
        </div>

        <input
          className="signup-input"
          type="email"
          placeholder="ngan.phan@pix.com.vn"
          aria-label="Email"
        />
        <input
          className="signup-input"
          type="text"
          placeholder="Referral code"
          aria-label="Referral code"
        />
        <input
          className="signup-input"
          type="password"
          placeholder="••••••••••••••"
          aria-label="Password"
        />
        <input
          className="signup-input"
          type="password"
          placeholder="Repeat Password"
          aria-label="Repeat password"
        />

        <button className="signup-submit" type="button">
          SIGN UP
        </button>

        <div className="signup-divider">
          <span>or continue with</span>
        </div>

        <div className="signup-socials">
          <button className="social-button" type="button">
            <img src={images.google} alt="" />
            Google
          </button>
          <button className="social-button" type="button">
            <img src={images.facebook} alt="" />
            Facebook
          </button>
        </div>
      </div>
    </div>
  )
}
