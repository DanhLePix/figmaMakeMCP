import './DevRecipesPage.css'
import Header from './Header'

const recipes = ['Pasta Carbonara', 'Butter Chicken', 'Caesar Salad']

export default function DevRecipesPage() {
  return (
    <div className="dev-recipes-page">
      <Header />
      <main className="dev-recipes-main">
        <div className="dev-recipes-shell">
          <p className="dev-recipes-breadcrumb">/devRecipes — DevRecipesPage.tsx</p>
          <div className="dev-recipes-icon" aria-hidden="true" />
          <h1>Recipes</h1>
          <p className="dev-recipes-subtitle">
            Discover thousands of recipes from home cooks around the world. Filter
            by cuisine, dietary needs, and cooking time.
          </p>
          <div className="dev-recipes-tags" aria-label="Top recipes">
            {recipes.map((recipe) => (
              <span key={recipe} className="dev-recipes-tag">
                {recipe}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
