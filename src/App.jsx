
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [user, setUser] = useState(
  () => JSON.parse(localStorage.getItem("greenSpaceUser")) || null
);

const [authMode, setAuthMode] = useState("login");

const [authData, setAuthData] = useState({
  name: "",
  email: "",
  password: ""
});

  // PLANT DATA
  const plants = [
    {
      name: 'Monstera Deliciosa',
      type: 'Indoor Plant',
      price: '₹899',
      image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600',
      description: 'A beautiful tropical plant with large, unique split leaves. Perfect for adding a fresh and stylish look to your home.',
      watering: 'Water once a week. Allow the top soil to dry.',
      sunlight: 'Bright indirect sunlight.',
      care: 'Easy to care for. Keep away from direct harsh sunlight.'
    },
    {
      name: 'Peace Lily',
      type: 'Flowering Plant',
      price: '₹599',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600',
      description: 'An elegant indoor plant with beautiful green leaves and lovely white flowers.',
      watering: 'Water when the top soil feels dry.',
      sunlight: 'Low to medium indirect sunlight.',
      care: 'Keep the soil slightly moist. Avoid overwatering.'
    },
    {
      name: 'Snake Plant',
      type: 'Indoor Plant',
      price: '₹749',
      image: 'https://images.bauerhosting.com/affiliates/sites/3/2022/09/best-indoor-houseplant-mil-tongue-sans.jpg?auto=format&q=80&w=1200',
      description: 'A strong and stylish plant with upright leaves. A great choice for beginners.',
      watering: 'Water every 2 to 3 weeks.',
      sunlight: 'Low to bright indirect sunlight.',
      care: 'Avoid overwatering and use well-draining soil.'
    },
    {
      name: 'Areca Palm',
      type: 'Outdoor Plant',
      price: '₹999',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600',
      description: 'A graceful palm that brings a tropical and refreshing feel to your space.',
      watering: 'Water when the top soil begins to dry.',
      sunlight: 'Bright filtered sunlight.',
      care: 'Keep in a warm place with good humidity.'
    },
    {
      name: 'Rubber Plant',
      type: 'Indoor Plant',
      price: '₹799',
      image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600',
      description: 'A popular indoor plant with attractive, glossy green leaves.',
      watering: 'Water when the top soil is dry.',
      sunlight: 'Bright indirect sunlight.',
      care: 'Wipe leaves gently to keep them clean.'
    },
    {
      name: 'Money Plant',
      type: 'Indoor Plant',
      price: '₹399',
      image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600',
      description: 'A lovely trailing plant that adds natural beauty to shelves and corners.',
      watering: 'Water once the top soil starts drying.',
      sunlight: 'Medium to bright indirect sunlight.',
      care: 'Can grow in soil or water. Avoid direct harsh sunlight.'
    },
    {
      name: 'Garden Fern',
      type: 'Outdoor Plant',
      price: '₹549',
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600',
      description: 'A leafy green plant that adds a fresh and natural look to your garden.',
      watering: 'Keep the soil consistently moist.',
      sunlight: 'Partial shade or indirect sunlight.',
      care: 'Prefers a humid environment.'
    },
    {
      name: 'Green Foliage',
      type: 'Decorative Plant',
      price: '₹699',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600',
      description: 'A decorative green plant that makes your indoor space feel peaceful and lively.',
      watering: 'Water when the top soil becomes dry.',
      sunlight: 'Bright indirect sunlight.',
      care: 'Use well-draining soil and avoid excess water.'
    }

,
{
  name: 'Jade Plant',
  type: 'Indoor Plant',
  price: '₹499',
  image: 'https://www.houseofkojo.com/cdn/shop/products/crassula-ovata-or-jade-plant-crassula-ovata-or-jade-plant--1_1800x1800.jpg?v=1704024196',
  description: 'A beautiful succulent with thick green leaves, perfect for decorating your home.',
  watering: 'Water when the soil becomes completely dry.',
  sunlight: 'Bright indirect sunlight.',
  care: 'Avoid overwatering. Use well-draining soil.'
},
{
  name: 'Aloe Vera',
  type: 'Indoor Plant',
  price: '₹349',
  image: 'https://nationwideplants.com/cdn/shop/files/Aloe_Vera_3-min.jpg?v=1736351660&width=1214',
  description: 'A popular succulent plant with thick green leaves.',
  watering: 'Water every 2 to 3 weeks.',
  sunlight: 'Bright indirect sunlight.',
  care: 'Keep in a warm place and avoid excess water.'
},
{
  name: 'Orchid',
  type: 'Flowering Plant',
  price: '₹1,199',
  image: 'https://internetflorist.b-cdn.net/v4/images_flowers/big/-10659-31088.webp',
  description: 'An elegant flowering plant that adds beauty and colour to your space.',
  watering: 'Water when the growing medium begins to dry.',
  sunlight: 'Bright indirect sunlight.',
  care: 'Provide good air circulation and avoid waterlogging.'
},
{
  name: 'Anthurium',
  type: 'Flowering Plant',
  price: '₹899',
  image: 'https://i5.walmartimages.com/seo/Anthurium-Red-6-Pot_542ddad0-a902-4603-9f8a-b1eb2e41646d.ff04d6092a4eb49e2f95e797b2353f05.jpeg',
  description: 'A tropical flowering plant with attractive leaves and colourful flowers.',
  watering: 'Water when the top soil feels dry.',
  sunlight: 'Bright indirect sunlight.',
  care: 'Maintain moderate humidity and avoid direct sunlight.'
},
{
  name: 'Boston Fern',
  type: 'Indoor Plant',
  price: '₹649',
  image: 'https://hugaplant.com/cdn/shop/files/1_9c63a7dd-33a6-46fd-ab52-3202a6c0d377_1200x.png?v=1749797435',
  description: 'A beautiful leafy fern that gives your home a fresh natural look.',
  watering: 'Keep the soil consistently moist.',
  sunlight: 'Indirect sunlight.',
  care: 'Keep humidity levels high.'
},
{
  name: 'Bougainvillea',
  type: 'Outdoor Plant',
  price: '₹599',
  image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600',
  description: 'A colourful flowering plant that brightens up gardens and balconies.',
  watering: 'Water when the top soil becomes dry.',
  sunlight: 'Full sunlight.',
  care: 'Prune regularly and use well-draining soil.'
},
{
  name: 'ZZ Plant',
  type: 'Indoor Plant',
  price: '₹799',
  image: 'https://tomaszewski.pl/96490-large_default/zamiokulkas-4.jpg?ps_cache=3268',
  description: 'A stylish low-maintenance plant with glossy green leaves.',
  watering: 'Water every 2 to 3 weeks.',
  sunlight: 'Low to bright indirect sunlight.',
  care: 'Avoid overwatering.'
},
{
  name: 'Croton Plant',
  type: 'Outdoor Plant',
  price: '₹699',
  image: 'https://imagedelivery.net/3aWclJA3XiJCb-KKeyLo9Q/6a3eb89f-18c8-44c2-1d75-bf929363ad00/large',
  description: 'A colourful tropical plant with attractive patterned leaves.',
  watering: 'Water when the top soil starts drying.',
  sunlight: 'Bright filtered sunlight.',
  care: 'Keep in a warm place with good humidity.'
}

  ];

  // SCROLL TO PRODUCT DETAILS
  useEffect(() => {
    if (selectedPlant) {
      document.getElementById('product-details')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, [selectedPlant]);

  // SEARCH AND FILTER
  const filteredPlants = plants.filter((plant) => {
    const matchesSearch = plant.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || plant.type === category;

    return matchesSearch && matchesCategory;
  });

  // ADD TO CART
  const addToCart = (plant) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.name === plant.name
      );

      if (existing) {
        return currentCart.map((item) =>
          item.name === plant.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...plant, quantity: 1 }];
    });
  };

  // INCREASE QUANTITY
  const increaseQuantity = (name) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (name) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE CART ITEM
  const removeItem = (name) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.name !== name)
    );
  };

  // WISHLIST FUNCTION
  const toggleWishlist = (plant) => {
    setWishlist((currentWishlist) => {
      const alreadyAdded = currentWishlist.some(
        (item) => item.name === plant.name
      );

      if (alreadyAdded) {
        return currentWishlist.filter(
          (item) => item.name !== plant.name
        );
      }

      return [...currentWishlist, plant];
    });
  };

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // CART TOTAL
  const totalPrice = cart.reduce((total, item) => {
    return total +
      Number(item.price.replace(/[₹,]/g, '')) * item.quantity;
  }, 0);
  const handlePlaceOrder = (e) => {
  e.preventDefault();

  const newOrder = {
    id: "GS" + Date.now().toString().slice(-6),
    items: [...cart],
    total: totalPrice,
  };

  setOrderDetails(newOrder);
  setOrderPlaced(true);
};

