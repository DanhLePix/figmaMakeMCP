import './DealPage.css'
import Header from './Header'

const deals = [
  {
    title: "20% off at Bevvy's Shop",
    ends: 'Ends Feb 14'
  },
  {
    title: 'Buy 2 Get 1 Free — Lounah Bakes',
    ends: 'Ends Feb 20'
  }
]

export default function DealPage() {
  return (
    <div className="deal-page">
      <Header />

      <main className="deal-main">
        <div className="deal-hero">
          <div className="deal-icon" aria-hidden="true">
            <span className="deal-icon-hole" />
          </div>
          <h1 className="deal-title">Deals</h1>
          <p className="deal-subtitle">
            Exclusive deals and discounts from your favorite home cooks and local
            stores. Don't miss out!
          </p>
        </div>

        <section className="deal-grid" aria-label="Deal offers">
          {deals.map((deal) => (
            <article key={deal.title} className="deal-card">
              <h2>{deal.title}</h2>
              <p>{deal.ends}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}
