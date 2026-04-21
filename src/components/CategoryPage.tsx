import './CategoryPage.css'
import Header from './Header'

const images = {
  storeHero:
    'https://images.unsplash.com/photo-1546069901-eacef0df6022?auto=format&fit=crop&w=1200&q=80',
  storeAvatar:
    'https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=200&q=80',
  menuItem:
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  location:
    'https://www.figma.com/api/mcp/asset/4dfb5a87-ea01-43de-bbf1-ebd3828d16e2'
}

const tabs = ['Bowls', 'Salads', 'Soups', 'Keto Bowls', 'Other']

const menuItems = Array.from({ length: 3 }, (_, index) => ({
  id: index,
  title: 'Rocket Bowl',
  note: 'V, NF, contains egg, gluten',
  price: '$14.50',
  description:
    'Quinoa, hard-boiled egg, avocado, chickpea, black beans, shredded carrots, tomatoes.',
  availability: ['Fri, Feb 13', 'Sat, Feb 14', '+18']
}))

function MenuCard() {
  return (
    <article className="menu-card">
      <img className="menu-card-image" src={images.menuItem} alt="Rocket Bowl" />
      <div className="menu-card-body">
        <h3>Rocket Bowl</h3>
        <p className="menu-note">V, NF, contains egg, gluten</p>
        <p className="menu-price">$14.50</p>
        <p className="menu-desc">
          Quinoa, hard-boiled egg, avocado, chickpea, black beans, shredded carrots,
          tomatoes.
        </p>
        <p className="menu-availability-label">Availability</p>
        <div className="menu-availability">
          <span>Fri, Feb 13</span>
          <span>Sat, Feb 14</span>
          <span>+18</span>
        </div>
        <button className="menu-add" type="button">Add to cart</button>
      </div>
    </article>
  )
}

export default function CategoryPage() {
  return (
    <div className="category-page">
      <Header />

      <main className="category-main">
        <div className="category-container">
          <a className="category-back" href="/">
            Back to stores
          </a>

          <div className="category-panel">
            <aside className="category-profile">
              <div className="profile-card">
                <div className="profile-banner">
                  <img src={images.storeHero} alt="AAamazing Salad" />
                  <div className="profile-avatar">
                    <img src={images.storeAvatar} alt="Store owner" />
                  </div>
                </div>
                <div className="profile-body">
                  <h2>AAamazing Salad</h2>
                  <p className="profile-rating">4.9 (91 reviews)</p>
                  <p className="profile-description">
                    Eva, a designer and her husband, the culinary lead, established
                    AAamazing Salad in 2014 in North York and then Kensington.
                  </p>
                  <a className="profile-link" href="#">
                    See more
                  </a>

                  <div className="profile-location">
                    <img src={images.location} alt="" />
                    <span>Old Toronto</span>
                  </div>

                  <div className="profile-delivery">
                    <div>
                      <p className="profile-delivery-title">Delivery</p>
                      <p>1.5 hr - 2 hr</p>
                    </div>
                    <div>
                      <p className="profile-delivery-title">Pickup</p>
                      <p>60 - 90 min</p>
                    </div>
                  </div>

                  <button className="profile-schedule" type="button">
                    View schedule
                  </button>

                  <div className="profile-mini-card">
                    <p className="profile-mini-title">
                      Pre-order for Wed, February 11 at 11:30 PM
                    </p>
                    <p className="profile-mini-sub">Schedule ahead</p>
                  </div>

                  <div className="profile-mini-card profile-mini-card--outline">
                    <p className="profile-mini-title">How to order</p>
                    <p className="profile-mini-sub">All you need to know</p>
                    <button className="profile-mini-action" type="button">
                      Go
                    </button>
                  </div>

                  <div className="profile-mini-card profile-mini-card--outline">
                    <p className="profile-mini-title">Stay hungry, stay updated</p>
                    <p className="profile-mini-sub">Subscribe to updates</p>
                    <button className="profile-mini-action" type="button">
                      Go
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            <section className="category-menu">
              <div className="menu-tabs">
                {tabs.map((tab, index) => (
                  <button
                    key={tab}
                    className={`menu-tab${index === 0 ? ' is-active' : ''}`}
                    type="button"
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="menu-grid">
                {menuItems.map((item) => (
                  <MenuCard key={item.id} />
                ))}
              </div>
            </section>
          </div>

          <section className="category-subscribe">
            <div>
              <h3>Get weekly menu drops from AAamazing Salad</h3>
              <p>
                Be first to see new dishes, pre-order windows, and member-only
                specials.
              </p>
              <span className="category-subnote">
                Opt in for SMS alerts from Cooco. Message rates may apply.
              </span>
            </div>
            <form className="category-form">
              <input type="tel" placeholder="Enter your phone" />
              <button type="submit">Submit</button>
            </form>
          </section>
        </div>
      </main>
    </div>
  )
}