const handleContinueShopping = () => {
  setOrderPlaced(false);
  setShowCheckout(false);
  setCart([]);
  setSelectedPlant(null);
};
const handleAuthChange = (e) => {
  setAuthData({
    ...authData,
    [e.target.name]: e.target.value
  });
};

const handleRegister = (e) => {
  e.preventDefault();

  const newUser = {
    name: authData.name,
    email: authData.email,
    password: authData.password
  };

  localStorage.setItem("greenSpaceAccount", JSON.stringify(newUser));

  alert("Registration Successful! Please Login.");

  setAuthMode("login");
  setAuthData({
    name: "",
    email: "",
    password: ""
  });
};

const handleLogin = (e) => {
  e.preventDefault();

  const savedUser = JSON.parse(
    localStorage.getItem("greenSpaceAccount")
  );

  if (
    savedUser &&
    savedUser.email === authData.email &&
    savedUser.password === authData.password
  ) {
    localStorage.setItem(
      "greenSpaceUser",
      JSON.stringify({
        name: savedUser.name,
        email: savedUser.email
      })
    );

    setUser({
      name: savedUser.name,
      email: savedUser.email
    });
  } else {
    alert("Invalid Email or Password!");
  }
};

const handleLogout = () => {
  localStorage.removeItem("greenSpaceUser");
  setUser(null);
  setAuthMode("login");
};
if (!user) {
  return (
    <div className="auth-page">
      <div className="auth-welcome">

  <p className="welcome-small">WELCOME TO GREEN SPACE</p>

  <h1>
    Bring Nature
    <br />
    Into Your
    <br />
    <span>Living Space.</span>
  </h1>

  <p className="welcome-description">
    Discover beautiful plants and make your home
    a peaceful, refreshing and greener place.
  </p>

  <div className="welcome-line"></div>

  <h3>“Grow Plants, Grow Happiness.”</h3>

  <p className="welcome-bottom">
    Every plant brings a little more life into your home.
  </p>

</div>

      <div className="auth-card">

        <h1>GREEN SPACE</h1>
        <p className="auth-subtitle">Bring Nature Into Your Home</p>

        <div className="auth-tabs">
          <button
            className={authMode === "login" ? "active" : ""}
            onClick={() => setAuthMode("login")}
          >
            Login
          </button>

          <button
            className={authMode === "register" ? "active" : ""}
            onClick={() => setAuthMode("register")}
          >
            Register
          </button>
        </div>

        <h2>
          {authMode === "login" ? "Welcome Back!" : "Create Account"}
        </h2>

        <p>
          {authMode === "login"
            ? "Login to continue shopping"
            : "Join our green community"}
        </p>

        <form
          onSubmit={
            authMode === "login" ? handleLogin : handleRegister
          }
        >

          {authMode === "register" && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={authData.name}
              onChange={handleAuthChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={authData.email}
            onChange={handleAuthChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={authData.password}
            onChange={handleAuthChange}
            required
          />

          <button type="submit" className="auth-submit">
            {authMode === "login" ? "Login" : "Create Account"}
          </button>

        </form>

        <p className="auth-switch">
          {authMode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}

          <span
            onClick={() =>
              setAuthMode(authMode === "login" ? "register" : "login")
            }
          >
            {authMode === "login" ? " Register" : " Login"}
          </span>
        </p>

      </div>
    </div>
  );
}

  return (
    <div className="website">

     {/* NAVBAR */}
<nav className="navbar">

  <a href="#home" className="logo">
    GREEN<span>SPACE.</span>
  </a>

  <div className="nav-links">
    <a href="#home">Home</a>
    <a href="#shop">Shop</a>
    <a href="#wishlist">Wishlist ♡</a>
    <a href="#about">About</a>
    <a href="#care">Plant Care</a>
    <a href="#contact">Contact</a>
  </div>

  <div className="nav-actions">

    <a href="#cart" className="nav-button">
      Cart ({cartCount}) 🛒
    </a>

    {user && (
      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>
    )}

  </div>

</nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">✳ BRING NATURE CLOSER</p>

          <h1>
            Make Your Space <em>Green & Beautiful.</em>
          </h1>

          <p className="hero-description">
            Discover beautiful plants that bring freshness,
            happiness and natural beauty into your home.
          </p>

          <div className="hero-actions">
            <a href="#shop" className="primary-button">
              Explore Collection ↗
            </a>

            <a href="#about" className="secondary-button">
              Discover More
            </a>
          </div>

          <div className="hero-note">
            <span>✳ Carefully selected plants</span>
            <span>✳ Made for your home</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1200"
            alt="Beautiful indoor green plants"
          />

          <div className="image-label">
            <span>01 / NATURE COLLECTION</span>
            <strong>Grow with nature.</strong>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div><span>✳</span><p>Quality Plants</p></div>
        <div><span>♡</span><p>Made with Love</p></div>
        <div><span>♧</span><p>Easy Plant Care</p></div>
        <div><span>✦</span><p>Natural Living</p></div>
      </section>

      {/* SHOP SECTION */}
      <section className="shop-section" id="shop">

        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Find Your <em>Perfect Plant.</em></h2>
          </div>

          <p>Bring home a little piece of nature.</p>
        </div>

        {/* SEARCH AND CATEGORY */}
        <div className="shop-controls">
          <input
            type="text"
            placeholder="Search your favourite plant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Plants</option>
            <option value="Indoor Plant">Indoor Plants</option>
            <option value="Outdoor Plant">Outdoor Plants</option>
            <option value="Flowering Plant">Flowering Plants</option>
            <option value="Decorative Plant">Decorative Plants</option>
          </select>
        </div>

        {/* PLANT CARDS */}
        <div className="plant-grid">

          {filteredPlants.map((plant) => {

            const isWishlisted = wishlist.some(
              (item) => item.name === plant.name
            );

            return (
              <div className="plant-card" key={plant.name}>

                <div
                  className="plant-image"
                  onClick={() => setSelectedPlant(plant)}
                >

                  <img src={plant.image} alt={plant.name} />

                  <span className="plant-tag">POPULAR</span>

                  {/* HEART ICON */}
                  <button
                    className={`wishlist-heart ${
                      isWishlisted ? 'active' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(plant);
                    }}
                    aria-label={
                      isWishlisted
                        ? 'Remove from wishlist'
                        : 'Add to wishlist'
                    }
                    title={
                      isWishlisted
                        ? 'Remove from Wishlist'
                        : 'Add to Wishlist'
                    }
                  >
                    {isWishlisted ? '♥' : '♡'}
                  </button>

                </div>

                <p className="plant-type">{plant.type}</p>

                <div className="plant-info">
                  <h3>{plant.name}</h3>
                  <strong>{plant.price}</strong>
                </div>

                <button
                  className="details-button"
                  onClick={() => setSelectedPlant(plant)}
                >
                  View Details ↗
                </button>

                <button
                  className="cart-button"
                  onClick={() => addToCart(plant)}
                >
                  Add to Cart +
                </button>

              </div>
            );
          })}

        </div>

        {filteredPlants.length === 0 && (
          <p className="no-products">No plants found.</p>
        )}

      </section>

      {/* PRODUCT DETAILS */}
      {selectedPlant && (
        <section className="product-details" id="product-details">

          <button
            className="close-details"
            onClick={() => setSelectedPlant(null)}
          >
            ✕ Close
          </button>

          <div className="details-layout">

            <div className="details-image">
              <img
                src={selectedPlant.image}
                alt={selectedPlant.name}
              />
            </div>

            <div className="details-content">

              <p className="eyebrow">GREEN SPACE COLLECTION</p>

              <p className="details-type">
                {selectedPlant.type}
              </p>

              <h2>{selectedPlant.name}</h2>

              <h3 className="details-price">
                {selectedPlant.price}
              </h3>

              <p className="details-description">
                {selectedPlant.description}
              </p>

              <div className="plant-care-info">

                <div>
                  <strong>Watering</strong>
                  <p>{selectedPlant.watering}</p>
                </div>

                <div>
                  <strong>Sunlight</strong>
                  <p>{selectedPlant.sunlight}</p>
                </div>

                <div>
                  <strong>Plant Care</strong>
                  <p>{selectedPlant.care}</p>
                </div>

              </div>

              <button
                className="details-cart-button"
                onClick={() => addToCart(selectedPlant)}
              >
                Add to Cart +
              </button>

            </div>
          </div>
        </section>
      )}

      {/* WISHLIST SECTION */}
      <section className="wishlist-section" id="wishlist">

        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR FAVOURITES</p>
            <h2>My <em>Wishlist.</em> ♡</h2>
          </div>

          <p>{wishlist.length} plants saved</p>
        </div>

        {wishlist.length === 0 ? (

          <p className="empty-wishlist">
            Your wishlist is empty. Add your favourite plants!
          </p>

        ) : (

          <div className="plant-grid">

            {wishlist.map((plant) => (

              <div className="plant-card" key={plant.name}>

                <div className="plant-image">
                  <img src={plant.image} alt={plant.name} />

                  <button
                    className="wishlist-heart active"
                    onClick={() => toggleWishlist(plant)}
                    aria-label="Remove from wishlist"
                  >
                    ♥
                  </button>
                </div>

                <p className="plant-type">{plant.type}</p>

                <div className="plant-info">
                  <h3>{plant.name}</h3>
                  <strong>{plant.price}</strong>
                </div>

                <button
                  className="details-button"
                  onClick={() => setSelectedPlant(plant)}
                >
                  View Details ↗
                </button>

                <button
                  className="cart-button"
                  onClick={() => addToCart(plant)}
                >
                  Add to Cart +
                </button>

              </div>

            ))}

          </div>

        )}

      </section>

      {/* CART SECTION */}
      <section className="cart-section" id="cart">

        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR SELECTION</p>
            <h2>Shopping <em>Cart.</em></h2>
          </div>

          <p>{cartCount} items in your cart</p>
        </div>

        {cart.length === 0 ? (

          <p>Your cart is empty. Explore our plants!</p>

        ) : (

          <>
            {cart.map((item) => (

              <div className="cart-item" key={item.name}>

                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.price}</p>
                </div>

                <div className="quantity-controls">

                  <button
                    onClick={() => decreaseQuantity(item.name)}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.name)}
                  >
                    +
                  </button>

                </div>

                <button
                  className="remove-button"
                  onClick={() => removeItem(item.name)}
                >
                  Remove
                </button>

              </div>

            ))}

            <div className="cart-total">
  <h3>
    Total: ₹{totalPrice.toLocaleString('en-IN')}
  </h3>

  <button
    className="checkout-button"
    onClick={() => setShowCheckout(true)}
  >
    Proceed to Checkout →
  </button>
</div>
          </>

        )}

      </section>
      {/* CHECKOUT SECTION */}

{showCheckout && cart.length > 0 && (

  <section className="checkout-section" id="checkout">

    <div className="section-heading">
      <div>
        <p className="eyebrow">COMPLETE YOUR ORDER</p>
        <h2>Secure <em>Checkout.</em></h2>
      </div>
    </div>

    <div className="checkout-layout">
      {orderPlaced && orderDetails && (
  <section className="order-success">

    <div className="success-icon">✓</div>

    <h2>Order Placed Successfully!</h2>

    <p>Thank you for shopping with Green Space 🌿</p>

    <div className="order-box">

      <h3>Order Details</h3>

      <p>
        Order ID: <strong>{orderDetails.id}</strong>
      </p>

      <h4>Ordered Plants</h4>

      {orderDetails.items.map((item, index) => (
        <div className="order-item" key={index}>
          <span>{item.name}</span>
          <span>Qty: {item.quantity}</span>
          <span>{item.price}</span>
        </div>
      ))}

      <h3>Total Amount: ₹{orderDetails.total}</h3>

    </div>

    <button
      className="checkout-btn"
      onClick={handleContinueShopping}
    >
      Continue Shopping
    </button>

  </section>
)}

      {/* CUSTOMER DETAILS */}

      <div className="checkout-form">

        <h3>Delivery Information</h3>

        <form onSubmit={handlePlaceOrder}>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            placeholder="Enter mobile number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <label>Delivery Address</label>
          <textarea
            placeholder="Enter your complete address"
            rows="4"
            required
          />

          <label>City</label>
          <input
            type="text"
            placeholder="Enter your city"
            required
          />

          <label>Pincode</label>
          <input
            type="text"
            placeholder="Enter 6 digit pincode"
            pattern="[0-9]{6}"
            maxLength="6"
            required
          />

          <button
            type="submit"
            className="checkout-submit"
          >
            Continue to Payment →
          </button>

        </form>

      </div>

      {/* ORDER SUMMARY */}

      <div className="order-summary">

        <h3>Order Summary</h3>

        {cart.map((item) => (

          <div className="summary-item" key={item.name}>

            <img src={item.image} alt={item.name} />

            <div>
              <h4>{item.name}</h4>
              <p>Quantity: {item.quantity}</p>
              <strong>{item.price}</strong>
            </div>

          </div>

        ))}

        <div className="summary-total">
          <span>Total Amount</span>
          <strong>
            ₹{totalPrice.toLocaleString('en-IN')}
          </strong>
        </div>

        <button
          className="back-cart-button"
          onClick={() => setShowCheckout(false)}
        >
          ← Back to Cart
        </button>

      </div>

    </div>

  </section>

)}

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900"
            alt="Beautiful garden plants"
          />
        </div>

        <div className="about-content">

          <p className="eyebrow">ABOUT GREEN SPACE</p>

          <h2>
            A little green makes a <em>big difference.</em>
          </h2>

          <p>
            We believe plants make every space more beautiful.
            Explore our collection and create your own peaceful
            green corner.
          </p>

          <a href="#care" className="primary-button">
            Explore Plant Care ↗
          </a>

        </div>
      </section>

      {/* PLANT CARE SECTION */}
      <section className="care-section" id="care">

        <p className="eyebrow">GROW WITH CONFIDENCE</p>

        <h2>
          Love Your Plants. <em>Care For Them.</em>
        </h2>

        <div className="care-grid">

          <div>
            <span>01</span>
            <h3>Watering</h3>
            <p>Give your plants the right amount of water.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Sunlight</h3>
            <p>Choose the perfect light for healthy growth.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Plant Food</h3>
            <p>Keep your plants nourished and happy.</p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact">

        <div>
          <a href="#home" className="logo footer-logo">
            GREEN<span>SPACE.</span>
          </a>

          <p>Bring Nature Home. Live Beautifully.</p>
        </div>

        <p>© 2026 GREEN SPACE. All rights reserved.</p>

      </footer>

    </div>
  );
}

export default App;
