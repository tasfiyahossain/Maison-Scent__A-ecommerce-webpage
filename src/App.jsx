
import React, { useEffect, useMemo, useState } from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  User,
  X,
  Plus,
  Minus,
  Trash2,
  LogOut
} from 'lucide-react';

const seed = [
  {
    _id: '1',
    name: 'Amber No. 01',
    category: 'Unisex',
    notes: 'Warm amber · vanilla · sandalwood',
    price: 2850,
    featured: true
  },
  {
    _id: '2',
    name: 'Velvet Rose',
    category: 'For Her',
    notes: 'Rose petals · musk · soft woods',
    price: 3200,
    featured: true
  },
  {
    _id: '3',
    name: 'Santal Woods',
    category: 'For Him',
    notes: 'Sandalwood · cedar · spice',
    price: 3500
  },
  {
    _id: '4',
    name: 'Sunday Neroli',
    category: 'Unisex',
    notes: 'Neroli · bergamot · white musk',
    price: 2650
  },
  {
    _id: '5',
    name: 'Midnight Oud',
    category: 'For Him',
    notes: 'Oud · leather · smoky amber',
    price: 3900,
    featured: true
  },
  {
    _id: '6',
    name: 'Petal Haze',
    category: 'For Her',
    notes: 'Peony · pear · cashmere musk',
    price: 2950
  },
  {
    _id: '7',
    name: 'Citrus Theory',
    category: 'Unisex',
    notes: 'Mandarin · green tea · vetiver',
    price: 2450
  },
  {
    _id: '8',
    name: 'Leather & Smoke',
    category: 'For Him',
    notes: 'Suede · black pepper · tonka',
    price: 3650
  },
  {
  _id: '9',
  name: 'Royal Oud',
  category: 'For Him',
  notes: 'Oud · saffron · sandalwood',
  price: 4200
},
{
  _id: '10',
  name: 'Dark Knight',
  category: 'For Him',
  notes: 'Black pepper · leather · amber',
  price: 3850
},
{
  _id: '11',
  name: 'Blue Intense',
  category: 'For Him',
  notes: 'Bergamot · aquatic notes · musk',
  price: 3500
},
{
  _id: '12',
  name: 'Cedar Wood',
  category: 'For Him',
  notes: 'Cedarwood · vetiver · patchouli',
  price: 3700
},
{
  _id: '13',
  name: 'Spice Bomb',
  category: 'For Him',
  notes: 'Cardamom · cinnamon · tobacco',
  price: 3950
},
{
  _id: '14',
  name: 'Ocean Breeze',
  category: 'For Him',
  notes: 'Sea salt · lemon · white musk',
  price: 3200
},
{
  _id: '15',
  name: 'Blush Vanilla',
  category: 'For Her',
  notes: 'Vanilla · rose · soft musk',
  price: 3650
},
{
  _id: '16',
  name: 'Cherry Blossom',
  category: 'For Her',
  notes: 'Cherry blossom · pear · jasmine',
  price: 3400
},
{
  _id: '17',
  name: 'Golden Petal',
  category: 'For Her',
  notes: 'Orange blossom · honey · amber',
  price: 3900
},
{
  _id: '18',
  name: 'Pink Velvet',
  category: 'For Her',
  notes: 'Peony · pink pepper · vanilla',
  price: 3750
},
{
  _id: '19',
  name: 'Floral Dream',
  category: 'For Her',
  notes: 'Jasmine · lily · white rose',
  price: 3300
},
{
  _id: '20',
  name: 'Sweet Amber',
  category: 'For Her',
  notes: 'Amber · caramel · vanilla',
  price: 4100
},
{
  _id: '21',
  name: 'White Jasmine',
  category: 'For Her',
  notes: 'Jasmine · tuberose · sandalwood',
  price: 3550
},
{
  _id: '22',
  name: 'Mystic Musk',
  category: 'Unisex',
  notes: 'White musk · iris · amber',
  price: 4000
},
{
  _id: '23',
  name: 'Oud Saffron',
  category: 'Unisex',
  notes: 'Oud · saffron · rose',
  price: 4500
},
{
  _id: '24',
  name: 'Silver Rain',
  category: 'Unisex',
  notes: 'Fresh citrus · lavender · musk',
  price: 3450
},
{
  _id: '25',
  name: 'Earth and Sky',
  category: 'Unisex',
  notes: 'Vetiver · green tea · cedarwood',
  price: 3800
},
{
  _id: '26',
  name: 'Amber Cloud',
  category: 'Unisex',
  notes: 'Amber · vanilla · cashmere wood',
  price: 3950
}
];
// Product images
const productImages = {
  '1': '/products/amber.jpg',
  '2': '/products/velvet-rose.jpg',
  '3': '/products/santal-woods.jpg',
  '4': '/products/sunday-neroli.jpg',
  '5': '/products/midnight-oud.jpg',
  '6': '/products/petal-haze.jpg',
  '7': '/products/citrus-theory.jpg',
  '8': '/products/leather-smoke.jpg',

  '9': '/products/royal-oud.jpg',
  '10': '/products/dark-knight.jpg',
  '11': '/products/blue-intense.jpg',
  '12': '/products/cedar-wood.jpg',
  '13': '/products/spice-bomb.jpg',
  '14': '/products/ocean-breeze.jpg',

  '15': '/products/blush-vanilla.jpg',
  '16': '/products/cherry-blossom.jpg',
  '17': '/products/golden-petal.jpg',
  '18': '/products/pink-velvet.jpg',
  '19': '/products/floral-dream.jpg',
  '20': '/products/sweet-amber.jpg',
  '21': '/products/white-jasmine.jpg',

  '22': '/products/mystic-musk.jpg',
  '23': '/products/oud-saffron.jpg',
  '24': '/products/silver-rain.jpg',
  '25': '/products/earth-and-sky.jpg',
  '26': '/products/amber-cloud.jpg'
};

