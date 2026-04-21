import './CartStepPage.css'
import Header from './Header'

const images = {
  rocketBowl:
    'https://www.figma.com/api/mcp/asset/a9cffe2a-9305-449f-a8f3-eaa7d368f1e4'
}

export default function CartStepPage() {
  return (
    <div className="cart1-page">
      <Header />
      <main className="cart1-main">
        <div className="cart1-shell">
          <section className="cart1-card cart1-form">
            <div className="cart1-form-header">
              <h1>Step 1: Shipping Information</h1>
              <p>Please fill in your details to continue to payment.</p>
            </div>

            <label className="cart1-field">
              <span>Full name</span>
              <input type="text" placeholder="" />
            </label>
            <label className="cart1-field">
              <span>Email</span>
              <input type="email" placeholder="" />
            </label>
            <label className="cart1-field">
              <span>Phone number</span>
              <input type="tel" placeholder="" />
            </label>
            <label className="cart1-field">
              <span>Address</span>
              <input type="text" placeholder="" />
            </label>

            <button className="cart1-primary" type="button">
              Continue to payment
            </button>
          </section>

          <aside className="cart1-card cart1-summary">
            <h2>Items in your cart</h2>
            <div className="cart1-summary-item">
              <div className="cart1-item-left">
                <img src={images.rocketBowl} alt="Rocket Bowl" />
                <div>
                  <p className="cart1-item-name">ROCKET BOWL</p>
                  <p className="cart1-item-qty">Qty: 1</p>
                </div>
              </div>
              <span className="cart1-item-price">$1,450</span>
            </div>

            <div className="cart1-divider" />

            <div className="cart1-totals">
              <div>
                <span>Subtotal:</span>
                <span>$1,450</span>
              </div>
              <div>
                <span>Shipping fee:</span>
                <span>$10,000</span>
              </div>
              <div>
                <span>Tax (8%):</span>
                <span>$116</span>
              </div>
            </div>

            <div className="cart1-total">
              <span>Total:</span>
              <span>$11,566</span>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
