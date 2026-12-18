import { useState, type FormEvent } from 'react'
import './App.css'

const menuItems = [
  { name: 'Pizza', emoji: '🍕', image: '/images/food-pizza.jpg', alt: 'Freshly baked pizza with tomato and herbs' },
  { name: 'Burger', emoji: '🍔', image: '/images/food-burger.jpg', alt: 'Stacked cheeseburger with fresh lettuce and tomato' },
  { name: 'Fried Rice', emoji: '🍚', image: '/images/food-rice.jpg', alt: 'Fried rice with vegetables, served on a white plate' },
  { name: 'Grilled Chicken', emoji: '🍗', image: '/images/food-grilled-chicken.jpg', alt: 'Grilled chicken served with vegetables and lemon' },
  { name: 'Grilled Turkey', emoji: '🔥', image: '/images/grilled-turkey.jpeg', alt: 'Grilled turkey with charred vegetables and pickled onions' },
  { name: 'Milkshake & Parfait', emoji: '🥤', image: '/images/flyer-4.jpg', alt: 'Chocolate milkshake and fruit parfait' },
]

const menuCategories = [
  {
    title: 'Pizza, burger & more',
    emoji: '🍕',
    items: [
      { name: 'Pizza', emoji: '🍕' },
      { name: 'Burger', emoji: '🍔' },
      { name: 'Shawarma — Beef', emoji: '🌯' },
      { name: 'Shawarma — Chicken', emoji: '🌯' },
      { name: 'Shawarma — Jumbo', emoji: '🌯' },
      { name: 'Sandwich', emoji: '🥪' },
      { name: 'Loaded fries', emoji: '🧀' },
      { name: 'Fries', emoji: '🍟' },
    ],
  },
  {
    title: 'Pepper soup specials',
    emoji: '🥣',
    items: [
      { name: 'Chicken pepper soup', emoji: '🍗' },
      { name: 'Turkey pepper soup', emoji: '🍲' },
      { name: 'Assorted pepper soup', emoji: '🥣' },
    ],
  },
  {
    title: 'Traditional soup',
    emoji: '🍲',
    items: [
      { name: 'Egusi', emoji: '🍲' },
      { name: 'Okro', emoji: '🥣' },
      { name: 'Oha', emoji: '🍃' },
      { name: 'Nsala', emoji: '🥣' },
      { name: 'Other Nigerian soups', emoji: '🇳🇬' },
    ],
  },
  {
    title: 'Fresh & treats',
    emoji: '🍓',
    items: [
      { name: 'Coleslaw', emoji: '🥬' },
      { name: 'Fresh salad', emoji: '🥗' },
      { name: 'Salad — Mini', emoji: '🥗' },
      { name: 'Salad — Big', emoji: '🥗' },
      { name: 'Salad — Bowl', emoji: '🥗' },
      { name: 'Parfaits', emoji: '🍨' },
      { name: 'Milk shakes', emoji: '🥤' },
      { name: 'Milkshake & Parfait', emoji: '🍨' },
      { name: 'Yoghurt', emoji: '🥛' },
      { name: 'Other refreshing treats', emoji: '🍓' },
      { name: 'Ask us what’s fresh today', emoji: '✨' },
    ],
  },
  {
    title: 'Rice dishes',
    emoji: '🍚',
    items: [
      { name: 'Jollof rice', emoji: '🍚' },
      { name: 'Fried Rice', emoji: '🍛' },
      { name: 'Asun fried rice', emoji: '🌶️' },
      { name: 'Jambalaya rice', emoji: '🍲' },
      { name: 'White rice & turkey stew (any protein option)', emoji: '🍗' },
      { name: 'Stir-Fried Rice', emoji: '🥘' },
      { name: 'Rice & stew — chicken', emoji: '🍲' },
      { name: 'Rice & stew — turkey', emoji: '🍲' },
      { name: 'Rice & stew — beef', emoji: '🍲' },
      { name: 'Chicken wing with coleslaw', emoji: '🍗' },
      { name: 'Chicken lap with coleslaw', emoji: '🍗' },
    ],
  },
  {
    title: 'Local favourites',
    emoji: '🍳',
    items: [
      { name: 'Noodles & egg (protein of choice)', emoji: '🍜' },
      { name: 'Spaghetti', emoji: '🍝' },
      { name: 'Fried yam & egg sauce', emoji: '🍠' },
      { name: 'Plantain & egg sauce', emoji: '🍌' },
      { name: 'Boiled yam & egg sauce', emoji: '🍠' },
      { name: 'Yam & egg sauce', emoji: '🍳' },
    ],
  },
  {
    title: 'Grills & street eats',
    emoji: '🌶️',
    items: [
      { name: 'Chicken', emoji: '🍗' },
      { name: 'Turkey', emoji: '🍗' },
      { name: 'Beef snack', emoji: '🥩' },
      { name: 'Snail snack', emoji: '🐌' },
      { name: 'Suya', emoji: '🌶️' },
      { name: 'Dry meats', emoji: '🥩' },
      { name: 'Old layer full chicken', emoji: '🍗' },
      { name: 'Half chicken', emoji: '🍗' },
      { name: 'Full chicken', emoji: '🍗' },
      { name: 'Guinea fowl (add-ons)', emoji: '🦃' },
      { name: 'Grilled Chicken', emoji: '🔥' },
      { name: 'Grilled Turkey', emoji: '🔥' },
      { name: 'Kilishi', emoji: '🥩' },
      { name: 'Peppered prepared meat', emoji: '🌶️' },
      { name: 'Chicken & chips', emoji: '🍟' },
    ],
  },
]

