import './LoginPage.css'

const images = {
  avatar: 'https://www.figma.com/api/mcp/asset/42aa7a91-4fc1-4f05-9c49-44500df2fb12',
  google: 'https://www.figma.com/api/mcp/asset/7099335f-7f5e-422f-911e-94a5dd45480e',
  facebook: 'https://www.figma.com/api/mcp/asset/e201fd82-962b-4e67-9169-3b166dd7b667'
}

export default function LoginPage() {
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-avatar">
          <img src={images.avatar} alt="" />
        </div>
        <p className="login-title">WELCOME TO COOCO !</p>
        <div className="login-subtitle">
          <span>New hear?</span>
          <a href="/signup">Sign Up</a>
        </div>

        <input
          className="login-input"
          type="email"
          placeholder="ngan.phan@pix.com.vn"
          aria-label="Email"
        />
        <input
          className="login-input"
          type="password"
          placeholder="••••••••••••••"
          aria-label="Password"
        />

        <div className="login-row">
          <label className="login-remember">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>
          <a className="login-forgot" href="#">
            Forgot password?
          </a>
        </div>

        <button className="login-submit" type="button">
          SIGN IN
        </button>

        <div className="login-divider">
          <span>or continue with</span>
        </div>

        <div className="login-socials">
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
