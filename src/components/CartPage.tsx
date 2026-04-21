import './CartPage.css'
import Header from './Header'

const images = {
  rocketBowl:
    'https://www.figma.com/api/mcp/asset/a9cffe2a-9305-449f-a8f3-eaa7d368f1e4',
  remove: 'https://www.figma.com/api/mcp/asset/1d2eaea4-86a5-482a-be77-05a7d0f542e4',
  minus: 'https://www.figma.com/api/mcp/asset/03f5535b-e1ed-49f8-8f43-7f9cf1b0d8af',
  plus: 'https://www.figma.com/api/mcp/asset/75b29d4e-0e47-42af-8470-16b1a7ddd75d'
}

export default function CartPage() {
  return (
    <div className="cart-page">
      <Header />
      <main className="cart-main">
        <div className="cart-container">
          <p className="cart-breadcrumb">Home &gt; Shopping Cart</p>
          <h1 className="cart-title">Shopping Cart</h1>

          <div className="cart-content">
            <section className="cart-items">
              <div className="cart-items-head">
                <span>Item</span>
                <span>Price</span>
                <span>Qty</span>
                <span>Subtotal</span>
              </div>

              <article className="cart-item-row">
                <div className="cart-item-info">
                  <div className="cart-item-image">
                    <img src={images.rocketBowl} alt="Rocket Bowl" />
                  </div>
                  <div className="cart-item-meta">
                    <p className="cart-item-name">ROCKET BOWL</p>
                    <button className="cart-remove" type="button">
                      <img src={images.remove} alt="" />
                      Remove
                    </button>
                  </div>
                </div>
                <span className="cart-price">$1,450</span>
                <div className="cart-qty">
                  <button className="qty-button" type="button" aria-label="Decrease quantity">
                    <img src={images.minus} alt="" />
                  </button>
                  <span className="qty-value">1</span>
                  <button className="qty-button" type="button" aria-label="Increase quantity">
                    <img src={images.plus} alt="" />
                  </button>
                </div>
                <span className="cart-subtotal">$1,450</span>
              </article>

              <div className="cart-actions">
                <button className="cart-button" type="button">Continue Shopping</button>
                <button className="cart-button cart-button--ghost" type="button">Clear Shopping Cart</button>
              </div>
            </section>

            <aside className="cart-summary">
              <h2>Summary</h2>
              <p className="cart-summary-subtitle">Estimate Shipping and Tax</p>
              <p className="cart-summary-note">Enter your destination to get a shipping estimate.</p>

              <label className="cart-field">
                <span>Select Country</span>
                <select>
                  <option>Canada</option>
                  <option>United States</option>
                </select>
              </label>
              <label className="cart-field">
                <span>State/Province</span>
                <input type="text" placeholder="State/Province" />
              </label>
              <label className="cart-field">
                <span>Zip/Postal Code</span>
                <input type="text" placeholder="Zip/Postal Code" />
              </label>

              <p className="cart-summary-subtitle">Apply Discount Code</p>
              <div className="cart-discount">
                <input type="text" placeholder="Enter discount code" />
                <button type="button">Apply</button>
              </div>

              <div className="cart-totals">
                <div>
                  <span>Subtotal</span>
                  <span>$1,450</span>
                </div>
                <div>
                  <span>Shipping</span>
                  <span>$10,000</span>
                </div>
                <div>
                  <span>Tax</span>
                  <span>$116</span>
                </div>
              </div>

              <div className="cart-total">
                <span>Order Total</span>
                <span>$11,566</span>
              </div>

              <button className="checkout-button" type="button">Proceed to Checkout</button>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}
