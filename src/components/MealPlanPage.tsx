import './MealPlanPage.css'
import Header from './Header'

const days = [
  { day: 'Mon', meal: 'Grilled Salmon' },
  { day: 'Tue', meal: 'Tacos Night' },
  { day: 'Wed', meal: 'Veggie Stir Fry' }
]

export default function MealPlanPage() {
  return (
    <div className="meal-plan-shell">
      <Header />
      <main className="meal-plan-page">
        <div className="meal-plan-card">
          <div className="meal-plan-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" role="presentation">
              <rect x="8" y="12" width="32" height="28" rx="4" />
              <rect x="8" y="10" width="32" height="8" rx="4" className="top" />
              <rect x="16" y="6" width="4" height="8" rx="2" />
              <rect x="28" y="6" width="4" height="8" rx="2" />
              <text x="24" y="33" textAnchor="middle">17</text>
            </svg>
          </div>
          <h1>Meal Plan</h1>
          <p>
            Plan your weekly meals, generate shopping lists, and stay on track with your
            nutrition goals.
          </p>
          <div className="meal-plan-row" role="list">
            {days.map((item) => (
              <div className="meal-plan-item" role="listitem" key={item.day}>
                <span>{item.day}: {item.meal}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