// Homepage images
const heroImage = '/image/hero-perfume.jpg';
const philosophyImage = '/image/philosophy.jpg';

const read = (key, defaultValue) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
  } catch {
    return defaultValue;
  }
};

const save = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const money = n => '৳' + Number(n).toLocaleString('en-BD');

function App() {
  const [products, setProducts] = useState(() =>
    read('ms_products', seed)
  );

  const [cart, setCart] = useState(() =>
    read('ms_cart', [])
  );

  const [user, setUser] = useState(() =>
    read('ms_user', null)
  );

  const [orders, setOrders] = useState(() =>
    read('ms_orders', [])
  );

  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [drawer, setDrawer] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [notice, setNotice] = useState('');

  const nav = useNavigate();

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const shipping = subtotal >= 3000 || !subtotal ? 0 : 100;

  useEffect(() => save('ms_cart', cart), [cart]);
  useEffect(() => save('ms_products', products), [products]);
  useEffect(() => save('ms_orders', orders), [orders]);

  const filtered = useMemo(() => {
    return products.filter(
      p =>
        (cat === 'All' || p.category === cat) &&
        p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, cat, search]);

  function add(product) {
    setCart(old =>
      old.some(item => item._id === product._id)
        ? old.map(item =>
            item._id === product._id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        : [...old, { ...product, qty: 1 }]
    );

    setDrawer(true);
  }

  function qty(id, amount) {
    setCart(old =>
      old
        .map(item =>
          item._id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter(item => item.qty > 0)
    );
  }

  function login(e, mode) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const email = form.get('email');
    const password = form.get('password');

    let account;

    if (mode === 'register') {
      account = {
        id: String(Date.now()),
        name: form.get('name'),
        email,
        role: 'customer',
        password
      };

      save('ms_users', [...read('ms_users', []), account]);
    } else {
      account = read('ms_users', []).find(
        item =>
          item.email === email &&
          item.password === password
      );

      if (
        !account &&
        email === 'admin@maisonscent.local' &&
        password === 'ChangeMe123!'
      ) {
        account = {
          id: 'admin',
          name: 'Maison Scent Admin',
          email,
          role: 'admin'
        };
      }

      if (!account) {
        setNotice('Invalid email or password');
        return;
      }
    }

    const safeUser = {
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role
    };

    setUser(safeUser);
    save('ms_user', safeUser);
    nav('/');
  }

  function placeOrder(e) {
    e.preventDefault();

    if (!user) {
      setNotice('Please sign in before checkout.');
      setCheckout(false);
      nav('/account');
      return;
    }

    const form = new FormData(e.currentTarget);

    const order = {
      id: 'MS' + Date.now().toString().slice(-7),
      userId: user.id,
      items: cart,
      customer: form.get('name'),
      phone: form.get('phone'),
      address: form.get('address'),
      payment: form.get('payment'),
      total: subtotal + shipping,
      status: 'Placed',
      date: new Date().toLocaleDateString()
    };

    setOrders([order, ...orders]);
    setCart([]);
    setCheckout(false);
    setDrawer(false);
    setNotice('Demo order placed successfully.');
    nav('/orders');
  }

  function signout() {
    setUser(null);
    localStorage.removeItem('ms_user');
    setNotice('Signed out');
  }

  return (
    <div className="app">

      <div className="announcement">
        COMPLIMENTARY DELIVERY ON ORDERS OVER ৳3,000 · DHAKA, BANGLADESH
      </div>

      <header>
        <Link to="/" className="brand">
          MAISON SCENT
          <span>THE ART OF FRAGRANCE</span>
        </Link>

        <nav>
          <a href="/#home">Home</a>
          <a href="/#shop">Shop</a>
          <a href="/#story">Our Story</a>
        </nav>

        <div className="head-actions">
          <Link to="/account">
            <User size={19} />
          </Link>

          <button onClick={() => setDrawer(true)}>
            <ShoppingBag size={20} />
            <b>{count}</b>
          </button>
        </div>
      </header>

      {notice && (
        <div className="notice">
          {notice}
          <button onClick={() => setNotice('')}>
            <X size={15} />
          </button>
        </div>
      )}

      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <section className="hero" id="home">
                <div className="hero-copy">
                  <span className="eyebrow">
                    A SCENT THAT STAYS WITH YOU
                  </span>

                  <h1>
                    Find your
                    <br />
                    signature scent.
                  </h1>

                  <p>
                    Thoughtfully selected fragrances for every mood,
                    every moment, and every version of you.
                    Discover the beauty of a scent that feels like yours.
                  </p>

                  <a className="dark-btn" href="#shop">
                    EXPLORE THE COLLECTION
                  </a>
                </div>

                {/* HERO IMAGE */}
                <div className="hero-art">
                  <img
                    src={heroImage}
                    alt="Maison Scent signature perfume"
                    className="hero-photo"
                    onError={e => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </section>

              {/* PRODUCT COLLECTION */}
              <section className="shop" id="shop">
                <div className="section-head">
                  <span className="eyebrow">THE COLLECTION</span>
                  <h2>Fragrance wardrobe</h2>
                  <p>
                    Discover a new favourite, or return to the one you love.
                  </p>
                </div>

                <div className="tools">
                  <div className="filters">
                    {['All', 'For Him', 'For Her', 'Unisex'].map(category => (
                      <button
                        className={cat === category ? 'active' : ''}
                        onClick={() => setCat(category)}
                        key={category}
                      >
                        {category}
                      </button>
                    ))}
                  </div>

                  <div className="search">
                    <Search size={16} />

                    <input
                      placeholder="Find a fragrance"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid">
                  {filtered.map(product => (
                    <article className="product" key={product._id}>

                      <div className="product-art">
                        <span className="tag">
                          {product.featured
                            ? 'SIGNATURE'
                            : 'EAU DE PARFUM'}
                        </span>

                        <img
                          src={
                            product.image ||
                            productImages[product._id]
                          }
                          alt={product.name}
                          className="product-image"
                          onError={e => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>

                      <h3>{product.name}</h3>

                      <p>{product.notes}</p>

                      <div className="buy">
                        <b>{money(product.price)}</b>

                        <button onClick={() => add(product)}>
                          ADD +
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {!filtered.length && (
                  <p className="empty">No fragrances found.</p>
                )}
              </section>

              {/* OUR STORY / PHILOSOPHY */}
              <section className="story" id="story">

                <div className="story-art">
                  <img
                    src={philosophyImage}
                    alt="Maison Scent fragrance philosophy"
                    className="story-photo"
                    onError={e => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>

                <div>
                  <span className="eyebrow">OUR PHILOSOPHY</span>

                  <h2>
                    More than a fragrance.
                    <br />
                    A feeling.
                  </h2>

                  <p>
                    We believe fragrance is personal. It can hold a memory,
                    set a mood, or become part of your story. Maison Scent
                    brings together considered scents and timeless simplicity
                    to help you find the one that feels unmistakably yours.
                  </p>

                  <a href="#shop">
                    DISCOVER THE COLLECTION ↗
                  </a>
                </div>
              </section>
            </>
          }
        />

        {/* ACCOUNT PAGE */}
        <Route
          path="/account"
          element={
            <main className="page">
              <span className="eyebrow">YOUR ACCOUNT</span>

              <h1>
                {user
                  ? `Welcome, ${user.name}`
                  : 'Welcome to Maison Scent'}
              </h1>

              {user ? (
                <>
                  <p>Signed in as {user.email}</p>

                  <Link className="dark-btn" to="/orders">
                    MY ORDERS
                  </Link>

                  {user.role === 'admin' && (
                    <Link className="outline-btn" to="/admin">
                      ADMIN DASHBOARD
                    </Link>
                  )}

                  <button className="plain" onClick={signout}>
                    <LogOut size={15} />
                    Sign out
                  </button>
                </>
              ) : (
                <Account onSubmit={login} />
              )}
            </main>
          }
        />

        {/* ORDER HISTORY */}
        <Route
          path="/orders"
          element={
            <main className="page">
              <span className="eyebrow">YOUR PURCHASES</span>
              <h1>My orders</h1>

              {!user ? (
                <p>Please sign in to see your orders.</p>
              ) : orders.filter(o => o.userId === user.id).length === 0 ? (
                <p>Your order history will appear here.</p>
              ) : (
                orders
                  .filter(o => o.userId === user.id)
                  .map(order => (
                    <div className="order" key={order.id}>
                      <b>{order.id}</b>
                      <span>{order.date}</span>
                      <span>{order.status}</span>
                      <strong>{money(order.total)}</strong>
                    </div>
                  ))
              )}
            </main>
          }
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <main className="page">
              <span className="eyebrow">STORE MANAGEMENT</span>
              <h1>Admin dashboard</h1>

              {user?.role !== 'admin' ? (
                <p>Admin sign-in required.</p>
              ) : (
                <>
                  <p>{products.length} products in catalogue.</p>

                  <AdminForm
                    add={product =>
                      setProducts([
                        {
                          ...product,
                          _id: String(Date.now())
                        },
                        ...products
                      ])
                    }
                  />

                  <h3>Products</h3>

                  {products.map(product => (
                    <div className="order" key={product._id}>
                      <b>{product.name}</b>
                      <span>{money(product.price)}</span>

                      <button
                        className="plain"
                        onClick={() =>
                          setProducts(
                            products.filter(
                              item => item._id !== product._id
                            )
                          )
                        }
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  ))}
                </>
              )}
            </main>
          }
        />

      </Routes>

      {/* FOOTER */}
      <footer>
        <div className="footer-brand">
          MAISON SCENT
          <p>
            The art of fragrance, thoughtfully chosen.
            <br />
            Dhaka, Bangladesh
          </p>
        </div>

        <div className="footer-links">
          <a href="/#shop">Shop</a>
          <a href="/#story">Our Story</a>
          <Link to="/orders">My Orders</Link>
          <Link to="/account">Account</Link>
        </div>

        <small>
          © {new Date().getFullYear()} Maison Scent. All rights reserved.
        </small>
      </footer>

      {/* CART DRAWER */}
      {drawer && (
        <div
          className="scrim"
          onClick={e => {
            if (e.target === e.currentTarget) {
              setDrawer(false);
            }
          }}
        >
          <aside className="drawer">
            <div className="drawer-head">
              <h2>Your bag</h2>

              <button onClick={() => setDrawer(false)}>
                <X />
              </button>
            </div>

            {!cart.length ? (
              <p className="empty">
                Your bag is waiting for a little something.
              </p>
            ) : (
              <>
                {cart.map(item => (
                  <div className="cart-row" key={item._id}>
                    <div>
                      <b>{item.name}</b>
                      <small>{money(item.price)} each</small>
                    </div>

                    <div className="qty">
                      <button onClick={() => qty(item._id, -1)}>
                        <Minus size={13} />
                      </button>

                      {item.qty}

                      <button onClick={() => qty(item._id, 1)}>
                        <Plus size={13} />
                      </button>

                      <button
                        onClick={() =>
                          setCart(
                            cart.filter(x => x._id !== item._id)
                          )
                        }
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="totals">
                  <p>
                    <span>Subtotal</span>
                    <b>{money(subtotal)}</b>
                  </p>

                  <p>
                    <span>Delivery</span>
                    <b>{shipping ? money(shipping) : 'FREE'}</b>
                  </p>

                  <p className="total">
                    <span>Total</span>
                    <b>{money(subtotal + shipping)}</b>
                  </p>
                </div>

                <button
                  className="dark-btn full"
                  onClick={() => setCheckout(true)}
                >
                  CONTINUE TO CHECKOUT
                </button>
              </>
            )}
          </aside>
        </div>
      )}

      {/* CHECKOUT */}
      {checkout && (
        <div className="scrim">
          <aside className="drawer">
            <div className="drawer-head">
              <h2>Checkout</h2>

              <button onClick={() => setCheckout(false)}>
                <X />
              </button>
            </div>

            <form
              onSubmit={placeOrder}
              className="checkout-form"
            >
              <label>
                Full name
                <input
                  name="name"
                  defaultValue={user?.name || ''}
                  required
                />
              </label>

              <label>
                Phone number
                <input
                  name="phone"
                  placeholder="+880 1XXXXXXXXX"
                  required
                />
              </label>

              <label>
                Delivery address
                <textarea name="address" rows="2" required />
              </label>

              <label>
                Payment method
                <select name="payment">
                  <option>Cash on Delivery</option>
                  <option>bKash / Nagad</option>
                  <option>Online Card Payment</option>
                </select>
              </label>

              <p className="muted">
                Demo checkout only. No real payment is processed.
              </p>

              <button className="dark-btn full">
                PLACE DEMO ORDER · {money(subtotal + shipping)}
              </button>
            </form>
          </aside>
        </div>
      )}

    </div>
  );
}

// LOGIN AND REGISTER
function Account({ onSubmit }) {
  const [mode, setMode] = useState('login');

  return (
    <form
      className="auth"
      onSubmit={e => onSubmit(e, mode)}
    >
      {mode === 'register' && (
        <label>
          Full name
          <input name="name" required />
        </label>
      )}

      <label>
        Email
        <input name="email" type="email" required />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          minLength="8"
          required
        />
      </label>

      <button className="dark-btn full">
        {mode === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT'}
      </button>

      <button
        type="button"
        className="plain"
        onClick={() =>
          setMode(mode === 'login' ? 'register' : 'login')
        }
      >
        {mode === 'login'
          ? 'Create an account'
          : 'Already registered? Sign in'}
      </button>

      <p className="muted">
        Demo admin: admin@maisonscent.local / ChangeMe123!
      </p>
    </form>
  );
}

// ADMIN PRODUCT FORM
function AdminForm({ add }) {
  return (
    <form
      className="auth"
      onSubmit={e => {
        e.preventDefault();

        const form = new FormData(e.currentTarget);

        add({
          name: form.get('name'),
          category: form.get('category'),
          price: Number(form.get('price')),
          notes: form.get('notes')
        });

        e.currentTarget.reset();
      }}
    >
      <h3>Add product</h3>

      <label>
        Product name
        <input name="name" required />
      </label>

      <label>
        Category
        <select name="category">
          <option>Unisex</option>
          <option>For Him</option>
          <option>For Her</option>
        </select>
      </label>

      <label>
        Price (BDT)
        <input
          name="price"
          type="number"
          min="0"
          required
        />
      </label>

      <label>
        Fragrance notes
        <input name="notes" />
      </label>

      <button className="dark-btn">
        ADD PRODUCT
      </button>
    </form>
  );
}

export default App;
