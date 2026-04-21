import './BlogPage.css'
import Header from './Header'

const filters = [
  { label: 'All Posts', count: 48, active: true },
  { label: 'Recipes', count: 16 },
  { label: 'Success Stories', count: 12 },
  { label: 'Business Tips', count: 10 },
  { label: 'Cook Guides', count: 8 }
]

const featuredPost = {
  badge: 'Success Story',
  title: 'How Chef Maria Grew Her Italian Kitchen to $10K Monthly Revenue',
  excerpt:
    'From launching her family meatball recipes to 200+ customers a week, discover how Maria built her thriving home food business in under 6 months.',
  meta: { author: 'Amelia Lee', date: 'Apr 12, 2026', readTime: '7 min read' },
  image:
    'https://images.unsplash.com/photo-1528712306091-ed0763094c98?q=80&w=1200&auto=format&fit=crop'
}

const posts = [
  {
    category: 'Recipes',
    title: '10 Easy Meal Prep Ideas for Busy Home Cooks',
    excerpt:
      'Save time and money with grab-and-go staples that customers love all week long.',
    meta: { author: 'Sarah Chen', date: 'Apr 12', readTime: '6 min' },
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=900&auto=format&fit=crop'
  },
  {
    category: 'Business Tips',
    title: 'Pricing Your Homemade Food: A Complete Guide',
    excerpt:
      'Learn how to calculate costs, set margins, and stay competitive.',
    meta: { author: 'David Park', date: 'Apr 10', readTime: '8 min' },
    image:
      'https://images.unsplash.com/photo-1458253329476-1ebb8593a652?q=80&w=900&auto=format&fit=crop'
  },
  {
    category: 'Cook Guides',
    title: 'Food Safety 101: Essential Tips for Home Sellers',
    excerpt:
      'Keep your customers safe and your reviews glowing with these practices.',
    meta: { author: 'Lisa Wong', date: 'Apr 8', readTime: '5 min' },
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=900&auto=format&fit=crop'
  },
  {
    category: 'Success Story',
    title: 'From Side Hustle to Full-Time: James BBQ Journey',
    excerpt:
      'How one backyard pitmaster turned his passion into a sustainable brand.',
    meta: { author: 'James Miller', date: 'Apr 6', readTime: '7 min' },
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop'
  },
  {
    category: 'Recipes',
    title: 'Trending: What Customers Are Ordering This Spring',
    excerpt:
      'Bright, fresh, and highly shareable dishes driving repeat orders.',
    meta: { author: 'Emily Tran', date: 'Apr 5', readTime: '4 min' },
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=900&auto=format&fit=crop'
  },
  {
    category: 'Business Tips',
    title: 'Building Your Brand: Photography Tips for Food Sellers',
    excerpt:
      'Make your dishes irresistible with simple lighting and styling hacks.',
    meta: { author: 'Alex Kim', date: 'Apr 3', readTime: '6 min' },
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=900&auto=format&fit=crop'
  },
  {
    category: 'Cook Guides',
    title: 'Seasonal Ingredients: Spring Menu Planning Guide',
    excerpt:
      'Plan a fresh lineup using produce your customers are searching for.',
    meta: { author: 'Nina Patel', date: 'Mar 30', readTime: '5 min' },
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=900&auto=format&fit=crop'
  },
  {
    category: 'Success Story',
    title: 'Vegan Victory: How Green Bowl Co. Built Loyal Fans',
    excerpt:
      'From pop-up to daily orders, the playbook behind plant-based success.',
    meta: { author: 'Marcus Green', date: 'Mar 28', readTime: '7 min' },
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=900&auto=format&fit=crop'
  },
  {
    category: 'Recipes',
    title: 'Comfort Food Classics That Always Sell',
    excerpt:
      'Beloved dishes that keep customers coming back week after week.',
    meta: { author: 'Rachel Adams', date: 'Mar 22', readTime: '5 min' },
    image:
      'https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=900&auto=format&fit=crop'
  }
]

export default function BlogPage() {
  return (
    <div className="blog-page">
      <Header />

      <section className="blog-hero" aria-labelledby="blog-hero-title">
        <span className="blog-pill">COOCO BLOG</span>
        <h1 id="blog-hero-title">
          Recipes, Tips & Stories from the <span>COOCO Community</span>
        </h1>
        <p>
          Discover cooking inspiration, home chef success stories, and expert advice
          to grow your food business.
        </p>
        <label className="blog-search" aria-label="Search blog">
          <span className="blog-search-icon" aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search articles, recipes, tips..." />
        </label>
      </section>

      <div className="blog-filters" role="list">
        {filters.map((filter) => (
          <button
            key={filter.label}
            className={`blog-filter ${filter.active ? 'is-active' : ''}`}
            type="button"
            role="listitem"
          >
            {filter.label} <span>({filter.count})</span>
          </button>
        ))}
      </div>

      <section className="blog-featured" aria-label="Featured story">
        <div className="blog-featured-media">
          <span className="blog-featured-tag">Featured</span>
          <img src={featuredPost.image} alt="Featured story" loading="lazy" />
        </div>
        <div className="blog-featured-content">
          <span className="blog-category">{featuredPost.badge}</span>
          <h2>{featuredPost.title}</h2>
          <p>{featuredPost.excerpt}</p>
          <div className="blog-meta">
            <span>{featuredPost.meta.author}</span>
            <span>{featuredPost.meta.date}</span>
            <span>{featuredPost.meta.readTime}</span>
          </div>
          <button className="blog-cta" type="button">
            Read Full Story →
          </button>
        </div>
      </section>

      <section className="blog-grid" aria-label="Latest posts">
        {posts.map((post) => (
          <article className="blog-card" key={post.title}>
            <div className="blog-card-image">
              <img src={post.image} alt={post.title} loading="lazy" />
            </div>
            <div className="blog-card-body">
              <span className="blog-category">{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="blog-meta">
                <span>{post.meta.author}</span>
                <span>{post.meta.date}</span>
                <span>{post.meta.readTime}</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="blog-load-more">
        <button type="button" className="blog-load-button">
          Load More Articles
        </button>
      </div>

      <section className="blog-newsletter" aria-label="Weekly updates">
        <div className="blog-newsletter-inner">
          <h2>Get Weekly Cooking Tips & Stories</h2>
          <p>
            Join 10,000+ home cooks receiving exclusive recipes, business advice, and
            success stories straight to their inbox.
          </p>
          <form className="blog-newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button type="submit">Subscribe Free</button>
          </form>
          <span className="blog-newsletter-note">No spam. Unsubscribe anytime.</span>
        </div>
      </section>
    </div>
  )
}
