import { useState } from "react";
import "./App.css";

const phone = "919622287412";
const email = "khalidatourandtravel@gmail.com";

const address = "Yembran, Idi Pora, District Baramulla, Jammu & Kashmir, India";
const mapLink = "https://www.google.com/maps/search/?api=1&query=Yembran+Idi+Pora+Baramulla+Jammu+Kashmir";

const packages = [
  {
    name: "Glimpses of Kashmir Valley",
    duration: "3 Nights / 4 Days",
    stay: "3 Nights Srinagar",
    price: "₹10,999",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1100&q=85",
    tag: "Popular Choice",
  },
  {
    name: "Kashmir Escape Tour",
    duration: "4 Nights / 5 Days",
    stay: "2N Srinagar · 1N Pahalgam · 1N Gulmarg",
    price: "15,999",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85",
    tag: "Explore More",
  },
];

const destinations = [
  {
    name: "Srinagar",
    subtitle: "Lakes, gardens & houseboats",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Gulmarg",
    subtitle: "Snow mountains & adventure",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Pahalgam",
    subtitle: "Valleys, rivers & pine forests",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Gurez Valley",
    subtitle: "Mountain rivers & peaceful villages",
    image:
      "https://static2.tripoto.com/media/filter/tst/img/1745358/SpotDocument/1587464269_1587284824_img_20190724_092138_01.jpeg.webp",
  },
  {
    name: "Satbaran Caves",
    subtitle: "Ancient rock-cut heritage",
    image:
      "https://media1.thrillophilia.com/filestore/l8ygf7ok5cpqf1cn6ph1amcfwz92_Satbaran_Caves.jpg",
  },
  {
    name: "Lolab Valley",
    subtitle: "Green meadows & mountain views",
    image:
      "https://tourgrids.com/_next/image?q=75&url=https%3A%2F%2Fcdn.tourgrids.com%2Fplaces%2Fkashmir%2Flolab-valley%2F1755945715780_medium.jpg&w=1200",
  },
  {
    name: "Bungus Valley",
    subtitle: "Open meadows & forest scenery",
    image:
      "https://images.news9live.com/h-upload/2022/11/17/582438-bugusvalley.jpg?w=663",
  },
  {
    name: "Machil Valley",
    subtitle: "Remote villages & green mountains",
    image:
      "https://images.squarespace-cdn.com/content/v1/5ab61c67ec4eb7ab7a2f40f2/1703601399697-2P37KE1MI8WCOFO3GR0Q/machil-1.jpg?format=1500w",
  },
  {
    name: "Keran Valley",
    subtitle: "Riverside villages & forested hills",
    image:
      "https://arovatrips.com/storage/tour/jDMFCHtxuOUUdEldVP6c5q57QzNWLrwR770dxYZu.png",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: "2",
    message: "",
  });

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEnquiry = (e) => {
    e.preventDefault();

    const message = `Hello Khalida Tour & Travels!
Name: ${form.name}
Phone: ${form.phone}
Travel Date: ${form.date}
Guests: ${form.guests}
Message: ${form.message}`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const askPackage = (name) => {
    const message = `Hello Khalida Tour & Travels, I am interested in the ${name}. Please share more details.`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main>
      <div className="top-strip">
        <span>Discover the beauty of Kashmir</span>
        <a href={`tel:+${phone}`}>Call us: +91 96222 87412</a>
      </div>

      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-mark">K</span>
          <span>
            <strong>KHALIDA</strong>
            <small>TOUR & TRAVELS</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#packages" onClick={() => setMenuOpen(false)}>Packages</a>
          <a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a
            className="nav-cta"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Plan Your Trip <span>↗</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.pexels.com/photos/19727167/pexels-photo-19727167/free-photo-of-a-snowy-mountain-with-trees-and-snow-covered-ground.jpeg"
        >
          <source src="/snowy-kashmir.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="eyebrow light">
            <span></span> YOUR KASHMIR JOURNEY BEGINS HERE
          </div>

          <h1>
            Find Your Own
            <em> Kashmir Story.</em>
          </h1>

          <p>
            Snow-covered mountains, peaceful valleys and unforgettable
            moments. Discover Kashmir with Khalida Tour & Travels.
          </p>

          <div className="hero-actions">
            <a href="#packages" className="button button-gold">
              Explore Packages <span>↗</span>
            </a>
            <a href="#contact" className="button button-outline">
              Plan Your Journey
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SRINAGAR · GULMARG · PAHALGAM</span>
          <span className="scroll-label">SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="intro section-pad">
        <div className="intro-label">WELCOME TO KASHMIR</div>
        <h2>
          A little closer to
          <br />
          <em>paradise.</em>
        </h2>
        <p>
          Let the beauty of Kashmir become part of your story. From
          serene lakes to snow-covered mountains, we help you experience
          the valley with comfort and care.
        </p>
        <a href="#about" className="text-link">
          Discover our experience ↗
        </a>
      </section>

      <section className="packages section-pad" id="packages">
        <div className="section-heading">
          <div>
            <div className="intro-label">HANDPICKED EXPERIENCES</div>
            <h2>Our signature <em>journeys</em></h2>
          </div>
          <p>
            Thoughtfully planned journeys to make your Kashmir holiday special.
          </p>
        </div>

        <div className="package-grid">
          {packages.map((item, index) => (
            <article className="package-card" key={item.name}>
              <div className="package-image">
                <img src={item.image} alt={item.name} />
                <span className="package-tag">{item.tag}</span>
                <span className="package-number">0{index + 1}</span>
              </div>

              <div className="package-info">
                <div className="package-duration">{item.duration}</div>
                <h3>{item.name}</h3>
                <p>{item.stay}</p>

                <div className="package-bottom">
                  <div>
                    <small>PACKAGE PRICE</small>
                    <strong>{item.price}</strong>
                  </div>
                  <button onClick={() => askPackage(item.name)}>
                    Enquire <span>↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="destinations section-pad" id="destinations">
        <div className="section-heading">
          <div>
            <div className="intro-label">EXPLORE THE VALLEY</div>
            <h2>Places to <em>fall in love with</em></h2>
          </div>
          <p>Every destination has a different story waiting for you.</p>
        </div>

        <div className="destination-grid">
          {destinations.map((place, index) => (
            <article className="destination-card" key={place.name}>
              <img src={place.image} alt={place.name} />
              <div className="destination-shade"></div>
              <div className="destination-copy">
                <span>0{index + 1} / KASHMIR</span>
                <h3>{place.name}</h3>
                <p>{place.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85"
            alt="Beautiful mountain landscape"
          />
          <div className="image-caption">THE BEAUTY OF KASHMIR</div>
        </div>

        <div className="about-copy">
          <div className="intro-label">TRAVEL WITH KHALIDA</div>
          <h2>More than a trip, <em>it's a feeling.</em></h2>
          <p>
            Kashmir deserves to be experienced slowly and beautifully.
            We help you plan a memorable holiday with carefully selected
            travel experiences and personal assistance.
          </p>

          <div className="about-points">
            <div><span>01</span> Personalised trip planning</div>
            <div><span>02</span> Beautiful Kashmir experiences</div>
            <div><span>03</span> Friendly travel assistance</div>
          </div>

          <a href="#contact" className="button button-dark">
            Plan with us ↗
          </a>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-copy">
          <div className="intro-label light-label">
            LET'S PLAN SOMETHING BEAUTIFUL
          </div>
          <h2>Your Kashmir story starts <em>here.</em></h2>
          <p>
            Tell us a little about your trip. Our team will connect with
            you to help plan your Kashmir holiday.
          </p>

          <div className="contact-details">
            <a href={`tel:+${phone}`}>+91 96222 87412</a>
            <a href={`mailto:${email}`}>{email}</a>
            <a
              href="https://www.instagram.com/khalidatourandtravel/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
            <a href={mapLink} target="_blank" rel="noreferrer">
              📍 {address} ↗
            </a>
          </div>
        </div>

        <form className="enquiry-form" onSubmit={sendEnquiry}>
          <h3>Plan your trip</h3>
          <p>Share your details and we'll get back to you.</p>

          <label>Your Name</label>
          <input
            name="name"
            value={form.name}
            onChange={updateForm}
            placeholder="Enter your name"
            required
          />

          <div className="form-row">
            <div>
              <label>Phone Number</label>
              <input
                name="phone"
                value={form.phone}
                onChange={updateForm}
                placeholder="Your phone number"
                required
              />
            </div>

            <div>
              <label>Travel Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={updateForm}
              />
            </div>
          </div>

          <label>Number of Guests</label>
          <select
            name="guests"
            value={form.guests}
            onChange={updateForm}
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5+">5+ Guests</option>
          </select>

          <label>Anything else?</label>
          <textarea
            name="message"
            value={form.message}
            onChange={updateForm}
            placeholder="Tell us about your trip..."
            rows="3"
          ></textarea>

          <button type="submit" className="submit-button">
            Send Enquiry on WhatsApp <span>↗</span>
          </button>
        </form>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">K</span>
            <span>
              <strong>KHALIDA</strong>
              <small>TOUR & TRAVELS</small>
            </span>
          </a>

          <p>Discover Kashmir. Create memories that last forever.</p>

          <a href={mapLink} target="_blank" rel="noreferrer" className="footer-address">
            📍 {address} ↗
          </a>

          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Khalida Tour & Travels</span>
          <span>Made for your Kashmir journey.</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={`https://wa.me/${phone}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <span>✆</span> WhatsApp
      </a>
    </main>
  );
}

export default App;