import './StoresPage.css'
import Header from './Header'

const images = {
  storeLogo:
    'https://www.figma.com/api/mcp/asset/2183b81d-582f-495a-b55d-70d8dd15e423',
  storeImage:
    'https://www.figma.com/api/mcp/asset/f4940931-4e58-4ca8-9bb9-6ad27409258a',
  search: 'https://www.figma.com/api/mcp/asset/bed15cfa-8c84-4e95-831c-d126f70b454d',
  location: 'https://www.figma.com/api/mcp/asset/4dfb5a87-ea01-43de-bbf1-ebd3828d16e2',
  time: 'https://www.figma.com/api/mcp/asset/02970e19-553b-448f-97be-57de4a0f8a6a',
  price: 'https://www.figma.com/api/mcp/asset/b476f272-c513-45c8-bb85-634687802143',
  heart: 'https://www.figma.com/api/mcp/asset/e0b72f32-efd5-4acd-8942-1f2c8b391604'
}

const cards = Array.from({ length: 9 }, () => ({
  title: 'AAamazing Salad',
  location: 'Old Toronto',
  time: 'Min. 60 - 90 min',
  price: 'From $5.95',
  tagPrimary: 'Salads',
  tagSecondary: 'Healthy Options'
}))

function StoreCard() {
  return (
    <article className="store-card">
      <div className="store-media">
        <img className="store-image" src={images.storeImage} alt="AAamazing Salad" />
        <span className="store-badge">HD</span>
        <button className="store-favorite" aria-label="Save store">
          <img src={images.heart} alt="" />
        </button>
      </div>
      <div className="store-logo">
        <img src={images.storeLogo} alt="AAamazing Salad logo" />
      </div>
      <div className="store-body">
        <h3 className="store-title">AAamazing Salad</h3>
        <div className="store-location">
          <img src={images.location} alt="" />
          <span>Old Toronto</span>
        </div>
        <div className="store-meta">
          <div className="store-meta-item">
            <img src={images.time} alt="" />
            <span>Min. 60 - 90 min</span>
          </div>
          <div className="store-meta-item">
            <img src={images.price} alt="" />
            <span>From $5.95</span>
          </div>
        </div>
        <div className="store-tags">
          <span className="store-tag">🥗 Salads</span>
          <span className="store-tag">Healthy Options</span>
        </div>
      </div>
    </article>
  )
}

export default function StoresPage() {
  return (
    <div className="stores-page">
      <Header />

      <main className="page-container content">
        <div className="content-header">
          <h1>Stores by Cookin</h1>
          <label className="search-box search-box--wide" aria-label="Search stores">
            <img src={images.search} alt="" className="search-icon" />
            <input
              className="search-input"
              type="search"
              placeholder="Search stores"
            />
          </label>
        </div>

        <section className="store-grid">
          {cards.map((card, index) => (
            <StoreCard key={`${card.title}-${index}`} />
          ))}
        </section>
      </main>

    </div>
  )
}
