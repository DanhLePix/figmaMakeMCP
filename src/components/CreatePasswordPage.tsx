import './CreatePasswordPage.css'
import Header from './Header'

const images = {
  hero:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80'
}

export default function CreatePasswordPage() {
  return (
    <div className="create-password-page">
      <Header />

      <main className="create-password-hero" role="main">
        <div className="create-password-card" role="form" aria-label="Create password">
          <h1>Create password</h1>
          <form className="create-password-form">
            <label className="create-password-field">
              <span className="sr-only">Password</span>
              <input type="password" placeholder="Password *" />
            </label>
            <label className="create-password-field">
              <span className="sr-only">Repeat password</span>
              <input type="password" placeholder="Repeat Password *" />
            </label>
            <button className="create-password-submit" type="button">
              Submit
            </button>
          </form>
        </div>
        <img className="create-password-hero-image" src={images.hero} alt="Cooking" />
      </main>
    </div>
  )
}
