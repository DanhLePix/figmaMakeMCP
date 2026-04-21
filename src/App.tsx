import './App.css'
import LoginPage from './components/LoginPage'
import SignupPage from './components/SignupPage'
import StoresPage from './components/StoresPage'
import LandingPage from './components/LandingPage'
import Footer from './components/Footer'
import CartPage from './components/CartPage'
import CartStepPage from './components/CartStepPage'
import CartStep2Page from './components/CartStep2Page'
import CartStep3Page from './components/CartStep3Page'
import DevRecipesPage from './components/DevRecipesPage'
import MealPlanPage from './components/MealPlanPage'
import BlogPage from './components/BlogPage'
import CommunityPage from './components/CommunityPage'
import DealPage from './components/DealPage'
import CategoryPage from './components/CategoryPage'
import FoodDetailPage from './components/FoodDetailPage'
import CreatePasswordPage from './components/CreatePasswordPage'

function App() {
  const isLogin = window.location.pathname === '/login'
  const isSignup = window.location.pathname === '/signup'
  const isLanding = window.location.pathname === '/landing'
  const isCart = window.location.pathname === '/cart'
  const isCart1 = window.location.pathname === '/cart1'
  const isCart2 = window.location.pathname === '/cart2'
  const isCart3 = window.location.pathname === '/cart3'
  const isDevRecipes = window.location.pathname === '/devRecipes'
  const isMealPlan = window.location.pathname === '/mealPlan'
  const isBlog = window.location.pathname === '/blog'
  const isCommunity = window.location.pathname === '/community'
  const isDeal = window.location.pathname === '/deal'
  const isCategory = window.location.pathname === '/category'
  const isFoodDetail = window.location.pathname === '/foodDetail'
  const isCreatePassword = window.location.pathname === '/createPassword'

  let page = <StoresPage />

  if (isLanding) {
    page = <LandingPage />
  } else if (isLogin) {
    page = <LoginPage />
  } else if (isSignup) {
    page = <SignupPage />
  } else if (isCart) {
    page = <CartPage />
  } else if (isCart1) {
    page = <CartStepPage />
  } else if (isCart2) {
    page = <CartStep2Page />
  } else if (isCart3) {
    page = <CartStep3Page />
  } else if (isDevRecipes) {
    page = <DevRecipesPage />
  } else if (isMealPlan) {
    page = <MealPlanPage />
  } else if (isBlog) {
    page = <BlogPage />
  } else if (isCommunity) {
    page = <CommunityPage />
  } else if (isDeal) {
    page = <DealPage />
  } else if (isCategory) {
    page = <CategoryPage />
  } else if (isFoodDetail) {
    page = <FoodDetailPage />
  } else if (isCreatePassword) {
    page = <CreatePasswordPage />
  }

  return (
    <div className="app-shell">
      <div className="app-content">{page}</div>
      {!isLanding && <Footer />}
    </div>
  )
}

export default App
