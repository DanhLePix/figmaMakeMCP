import './CartStep2Page.css'
import Header from './Header'

export default function CartStep2Page() {
  return (
    <div className="cart2-page">
      <Header />
      <main className="cart2-main">
        <div className="cart2-shell">
          <section className="cart2-card">
            <div className="cart2-header">
              <h1>Step 2: Payment Method</h1>
            </div>

            <div className="cart2-options">
              <button className="cart2-option" type="button">
                Cash on Delivery (COD)
              </button>
              <button className="cart2-option" type="button">
                E-wallet payment
              </button>
            </div>

            <div className="cart2-actions">
              <button className="cart2-back" type="button">
                Back
              </button>
              <button className="cart2-primary" type="button">
                Continue to confirmation
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