const orderCategories = menuCategories.map((category) => ({
  title: category.title,
  items: category.items.map((item) => item.name),
}))

const orderOptions = orderCategories.flatMap((category) => category.items)

const phoneNumbers = [
  { display: '0810 176 1611', href: 'tel:08101761611' },
  { display: '0704 597 9105', href: 'tel:07045979105' },
]

const whatsappOrderNumber = '2348101761611'

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-icon--diagonal' : 'arrow-icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [orderItems, setOrderItems] = useState<Record<string, number>>({})
  const [selectedMenuItem, setSelectedMenuItem] = useState(menuItems[0].name)
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup')
  const [orderError, setOrderError] = useState('')

  function closeMenu() {
    setMenuOpen(false)
  }

  function updateOrder(itemName: string, change: number) {
    setOrderItems((current) => {
      const quantity = (current[itemName] ?? 0) + change
      const next = { ...current }

      if (quantity <= 0) {
        delete next[itemName]
      } else {
        next[itemName] = quantity
      }

      return next
    })
    setOrderError('')
  }

  function handleOrderSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('customer-name') ?? '').trim()
    const phone = String(formData.get('customer-phone') ?? '').trim()
    const address = String(formData.get('delivery-address') ?? '').trim()
    const notes = String(formData.get('order-notes') ?? '').trim()
    const selectedItems = orderOptions.filter((item) => orderItems[item] > 0)

    if (selectedItems.length === 0 && !notes) {
      setOrderError('Add a menu item or describe what you’d like to order.')
      return
    }

    const itemLines = selectedItems.map((item) => `• ${orderItems[item]} × ${item}`)
    if (notes) itemLines.push(`• Additional details: ${notes}`)

    const orderMessage = [
      'Hello Steph-Tiffany Grill and Gourmet, I’d like to place an order.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      'Order:',
      ...itemLines,
      `Order type: ${deliveryMethod === 'delivery' ? 'Home delivery' : 'Pickup'}`,
      ...(deliveryMethod === 'delivery' ? [`Delivery address: ${address}`] : []),
    ].join('\n')

    window.location.assign(
      `https://wa.me/${whatsappOrderNumber}?text=${encodeURIComponent(orderMessage)}`,
    )
  }

  return (
    <main>
      <div className="announcement">
        <span><i aria-hidden="true">✳</i> Serving happiness daily</span>
        <a href="#order">Call in your order <ArrowIcon /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Steph-Tiffany Grill and Gourmet home">
          <span className="brand-name">Steph-Tiffany</span>
          <span className="brand-subtitle">GRILL <i>and</i> GOURMET</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className={menuOpen ? 'menu-lines menu-lines--open' : 'menu-lines'} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
        <nav
          className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#menu" onClick={closeMenu}>Our menu</a>
          <a href="#about" onClick={closeMenu}>Our story</a>
          <a href="#contact" onClick={closeMenu}>Find us</a>
          <a className="nav-cta" href="#order" onClick={closeMenu}>
            Order now <ArrowIcon />
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Good food, good mood</p>
          <h1>
            Come hungry.
            <br />
            Leave <em>happy.</em>
          </h1>
          <p className="hero-description">
            From smoky grill favorites to sweet little treats, there’s always
            something good on the table.
          </p>
          <div className="hero-actions">
            <a className="button button--dark" href="#menu">
              Explore our menu <ArrowIcon />
            </a>
            <a className="hero-call" href={phoneNumbers[0].href}>Call to order</a>
          </div>
          <div className="hero-note">
            <span className="hero-note-star" aria-hidden="true">✳</span>
            <span>Fresh ingredients<br />Made with love</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <img src="/images/food-burger.jpg" alt="A stacked cheeseburger with fresh lettuce and tomato" />
          </div>
          <div className="hero-sticker">
            <span>GOOD FOOD</span>
            <strong>made with<br />love</strong>
            <span className="sticker-star" aria-hidden="true">✳</span>
          </div>
          <div className="hero-side-photo">
            <img src="/images/food-milkshake.jpg" alt="Chocolate milkshake topped with whipped cream and chocolate" />
          </div>
          <span className="image-caption">A little something for every craving.</span>
        </div>
      </section>

      <div className="values-strip" aria-label="Made with love, fresh ingredients, family atmosphere, great taste every time">
        <div><span aria-hidden="true">♡</span> Made with love</div>
        <div><span aria-hidden="true">✳</span> Fresh ingredients</div>
        <div><span aria-hidden="true">⌂</span> Family atmosphere</div>
        <div><span aria-hidden="true">★</span> Great taste, every time</div>
      </div>

      <section className="menu-section section-pad" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Good things are cooking</p>
            <h2>Find your <em>favorite.</em></h2>
          </div>
          <a className="text-link" href="#order">
            See the full menu <ArrowIcon />
          </a>
        </div>
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <article className="menu-card" key={item.name}>
              <a className="menu-photo" href="#order" aria-label={`Go to the order form for ${item.name}`}>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span className="menu-index">0{index + 1}</span>
                <span className="menu-arrow"><ArrowIcon diagonal /></span>
              </a>
              <div className="menu-card-title">
                <h3><span aria-hidden="true">{item.emoji}</span> {item.name}</h3>
                <span aria-hidden="true">✳</span>
              </div>
              <button
                className="menu-add"
                type="button"
                onClick={() => updateOrder(item.name, 1)}
              >
                {orderItems[item.name] ? `Add another · ${orderItems[item.name]} in order` : 'Add to order'}
                <span aria-hidden="true">+</span>
              </button>
            </article>
          ))}
        </div>
        <p className="menu-note">Menu photos are illustrative. Call to confirm today’s selection.</p>
      </section>

      <section className="full-menu section-pad">
        <div className="full-menu-intro">
          <p className="eyebrow">And there’s more</p>
          <h2>A little more<br />for <em>the table.</em></h2>
          <p>Bring your appetite. We’ll take care of the rest.</p>
          <a className="button button--outline" href="#order">
            Order something good <ArrowIcon />
          </a>
        </div>
        <div className="category-list">
          {menuCategories.map((category, index) => (
            <article className="category-card" key={category.title}>
              <span className="category-number">0{index + 1}</span>
              <div>
                <h3><span className="category-emoji" aria-hidden="true">{category.emoji}</span>{category.title}</h3>
                <ul>
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <span className="category-item-emoji" aria-hidden="true">{item.emoji}</span>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="category-spark" aria-hidden="true">✳</span>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-visual">
          <img
            src="/images/flyer-1.jpg"
            alt="Freshly grilled chicken, prepared with care"
            loading="lazy"
          />
          <span className="about-caption">Good food brings us together.</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">A seat at our table</p>
          <h2>Serving<br /><em>happiness</em><br />daily.</h2>
          <p>
            At Steph-Tiffany Grill and Gourmet, good food brings everyone together.
            Gather your people for grill favorites, feel-good comfort food, and
            something sweet to finish.
          </p>
          <p>
            Made with love, served with a smile, and always better together.
          </p>
          <a className="text-link" href="#menu">Come see what’s cooking <ArrowIcon /></a>
          <span className="about-doodle" aria-hidden="true">ST<span>✳</span></span>
        </div>
      </section>

      <section className="order-section section-pad" id="order">
        <div className="order-copy">
          <p className="eyebrow">Order direct, enjoy sooner</p>
          <h2>Make it a<br /><em>good food day.</em></h2>
          <p>Choose your favorites and we’ll send your order straight to WhatsApp.</p>
          <form className="order-form" onSubmit={handleOrderSubmit}>
            <fieldset className="order-items-field">
              <legend>Your order</legend>
              {Object.keys(orderItems).length > 0 ? (
                <div className="order-items">
                  {orderOptions.filter((item) => orderItems[item] > 0).map((item) => (
                    <div className="order-item" key={item}>
                      <span>{item}</span>
                      <div className="quantity-controls">
                        <button
                          type="button"
                          aria-label={`Remove one ${item}`}
                          onClick={() => updateOrder(item, -1)}
                        >
                          −
                        </button>
                        <span aria-live="polite">{orderItems[item]}</span>
                        <button
                          type="button"
                          aria-label={`Add one ${item}`}
                          onClick={() => updateOrder(item, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="order-empty">Select a dish below or add one from the menu above.</p>
              )}
            </fieldset>

            <fieldset className="order-picker-field">
              <legend>Add another menu item</legend>
              <div className="order-picker">
                <select
                  aria-label="Choose a menu item"
                  value={selectedMenuItem}
                  onChange={(event) => setSelectedMenuItem(event.target.value)}
                >
                  {orderCategories.map((category) => (
                    <optgroup label={category.title} key={category.title}>
                      {category.items.map((item) => (
                        <option value={item} key={item}>{item}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <button
                  className="order-picker-add"
                  type="button"
                  onClick={() => updateOrder(selectedMenuItem, 1)}
                >
                  Add
                </button>
              </div>
            </fieldset>

            <div className="order-form-row">
              <label className="form-field">
                <span>Your name</span>
                <input name="customer-name" autoComplete="name" required />
              </label>
              <label className="form-field">
                <span>Your phone</span>
                <input name="customer-phone" type="tel" autoComplete="tel" required />
              </label>
            </div>

            <fieldset className="delivery-field">
              <legend>How would you like your order?</legend>
              <div className="delivery-options">
                <label>
                  <input
                    type="radio"
                    name="delivery-method"
                    value="pickup"
                    checked={deliveryMethod === 'pickup'}
                    onChange={() => setDeliveryMethod('pickup')}
                  />
                  <span>Pickup</span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="delivery-method"
                    value="delivery"
                    checked={deliveryMethod === 'delivery'}
                    onChange={() => setDeliveryMethod('delivery')}
                  />
                  <span>Home delivery</span>
                </label>
              </div>
            </fieldset>

            {deliveryMethod === 'delivery' && (
              <label className="form-field">
                <span>Delivery address</span>
                <textarea name="delivery-address" autoComplete="street-address" rows={2} required />
              </label>
            )}

            <label className="form-field">
              <span>Anything else? <small>Optional</small></span>
              <textarea name="order-notes" rows={2} placeholder="Add special requests or more menu items" />
            </label>

            {orderError && <p className="order-error" role="alert">{orderError}</p>}
            <button className="button button--light order-submit" type="submit">
              Send order on WhatsApp <ArrowIcon />
            </button>
            <p className="whatsapp-note">Your order opens a WhatsApp chat with {phoneNumbers[0].display}.</p>
          </form>
        </div>
        <div className="order-photo">
          <img src="/images/food-rice.jpg" alt="A fresh plate of fried rice with vegetables" loading="lazy" />
          <span>Good Food. Good Mood.</span>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-top">
          <a className="brand brand--footer" href="#home" aria-label="Steph-Tiffany Grill and Gourmet, back to top">
            <span className="brand-name">Steph-Tiffany</span>
            <span className="brand-subtitle">GRILL <i>and</i> GOURMET</span>
          </a>
          <p>Good Food. Good Mood.<br />Great Memories!</p>
          <div className="footer-contact">
            <span>Order by phone</span>
            {phoneNumbers.map((phone) => <a href={phone.href} key={phone.href}>{phone.display}</a>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Steph-Tiffany Grill and Gourmet</span>
          <span>Serving happiness daily.</span>
          <a href="https://stephtiffanygrill.com" target="_blank" rel="noreferrer">stephtiffanygrill.com <ArrowIcon diagonal /></a>
        </div>
      </footer>
    </main>
  )
}

export default App
