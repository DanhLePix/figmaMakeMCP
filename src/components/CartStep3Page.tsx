import './CartStep3Page.css'
import Header from './Header'

const images = {
  rocketBowl:
    'https://www.figma.com/api/mcp/asset/a9cffe2a-9305-449f-a8f3-eaa7d368f1e4'
}

export default function CartStep3Page() {
  return (
    <div className="cart3-page">
      <Header />
      <main className="cart3-main">
        <div className="cart3-shell">
          <section className="cart3-card cart3-confirm">
            <div className="cart3-header">
              <h1>Step 3: Confirm Your Order</h1>
            </div>

            <div className="cart3-section">
              <h2>Shipping Information</h2>
              <p>Dang Nguyen Nguyen</p>
              <p>nguyennguyen.pix@gmail.com</p>
              <p>0987556203</p>
              <p>HCM</p>
            </div>

            <div className="cart3-section">
              <h2>Payment Method</h2>
              <p>Cash on Delivery (COD)</p>
            </div>

            <div className="cart3-section">
              <h2>Order Summary</h2>
              <div className="cart3-summary-row">
                <span>Subtotal:</span>
                <span>$1,450</span>
              </div>
              <div className="cart3-summary-row">
                <span>Shipping fee:</span>
                <span>$10,000</span>
              </div>
              <div className="cart3-summary-row">
                <span>Tax (8%):</span>
                <span>$116</span>
              </div>
            </div>

            <div className="cart3-total">
              <span>Total:</span>
              <span>$11,566</span>
            </div>

            <div className="cart3-actions">
              <button className="cart3-back" type="button">
                Back
              </button>
              <button className="cart3-primary" type="button">
                Place order
              </button>
            </div>
          </section>

          <aside className="cart3-card cart3-summary">
            <h2>Items in your cart</h2>
            <div className="cart3-summary-item">
              <div className="cart3-item-left">
                <img src={images.rocketBowl} alt="Rocket Bowl" />
                <div>
                  <p className="cart3-item-name">ROCKET BOWL</p>
                  <p className="cart3-item-qty">Qty: 1</p>
                </div>
              </div>
              <span className="cart3-item-price">$1,450</span>
            </div>

            <div className="cart3-divider" />

            <div className="cart3-totals">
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

            <div className="cart3-total cart3-total--summary">
              <span>Total:</span>
              <span>$11,566</span>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
