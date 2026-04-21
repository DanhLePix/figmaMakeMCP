import './CommunityPage.css'
import Header from './Header'

const highlights = [
  {
    title: 'Weekly Challenge',
    description: 'Cook, post, and win new rewards every week.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 4h10v3c0 2.76-2.24 5-5 5s-5-2.24-5-5V4z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M5 6H4c0 2.76 1.79 5 4 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M19 6h1c0 2.76-1.79 5-4 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M9 17h6M10 20h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    title: 'Discussion Forum',
    description: 'Swap tips, ask questions, and meet fellow cooks.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5 6h10a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4H9l-4 3v-3H5a4 4 0 0 1-4-4v-1a4 4 0 0 1 4-4z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    )
  },
  {
    title: 'Photo Gallery',
    description: 'Show off your dishes with the community spotlight.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect
          x="4"
          y="6"
          width="16"
          height="12"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="9" cy="11" r="1.4" fill="currentColor" />
        <path
          d="M6 16l4-4 3 3 2-2 3 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
]

export default function CommunityPage() {
  return (
    <div className="community-page">
      <Header />

      <main className="community-main">
        <div className="community-hero">
          <span className="community-meta">/community — CommunityPage.tsx</span>
          <div className="community-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <path
                d="M15 19a7 7 0 1 1 14 0 7 7 0 0 1-14 0z"
                fill="currentColor"
              />
              <path
                d="M6 40c1.5-7 7.5-11 14-11s12.5 4 14 11"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1>Community</h1>
          <p>
            Connect with fellow food lovers, share your creations, join cooking
            challenges, and learn from each other.
          </p>
        </div>

        <section className="community-actions" aria-label="Community highlights">
          {highlights.map((item) => (
            <article className="community-card" key={item.title}>
              <div className="community-card-icon">{item.icon}</div>
              <div>
                <h2>{item.title}</h2>
                <span>{item.description}</span>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}
