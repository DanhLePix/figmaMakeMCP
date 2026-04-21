import './FoodDetailPage.css'
import Header from './Header'

const images = {
  rocketBowl:
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop'
}

export default function FoodDetailPage() {
  return (
    <div className="food-detail-page">
      <Header />
      <main className="food-detail-main">
        <div className="food-detail-shell">
          <button className="food-detail-back" type="button">
            &larr; Back to menu
          </button>

          <div className="food-detail-grid">
            <section className="food-detail-left">
              <div className="food-detail-photo">
                <img src={images.rocketBowl} alt="Rocket Bowl" />
              </div>

              <div className="food-detail-title-row">
                <div>
                  <h1>ROCKET BOWL</h1>
                  <p className="food-detail-tags">(V, NF)</p>
                </div>
                <span className="food-detail-price">$14.50</span>
              </div>

              <p className="food-detail-description">
                Quinoa, hard-boiled egg, avocado, chickpea, black beans, shredded
                carrots, tomatoes, broccoli, roasted red peppers, pita chips.
                Sauce: Chickpea (VG, DF, GF, NF)
              </p>
            </section>

            <section className="food-detail-options">
              <div className="food-detail-card">
                <h2>Allergens</h2>
                <p className="food-detail-muted">Egg, Gluten</p>
              </div>

              <div className="food-detail-card">
                <div className="food-detail-card-header">
                  <h2>Choose your protein</h2>
                  <span className="food-detail-pill">Required</span>
                </div>
                <p className="food-detail-muted">Select one</p>
                <div className="food-detail-choice selected">
                  <span>Chicken</span>
                  <span className="food-detail-choice-meta">Included</span>
                </div>
                <div className="food-detail-choice">
                  <span>Beef</span>
                  <span className="food-detail-choice-meta">+$2.00</span>
                </div>
                <div className="food-detail-choice">
                  <span>Tofu</span>
                  <span className="food-detail-choice-meta">Included</span>
                </div>
              </div>

              <div className="food-detail-card">
                <div className="food-detail-card-header">
                  <h2>Select your size</h2>
                </div>
                <p className="food-detail-muted">Pick one size</p>
                <div className="food-detail-size-row">
                  <button className="food-detail-size selected" type="button">
                    <span>Regular</span>
                    <span className="food-detail-muted">Base price</span>
                  </button>
                  <button className="food-detail-size" type="button">
                    <span>Large</span>
                    <span className="food-detail-muted">+$2.50</span>
                  </button>
                </div>
              </div>
            </section>

            <section className="food-detail-side">
              <div className="food-detail-card">
                <div className="food-detail-card-header">
                  <h2>Add extras</h2>
                  <span className="food-detail-pill">Optional</span>
                </div>
                <p className="food-detail-muted">Choose up to 3</p>
                <label className="food-detail-check">
                  <input type="checkbox" />
                  <span>Extra avocado</span>
                  <span className="food-detail-check-price">+$1.50</span>
                </label>
                <label className="food-detail-check">
                  <input type="checkbox" />
                  <span>Extra sauce</span>
                  <span className="food-detail-check-price">+$1.00</span>
                </label>
                <label className="food-detail-check">
                  <input type="checkbox" />
                  <span>Sparkling water</span>
                  <span className="food-detail-check-price">+$2.50</span>
                </label>
              </div>

              <div className="food-detail-card">
                <h2>Availability</h2>
                <div className="food-detail-availability">
                  <button type="button">Fri, Feb 13</button>
                  <button type="button">Sat, Feb 14</button>
                  <button className="active" type="button">
                    Mon, Feb 16
                  </button>
                  <button className="small" type="button">
                    +17
                  </button>
                </div>
              </div>

              <div className="food-detail-card">
                <div className="food-detail-card-header">
                  <h2>Add special instructions</h2>
                  <span className="food-detail-pill">Optional</span>
                </div>
                <textarea
                  placeholder="Add any special instructions (e.g. allergies, spice level)"
                />
              </div>
            </section>
          </div>

          <div className="food-detail-cta">
            <div className="food-detail-qty">
              <button type="button">-</button>
              <span>1</span>
              <button type="button">+</button>
            </div>
            <button className="food-detail-add" type="button">
              Add to Cart
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
