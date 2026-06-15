import { useEffect, useMemo, useState } from "react";
import heroImage from "./assets/demo-1-hero.jpg";
import interiorImage from "./assets/demo-1-interior.jpg";
import dessertImage from "./assets/demo-1-desserts.jpg";
import drinksImage from "./assets/demo-1-drinks.jpg";
import threeDTableImage from "./assets/demo-1-3d-table.jpg";
import threeDDishImage from "./assets/demo-1-3d-dish.jpg";
import threeDDessertImage from "./assets/demo-1-3d-dessert.jpg";

const whatsappUrl =
  "https://wa.me/919876543210?text=Hi%20Demo%201%2C%20I%20want%20to%20book%20a%20table";
const creatorWhatsappUrl =
  "https://wa.me/919115116400?text=Hi%20Krish%2C%20I%20liked%20the%20Demo%201%20website%20and%20want%20to%20talk%20about%20a%20website.";
const instagramProfileUrl = "https://www.instagram.com/gargx_19/";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "Experience", id: "about" },
  { label: "Menu", id: "menu" },
  { label: "Specials", id: "specials" },
  { label: "Gallery", id: "gallery" },
  { label: "Reviews", id: "reviews" },
  { label: "Reserve", id: "reservation" },
  { label: "Contact", id: "contact" },
];

const categories = ["All", "Starters", "Main Course", "Beverages", "Desserts", "Combos"];

const menuItems = [
  {
    id: 1,
    name: "Crispy Corn Bites",
    category: "Starters",
    description: "Golden sweet corn bites finished with herbs, spice dust, and cafe-style crunch.",
    price: 149,
    type: "Veg",
    popular: true,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Paneer Tikka Platter",
    category: "Starters",
    description: "Smoky paneer, charred peppers, mint chutney, and a premium lounge-style garnish.",
    price: 249,
    type: "Veg",
    popular: true,
    rating: 4.9,
  },
  {
    id: 3,
    name: "Garlic Cheese Bread",
    category: "Starters",
    description: "Toasted artisan bread layered with garlic butter, herbs, and molten cheese.",
    price: 129,
    type: "Veg",
    popular: false,
    rating: 4.7,
  },
  {
    id: 4,
    name: "Loaded Nachos",
    category: "Starters",
    description: "Crisp nachos with salsa, beans, cheese sauce, and polished cafe toppings.",
    price: 199,
    type: "Veg",
    popular: false,
    rating: 4.6,
  },
  {
    id: 5,
    name: "Truffle Cream Pasta",
    category: "Main Course",
    description: "Silky pasta tossed in creamy sauce with herbs and a luxury cafe finish.",
    price: 349,
    type: "Veg",
    popular: true,
    rating: 4.9,
  },
  {
    id: 6,
    name: "Indian Thali Signature",
    category: "Main Course",
    description: "A refined comfort platter with curry, dal, rice, breads, salad, and dessert.",
    price: 379,
    type: "Veg",
    popular: true,
    rating: 4.8,
  },
  {
    id: 7,
    name: "Butter Paneer Bowl",
    category: "Main Course",
    description: "Rich butter paneer served with jeera rice and crisp onion salad.",
    price: 289,
    type: "Veg",
    popular: false,
    rating: 4.7,
  },
  {
    id: 8,
    name: "Garden Luxe Pizza",
    category: "Main Course",
    description: "Hand-stretched cafe pizza with vegetables, cheese, and slow-cooked tomato sauce.",
    price: 349,
    type: "Veg",
    popular: false,
    rating: 4.7,
  },
  {
    id: 9,
    name: "Grilled Sandwich Meal",
    category: "Main Course",
    description: "Golden grilled sandwich served with fries, dip, and a petite beverage.",
    price: 239,
    type: "Veg",
    popular: false,
    rating: 4.6,
  },
  {
    id: 10,
    name: "Peri Peri Chicken Bowl",
    category: "Main Course",
    description: "Tender grilled chicken, rice, sauteed vegetables, and zesty peri peri sauce.",
    price: 349,
    type: "Non-Veg",
    popular: true,
    rating: 4.8,
  },
  {
    id: 11,
    name: "Classic Cold Coffee",
    category: "Beverages",
    description: "Creamy chilled coffee topped with chocolate drizzle and a premium foam finish.",
    price: 149,
    type: "Veg",
    popular: true,
    rating: 4.9,
  },
  {
    id: 12,
    name: "Masala Chai",
    category: "Beverages",
    description: "Freshly brewed tea with warming spices and a homestyle luxury finish.",
    price: 69,
    type: "Veg",
    popular: false,
    rating: 4.7,
  },
  {
    id: 13,
    name: "Fresh Lime Soda",
    category: "Beverages",
    description: "Sparkling lime cooler with mint and a refreshing sweet-salt balance.",
    price: 99,
    type: "Veg",
    popular: false,
    rating: 4.6,
  },
  {
    id: 14,
    name: "Velvet Cappuccino",
    category: "Beverages",
    description: "Balanced espresso, steamed milk, and a smooth cafe foam crown.",
    price: 139,
    type: "Veg",
    popular: false,
    rating: 4.8,
  },
  {
    id: 15,
    name: "Chocolate Shake",
    category: "Beverages",
    description: "Thick chocolate shake with cream, cocoa dusting, and dessert-bar richness.",
    price: 179,
    type: "Veg",
    popular: true,
    rating: 4.8,
  },
  {
    id: 16,
    name: "Chocolate Brownie",
    category: "Desserts",
    description: "Warm chocolate brownie with a rich center and glossy dessert finish.",
    price: 159,
    type: "Veg",
    popular: true,
    rating: 4.9,
  },
  {
    id: 17,
    name: "Waffle with Ice Cream",
    category: "Desserts",
    description: "Crisp waffle topped with ice cream, berries, and chocolate sauce.",
    price: 199,
    type: "Veg",
    popular: true,
    rating: 4.8,
  },
  {
    id: 18,
    name: "Gulab Jamun Sundae",
    category: "Desserts",
    description: "A fusion dessert with gulab jamun, ice cream, nuts, and warm syrup.",
    price: 149,
    type: "Veg",
    popular: false,
    rating: 4.7,
  },
  {
    id: 19,
    name: "Cheesecake Slice",
    category: "Desserts",
    description: "Creamy cheesecake slice finished with berry compote and gold-style plating.",
    price: 229,
    type: "Veg",
    popular: false,
    rating: 4.8,
  },
  {
    id: 20,
    name: "Student Signature Combo",
    category: "Combos",
    description: "A budget-friendly premium combo with a snack, beverage, and dessert bite.",
    price: 199,
    type: "Veg",
    popular: true,
    rating: 4.7,
  },
  {
    id: 21,
    name: "Family Luxury Feast",
    category: "Combos",
    description: "Main course favorites, sides, desserts, and drinks for four guests.",
    price: 899,
    type: "Veg",
    popular: true,
    rating: 4.9,
  },
  {
    id: 22,
    name: "Coffee & Sandwich Pairing",
    category: "Combos",
    description: "A cafe classic with a grilled sandwich and fresh coffee pairing.",
    price: 249,
    type: "Veg",
    popular: false,
    rating: 4.7,
  },
  {
    id: 23,
    name: "Couple Dessert Combo",
    category: "Combos",
    description: "Two desserts and two beverages for a polished evening treat.",
    price: 299,
    type: "Veg",
    popular: false,
    rating: 4.8,
  },
];

const offers = [
  {
    id: 1,
    title: "Royal Lunch Combo",
    description: "A premium lunch pairing with starter, main course, and refreshing drink.",
    value: "Save 20%",
    validity: "Available this week",
  },
  {
    id: 2,
    title: "Golden Coffee Evening",
    description: "Pair signature coffee with handcrafted desserts for a refined evening break.",
    value: "30% dessert off",
    validity: "4 PM to 7 PM",
  },
  {
    id: 3,
    title: "Family Luxury Feast",
    description: "A generous table-ready pack with mains, sides, drinks, and desserts.",
    value: "₹899 feast",
    validity: "Weekend special",
  },
  {
    id: 4,
    title: "Student Signature Combo",
    description: "A stylish and affordable combo for students, quick breaks, and cafe meetups.",
    value: "From ₹199",
    validity: "Valid with student ID",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Aarav Mehta",
    type: "Family Guest",
    rating: 5,
    review:
      "Demo 1 feels premium from the moment you open the website. The reservation flow is smooth and the menu looks beautiful.",
  },
  {
    id: 2,
    name: "Nisha Kapoor",
    type: "Coffee Lover",
    rating: 5,
    review: "A beautiful dining experience with smooth reservation and a premium ambience.",
  },
  {
    id: 3,
    name: "Rohan Sethi",
    type: "Cafe Owner",
    rating: 5,
    review: "Demo 1 feels like the kind of restaurant website every modern cafe should have.",
  },
  {
    id: 4,
    name: "Meera Iyer",
    type: "Working Professional",
    rating: 5,
    review: "The table booking flow is simple, elegant, and very professional.",
  },
  {
    id: 5,
    name: "Kabir Arora",
    type: "Food Explorer",
    rating: 5,
    review: "The menu, food presentation, and cafe vibe feel absolutely classy.",
  },
];

const galleryItems = [
  { title: "Private Tasting Render", category: "Dimensional Preview", image: threeDTableImage },
  { title: "Signature Tasting Table", category: "Signature Dishes", image: heroImage },
  { title: "Chef Plating Render", category: "Dimensional Menu", image: threeDDishImage },
  { title: "Private Dining Glow", category: "Luxury Interiors", image: interiorImage },
  { title: "Dessert Coffee Render", category: "Cafe Ritual", image: threeDDessertImage },
  { title: "Chocolate Dessert Bar", category: "Desserts", image: dessertImage },
  { title: "Craft Coffee Ritual", category: "Beverages", image: drinksImage },
];

const experienceCards = [
  {
    title: "Crafted Fresh Daily",
    text: "Fresh ingredients, thoughtful recipes, and presentation made for premium dining.",
  },
  {
    title: "Signature Coffee & Desserts",
    text: "Cafe-style beverages and handcrafted sweets designed for repeat visits.",
  },
  {
    title: "Elegant Ambience",
    text: "Warm lighting, refined seating, and a dining mood built for memorable moments.",
  },
  {
    title: "Smart Digital Booking",
    text: "A frictionless reservation flow customers can understand in seconds.",
  },
];

const features = [
  {
    icon: "PI",
    title: "Premium Ingredients",
    description: "Clear food storytelling helps customers trust quality before they visit.",
  },
  {
    icon: "HK",
    title: "Hygienic Kitchen",
    description: "A polished digital presence reinforces care, cleanliness, and professionalism.",
  },
  {
    icon: "LA",
    title: "Luxury Ambience",
    description: "Visuals and copy present Demo 1 as a premium destination.",
  },
  {
    icon: "SR",
    title: "Smart Reservations",
    description: "Customers can request tables quickly with clear validation and feedback.",
  },
  {
    icon: "OM",
    title: "Online Menu Experience",
    description: "Search, filter, ratings, prices, and order previews make browsing effortless.",
  },
  {
    icon: "WA",
    title: "WhatsApp Ordering Ready",
    description: "Real projects can connect ordering and inquiries to WhatsApp flows.",
  },
  {
    icon: "PE",
    title: "Private Event Support",
    description: "Dedicated sections help promote birthdays, meetups, and celebrations.",
  },
  {
    icon: "FI",
    title: "Fast Customer Inquiry",
    description: "Simple contact paths help convert visitors into conversations.",
  },
];

const eventTypes = [
  "Birthday Celebrations",
  "Anniversary Dinners",
  "Corporate Meetups",
  "Family Gatherings",
  "Cafe Parties",
  "Private Dining",
];

const luxurySignals = [
  {
    label: "01",
    title: "Ambient Table Mood",
    text: "Dark cinematic visuals, warm gold highlights, and polished content make Demo 1 feel high-end immediately.",
  },
  {
    label: "02",
    title: "Chef-Led Menu Flow",
    text: "Search, filters, ratings, and ordering stay practical while the presentation feels curated and premium.",
  },
  {
    label: "03",
    title: "Guest-First Booking",
    text: "Reservations are clear, elegant, and conversion-focused with validation and success feedback.",
  },
  {
    label: "04",
    title: "Client-Ready Showcase",
    text: "Every section demonstrates how a real cafe or restaurant website can sell trust, ambience, and convenience.",
  },
];

const marqueeItems = [
  "Gold-Lit Ambience",
  "Chef-Curated Plates",
  "Private Reservations",
  "Premium Coffee Rituals",
  "Cinematic Gallery",
  "Smooth Ordering Preview",
  "Client-Ready Luxury UI",
  "Mobile-First Polish",
];

const ritualSteps = [
  {
    label: "Arrival",
    title: "A First Impression That Feels Reserved",
    text: "The dark cinematic hero, gold micro-details, and floating cards make Demo 1 feel like a premium venue before the visitor scrolls.",
  },
  {
    label: "Selection",
    title: "A Digital Menu Built Like a Tasting Journey",
    text: "Cards, ratings, categories, and the order preview make browsing feel tactile, beautiful, and business-ready.",
  },
  {
    label: "Reservation",
    title: "A Calm Booking Flow With High Trust",
    text: "Form validation, opening hours, perks, and success states give customers a clear path from interest to table request.",
  },
];

const dimensionalMoments = [
  {
    label: "Table Mood",
    title: "Private Tasting Render",
    text: "A cinematic dining composition with marble reflections, gold warmth, and premium table staging.",
    image: threeDTableImage,
  },
  {
    label: "Chef Detail",
    title: "Signature Plate Render",
    text: "A detailed plating moment that makes the menu feel more curated and high-value.",
    image: threeDDishImage,
  },
  {
    label: "Cafe Finish",
    title: "Dessert Coffee Render",
    text: "A glossy dessert and coffee scene built for indulgent cafe storytelling.",
    image: threeDDessertImage,
  },
];

const menuImageVariants = [
  { image: threeDDishImage, position: "50% 48%" },
  { image: heroImage, position: "42% 54%" },
  { image: interiorImage, position: "60% 50%" },
  { image: threeDTableImage, position: "48% 42%" },
  { image: dessertImage, position: "50% 56%" },
  { image: drinksImage, position: "54% 48%" },
  { image: threeDDessertImage, position: "46% 46%" },
  { image: heroImage, position: "62% 46%" },
  { image: threeDTableImage, position: "58% 52%" },
  { image: threeDDishImage, position: "44% 50%" },
  { image: drinksImage, position: "42% 45%" },
  { image: threeDDessertImage, position: "56% 45%" },
  { image: dessertImage, position: "43% 48%" },
  { image: interiorImage, position: "52% 52%" },
  { image: drinksImage, position: "65% 48%" },
  { image: threeDDessertImage, position: "42% 54%" },
  { image: dessertImage, position: "64% 48%" },
  { image: heroImage, position: "52% 44%" },
  { image: threeDTableImage, position: "44% 48%" },
  { image: interiorImage, position: "43% 58%" },
  { image: threeDDishImage, position: "58% 44%" },
  { image: drinksImage, position: "49% 58%" },
  { image: dessertImage, position: "56% 44%" },
];

const templateServices = [
  "Business Websites",
  "Portfolio Websites",
  "Coaching & Education",
  "E-Commerce Websites",
  "Restaurant Websites",
  "Booking Websites",
  "Custom Web Applications",
];

const templatePackages = [
  {
    title: "Starter",
    price: "₹9,999",
    features: ["Up to 5 pages", "Mobile responsive", "Contact form", "Basic SEO"],
  },
  {
    title: "Business",
    price: "₹14,999",
    features: ["Up to 10 pages", "Modern UI/UX", "Basic admin panel", "Priority support"],
  },
  {
    title: "Custom",
    price: "Quote Based",
    features: ["E-commerce flows", "Dashboards", "API integrations", "Scalable solutions"],
  },
];

const templateProcess = ["Discuss", "Design", "Develop", "Test", "Deliver"];

const faqs = [
  {
    question: "Is Demo 1 a real restaurant?",
    answer:
      "Demo 1 is a fictional restaurant and cafe demo created for presentation purposes. Real business details can be added for a live project.",
  },
  {
    question: "Can this website accept real online orders?",
    answer:
      "Yes. This frontend demo cart can be connected to online ordering, WhatsApp, payment flows, or a restaurant dashboard.",
  },
  {
    question: "Can table booking connect to WhatsApp?",
    answer:
      "Yes. A real Demo 1 website can route reservations to WhatsApp, email, CRM software, or an admin panel.",
  },
  {
    question: "Can payment gateway be added?",
    answer:
      "Yes. Secure payment gateway integration can be added for prepaid bookings, online orders, invoices, and deposits.",
  },
  {
    question: "Can menu items be updated later?",
    answer:
      "Yes. Dishes, categories, prices, offers, images, and availability can be edited manually or connected to an admin dashboard.",
  },
  {
    question: "Can this design be used for cafes and bakeries?",
    answer:
      "Yes. The Demo 1 layout can be adapted for cafes, bakeries, bistros, casual dining spaces, and fine-dining restaurants.",
  },
  {
    question: "Can admin dashboard be added?",
    answer:
      "Yes. A dashboard can manage orders, table requests, menu updates, inquiries, reviews, and customer notifications.",
  },
  {
    question: "Is this website mobile responsive?",
    answer:
      "Yes. The demo is designed for mobile, tablet, laptop, and large desktop screens with accessible forms and tap-friendly controls.",
  },
];

const statItems = [
  ["5+", "Years Experience"],
  ["50+", "Signature Items"],
  ["10k+", "Happy Guests"],
  ["4.8", "Average Rating"],
];

const reservationBenefits = [
  "Instant booking request",
  "Private dining available",
  "Family-friendly seating",
  "Special occasion setup",
];

const reservationInitial = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "",
  occasion: "Casual Dining",
  request: "",
};

const contactInitial = {
  name: "",
  email: "",
  message: "",
};

function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function todayInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getMenuImage(item) {
  return menuImageVariants[(item.id - 1) % menuImageVariants.length];
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [cartPulse, setCartPulse] = useState(false);
  const [toast, setToast] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [reservation, setReservation] = useState(reservationInitial);
  const [reservationErrors, setReservationErrors] = useState({});
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [contact, setContact] = useState(contactInitial);
  const [contactErrors, setContactErrors] = useState({});
  const [contactSuccess, setContactSuccess] = useState(false);
  const [demoPopupOpen, setDemoPopupOpen] = useState(true);
  const [demoPopupSlide, setDemoPopupSlide] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const sections = navLinks
        .map((link) => document.getElementById(link.id))
        .filter(Boolean);
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 150) current = section;
      }
      if (current) setActiveSection(current.id);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!cartPulse) return undefined;
    const timer = window.setTimeout(() => setCartPulse(false), 520);
    return () => window.clearTimeout(timer);
  }, [cartPulse]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredMenu = useMemo(() => {
    const term = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    const target = id === "menu" ? section.querySelector(".menu-tools") ?? section : section;
    const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 78;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    setNavOpen(false);
  };

  const showToast = (message) => setToast(message);

  const addToCart = (item) => {
    setCart((current) => {
      const existing = current.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return current.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
    setCartPulse(true);
    showToast(`${item.name} added to your Demo 1 order.`);
  };

  const increaseQty = (id) => {
    setCart((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
    setCartPulse(true);
  };

  const decreaseQty = (id) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
    showToast("Item removed from the Demo 1 order.");
  };

  const clearCart = () => {
    setCart([]);
    showToast("Demo order cleared.");
  };

  const handleDemoCheckout = () => {
    if (!cart.length) {
      showToast("Add a signature item before trying checkout.");
      return;
    }
    showToast(
      "This is a demo ordering experience. A real website can connect this flow to WhatsApp, online payments, or a restaurant dashboard."
    );
  };

  const validateReservation = () => {
    const errors = {};
    const phoneDigits = reservation.phone.replace(/\D/g, "");
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reservation.email);

    if (!reservation.name.trim()) errors.name = "Full name is required.";
    if (!reservation.phone.trim()) errors.phone = "Phone number is required.";
    else if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      errors.phone = "Enter a valid phone number.";
    }
    if (!reservation.email.trim()) errors.email = "Email is required.";
    else if (!emailValid) errors.email = "Enter a valid email address.";
    if (!reservation.date) errors.date = "Date is required.";
    if (!reservation.time) errors.time = "Time is required.";
    if (!reservation.guests) errors.guests = "Number of guests is required.";
    else if (Number(reservation.guests) < 1 || Number(reservation.guests) > 30) {
      errors.guests = "Guests should be between 1 and 30.";
    }

    setReservationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleReservationSubmit = (event) => {
    event.preventDefault();
    if (!validateReservation()) return;
    setReservationSuccess(true);
    setReservation(reservationInitial);
    showToast("Your Demo 1 table request has been received.");
  };

  const validateContact = () => {
    const errors = {};
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email);

    if (!contact.name.trim()) errors.name = "Name is required.";
    if (!contact.email.trim()) errors.email = "Email is required.";
    else if (!emailValid) errors.email = "Enter a valid email address.";
    if (!contact.message.trim()) errors.message = "Message is required.";
    else if (contact.message.trim().length < 12) {
      errors.message = "Please add a little more detail.";
    }

    setContactErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    if (!validateContact()) return;
    setContactSuccess(true);
    setContact(contactInitial);
    showToast("Your Demo 1 inquiry has been saved as a frontend demo message.");
  };

  return (
    <>
      <div className="ambient-mesh" aria-hidden="true" />
      <div className="noise-layer" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />

      <Navbar
        scrolled={scrolled}
        navOpen={navOpen}
        activeSection={activeSection}
        cartCount={cartCount}
        setNavOpen={setNavOpen}
        scrollToSection={scrollToSection}
      />

      <main>
        <Hero scrollToSection={scrollToSection} />
        <LuxurySignals />
        <LuxuryMarquee />
        <Experience />
        <DimensionalShowcase />
        <RitualShowcase />
        <MenuSection
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          query={query}
          setQuery={setQuery}
          filteredMenu={filteredMenu}
          addToCart={addToCart}
          cart={cart}
          cartTotal={cartTotal}
          cartPulse={cartPulse}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
          handleDemoCheckout={handleDemoCheckout}
        />
        <Offers showToast={showToast} />
        <Gallery setLightbox={setLightbox} />
        <Testimonials />
        <WhyChooseUs />
        <EventsSection scrollToSection={scrollToSection} />
        <ReservationForm
          reservation={reservation}
          setReservation={setReservation}
          errors={reservationErrors}
          success={reservationSuccess}
          handleSubmit={handleReservationSubmit}
        />
        <FAQ openFaq={openFaq} setOpenFaq={setOpenFaq} />
        <Contact
          contact={contact}
          setContact={setContact}
          errors={contactErrors}
          success={contactSuccess}
          handleSubmit={handleContactSubmit}
          showToast={showToast}
          scrollToSection={scrollToSection}
        />
      </main>

      <Footer scrollToSection={scrollToSection} showToast={showToast} />
      <FloatingActions scrollToSection={scrollToSection} cartCount={cartCount} />
      <ScrollTopButton visible={scrolled} />
      <Toast message={toast} />
      {demoPopupOpen && (
        <DemoPurposePopup
          slide={demoPopupSlide}
          setSlide={setDemoPopupSlide}
          onClose={() => setDemoPopupOpen(false)}
        />
      )}
      {lightbox && <Lightbox item={lightbox} onClose={() => setLightbox(null)} />}
    </>
  );
}

function DemoPurposePopup({ slide, setSlide, onClose }) {
  const isFirst = slide === 0;
  const isLast = slide === 2;
  const goBack = () => setSlide((current) => Math.max(current - 1, 0));
  const goForward = () => setSlide((current) => Math.min(current + 1, 2));

  return (
    <div className="entry-modal" role="dialog" aria-modal="true" aria-labelledby="entry-modal-title">
      <div className="entry-modal-backdrop" aria-hidden="true" />
      <div className={`entry-modal-shell slide-${slide + 1}`}>
        <div className="entry-modal-shine" aria-hidden="true" />
        <div className="entry-modal-progress" aria-label={`Slide ${slide + 1} of 3`}>
          {[0, 1, 2].map((step) => (
            <span className={slide === step ? "is-active" : ""} key={step} />
          ))}
        </div>

        <div className="entry-slide-window">
          <div className="entry-slide-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
            <section className="entry-slide entry-slide-demo" aria-hidden={!isFirst}>
              <div className="entry-3d-badge" aria-hidden="true">D1</div>
              <p className="section-kicker">Important Note</p>
              <h2 id="entry-modal-title">This website is just for demo purpose.</h2>
              <p>
                The restaurant, menu, bookings, prices, and contact details shown inside Demo 1 are
                presentation content made to show the design and user experience.
              </p>
              <div className="entry-mini-grid">
                <span>Frontend Preview</span>
                <span>No real orders</span>
                <span>Client-ready UI</span>
              </div>
            </section>

            <section className="entry-slide entry-slide-contact" aria-hidden={slide !== 1}>
              <p className="section-kicker">Like The Website?</p>
              <h2>Let us build something beautiful for you.</h2>
              <p>
                If you liked this website, contact us on WhatsApp or visit the Instagram profile.
              </p>
              <div className="entry-contact-actions">
                <a
                  className="entry-whatsapp"
                  href={creatorWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={slide === 1 ? 0 : -1}
                >
                  <span className="brand-icon" aria-hidden="true">
                    <WhatsAppLogo />
                  </span>
                  WhatsApp
                </a>
                <a
                  className="entry-instagram"
                  href={instagramProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={slide === 1 ? 0 : -1}
                >
                  <span className="brand-icon" aria-hidden="true">
                    <InstagramLogo />
                  </span>
                  Instagram
                </a>
              </div>
            </section>

            <section className="entry-slide entry-slide-template" aria-hidden={!isLast}>
              <div className="entry-template-copy">
                <p className="section-kicker">Krish Garg</p>
                <h2>Professional website development services.</h2>
                <p>
                  Modern, fast, responsive websites that help businesses grow online with a polished
                  brand presence.
                </p>
                <div className="template-price-card">
                  <span>Affordable pricing</span>
                  <strong>Starting from ₹10,000*</strong>
                  <small>Final price depends on pages, features, and design complexity.</small>
                </div>
              </div>
              <div className="template-stage" aria-label="Krish Garg website development service preview">
                <div className="template-showcase">
                  <div className="template-showcase-head">
                    <div className="template-code-mark" aria-hidden="true">&lt;/&gt;</div>
                    <div>
                      <span>Building websites. Solving problems.</span>
                      <strong>Krish Garg</strong>
                      <small>Web Developer</small>
                    </div>
                    <div className="template-starting">
                      <span>Starting From</span>
                      <strong>₹10,000*</strong>
                    </div>
                  </div>

                  <div className="template-feature-strip">
                    <span>Fast Performance</span>
                    <span>Mobile Responsive</span>
                    <span>Secure & Reliable</span>
                    <span>Modern UI/UX</span>
                  </div>

                  <div className="template-promise-card">
                    <div>
                      <span>Clean Code</span>
                      <strong>Elevating ideas through polished design and reliable development.</strong>
                    </div>
                    <p>
                      Business websites, portfolios, booking flows, dashboards, restaurant websites,
                      and custom web applications.
                    </p>
                  </div>

                  <div className="template-services">
                    <span>What I Can Build</span>
                    <div>
                      {templateServices.map((service) => (
                        <small key={service}>{service}</small>
                      ))}
                    </div>
                  </div>
                  <div className="template-packages">
                    {templatePackages.map((pack) => (
                      <article key={pack.title}>
                        <span>{pack.title}</span>
                        <strong>{pack.price}</strong>
                        <ul>
                          {pack.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>

                  <div className="template-process">
                    {templateProcess.map((step, index) => (
                      <span key={step}>
                        <small>{String(index + 1).padStart(2, "0")}</small>
                        {step}
                      </span>
                    ))}
                  </div>

                  <div className="template-contact-card">
                    <span>Get a free quote</span>
                    <strong>+91 9115116400</strong>
                    <small>Share your requirements and get a custom website quote.</small>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="entry-controls" aria-label="Demo popup slide controls">
          {!isFirst && (
            <button className="entry-nav-button" type="button" onClick={goBack} aria-label="Previous slide">
              &lt;
            </button>
          )}
          {!isLast && (
            <button className="entry-nav-button is-next" type="button" onClick={goForward} aria-label="Next slide">
              &gt;
            </button>
          )}
          {isLast && (
            <button className="entry-nav-button is-close" type="button" onClick={onClose} aria-label="Close popup">
              X
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function WhatsAppLogo() {
  return (
    <svg viewBox="0 0 32 32" role="img" aria-label="WhatsApp logo">
      <path
        fill="currentColor"
        d="M16.04 4.4c-6.34 0-11.48 5.04-11.48 11.26 0 2.12.6 4.18 1.73 5.96L4.5 28l6.58-1.72a11.7 11.7 0 0 0 4.96 1.1c6.34 0 11.48-5.04 11.48-11.26S22.38 4.4 16.04 4.4Zm0 20.96c-1.62 0-3.2-.42-4.58-1.2l-.33-.2-3.9 1.02 1.04-3.72-.22-.36a9.37 9.37 0 0 1-1.46-5.24c0-5.1 4.24-9.24 9.45-9.24 5.22 0 9.46 4.14 9.46 9.24 0 5.1-4.24 9.7-9.46 9.7Zm5.18-6.92c-.28-.14-1.66-.8-1.92-.9-.26-.1-.45-.14-.64.14-.19.28-.73.9-.9 1.08-.16.18-.33.2-.61.07-.28-.14-1.18-.43-2.25-1.36-.83-.73-1.39-1.63-1.55-1.9-.16-.28-.02-.43.12-.57.13-.12.28-.32.42-.48.14-.16.19-.28.28-.46.1-.18.05-.34-.02-.48-.07-.14-.64-1.5-.88-2.05-.23-.54-.47-.46-.64-.47h-.55c-.19 0-.5.07-.76.34-.26.28-1 1-1 2.44s1.02 2.84 1.16 3.03c.14.18 2.02 3.02 4.9 4.23.68.3 1.22.47 1.64.6.69.21 1.31.18 1.8.11.55-.08 1.66-.66 1.9-1.3.23-.63.23-1.18.16-1.3-.07-.12-.26-.19-.54-.33Z"
      />
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 32 32" role="img" aria-label="Instagram logo">
      <rect x="6" y="6" width="20" height="20" rx="6" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="16" cy="16" r="4.7" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="21.7" cy="10.5" r="1.45" fill="currentColor" />
    </svg>
  );
}

function LuxurySignals() {
  return (
    <section className="luxury-signals" aria-label="Demo 1 luxury experience highlights">
      <div className="container signal-grid">
        {luxurySignals.map((signal) => (
          <article className="signal-card reveal" key={signal.title}>
            <span>{signal.label}</span>
            <h3>{signal.title}</h3>
            <p>{signal.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function LuxuryMarquee() {
  return (
    <section className="luxury-marquee" aria-label="Demo 1 luxury experience details">
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </section>
  );
}

function Navbar({ scrolled, navOpen, activeSection, cartCount, setNavOpen, scrollToSection }) {
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar container" aria-label="Primary navigation">
        <button className="brand-button" type="button" onClick={() => scrollToSection("home")}>
          <span className="brand-mark" aria-hidden="true">
            D1
          </span>
          <span>Demo 1</span>
        </button>

        <button
          className={`menu-toggle ${navOpen ? "is-open" : ""}`}
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={navOpen}
          aria-controls="primary-nav-panel"
          onClick={() => setNavOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-panel ${navOpen ? "is-open" : ""}`} id="primary-nav-panel">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={activeSection === link.id ? "is-active" : ""}
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          ))}
          <button className="nav-cta" type="button" onClick={() => scrollToSection("reservation")}>
            Reserve Now
          </button>
          <button className="cart-pill" type="button" onClick={() => scrollToSection("menu")}>
            Order
            <span>{cartCount}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero({ scrollToSection }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img className="hero-bg" src={heroImage} alt="Luxury dining table at Demo 1" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-stagger">Luxury Dining Experience</p>
          <h1 className="hero-stagger" id="hero-title">
            A Futuristic Fine Dining Experience at Demo 1
          </h1>
          <p className="hero-text hero-stagger">
            Discover handcrafted dishes, premium coffee, elegant ambience, and seamless table
            reservations in one smooth digital experience.
          </p>
          <div className="hero-actions hero-stagger">
            <button className="button button-primary" type="button" onClick={() => scrollToSection("menu")}>
              Explore Menu
            </button>
            <button
              className="button button-light"
              type="button"
              onClick={() => scrollToSection("reservation")}
            >
              Reserve a Table
            </button>
            <button className="text-link" type="button" onClick={() => scrollToSection("specials")}>
              View Today's Specials
            </button>
          </div>
          <div className="trust-strip hero-stagger" aria-label="Demo 1 trust indicators">
            <span>4.8★ Rated Experience</span>
            <span>10k+ Happy Guests</span>
            <span>50+ Signature Items</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Demo 1 featured visuals">
          <div className="hero-visual-stage">
            <div className="hero-light-thread thread-one" aria-hidden="true" />
            <div className="hero-light-thread thread-two" aria-hidden="true" />
            <div className="hero-shimmer-field" aria-hidden="true" />
            <div className="hero-image-card">
              <img src={threeDTableImage} alt="Luxury table presentation at Demo 1" decoding="async" />
            </div>
            <div className="hero-orbit-photo hero-orbit-dish">
              <img src={threeDDishImage} alt="Plated dish preview at Demo 1" loading="lazy" decoding="async" />
            </div>
            <div className="hero-orbit-photo hero-orbit-dessert">
              <img src={threeDDessertImage} alt="Dessert and coffee preview at Demo 1" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="hero-visual-highlights" aria-label="Demo 1 live highlights">
            <div>
              <span>Chef's Special</span>
              <strong>Truffle Cream Pasta</strong>
            </div>
            <div>
              <span>Reservation</span>
              <strong>Table requests ready</strong>
            </div>
            <div>
              <span>Coffee Bar</span>
              <strong>Velvet Cappuccino</strong>
            </div>
            <div>
              <span>Open Today</span>
              <strong>10 AM - 10 PM</strong>
            </div>
          </div>
        </div>
      </div>
      <button className="scroll-indicator" type="button" onClick={() => scrollToSection("about")}>
        <span>Scroll</span>
      </button>
    </section>
  );
}

function DimensionalShowcase() {
  return (
    <section className="section dimensional-section" aria-labelledby="dimensional-title">
      <div className="container dimensional-layout">
        <div className="dimensional-copy reveal">
          <p className="section-kicker">Cinematic Visual Experience</p>
          <h2 id="dimensional-title">A richer world of cinematic food previews.</h2>
          <p>
            Demo 1 now blends realistic restaurant photography with layered visual scenes, giving
            the website more depth, motion, and premium drama from section to section.
          </p>
          <div className="dimensional-points">
            <span>Layered depth</span>
            <span>Gold reflections</span>
            <span>Menu-ready renders</span>
          </div>
        </div>

        <div className="dimensional-stage reveal" aria-label="Rendered restaurant visuals">
          <div className="dimensional-rail" aria-hidden="true" />
          {dimensionalMoments.map((moment, index) => (
            <article className={`dimensional-frame frame-${index + 1}`} key={moment.title}>
              <img src={moment.image} alt={`${moment.title} at Demo 1`} loading="lazy" />
              <div>
                <span>{moment.label}</span>
                <strong>{moment.title}</strong>
                <p>{moment.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RitualShowcase() {
  return (
    <section className="section ritual-section" aria-labelledby="ritual-title">
      <div className="container ritual-layout">
        <div className="ritual-media reveal">
          <img src={dessertImage} alt="Luxury dessert presentation at Demo 1" loading="lazy" />
          <div className="ritual-media-card">
            <span>Signature Mood</span>
            <strong>Every interaction feels polished, warm, and quietly premium.</strong>
          </div>
        </div>
        <div className="ritual-copy reveal">
          <p className="section-kicker">Luxury Journey</p>
          <h2 id="ritual-title">Designed like a complete dining ritual.</h2>
          <p>
            Demo 1 now frames the restaurant website as a beautiful end-to-end guest journey:
            first impression, menu exploration, reservation confidence, and easy contact.
          </p>
          <div className="ritual-list">
            {ritualSteps.map((step, index) => (
              <article className="ritual-card" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p>{step.label}</p>
                  <h3>{step.title}</h3>
                  <small>{step.text}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="about" aria-labelledby="experience-title">
      <div className="container split-layout">
        <div className="section-copy reveal">
          <p className="section-kicker">The Demo 1 Experience</p>
          <h2 id="experience-title">Every detail is crafted for premium dining.</h2>
          <p>
            At Demo 1, every detail is crafted to create a premium dining experience - from fresh
            ingredients and artisan coffee to elegant interiors and seamless digital reservations.
          </p>
          <p>
            This upgraded demo shows restaurant and cafe owners how a refined digital experience
            can build trust, showcase menus, and turn visitors into bookings.
          </p>
          <div className="feature-row">
            {experienceCards.map((card) => (
              <FeatureCard key={card.title} title={card.title} text={card.text} />
            ))}
          </div>
        </div>

        <div className="experience-media reveal">
          <div className="image-stack">
            <img src={interiorImage} alt="Elegant Demo 1 interior seating" loading="lazy" />
            <div className="image-stack-card">
              <span>Private ambience</span>
              <strong>Fine-dining mood with cafe comfort.</strong>
            </div>
          </div>
          <div className="stats-grid" aria-label="Demo 1 statistics">
            {statItems.map(([number, label]) => (
              <div key={label}>
                <strong>{number}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ title, text }) {
  return (
    <article className="mini-card">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function MenuSection({
  activeCategory,
  setActiveCategory,
  query,
  setQuery,
  filteredMenu,
  addToCart,
  cart,
  cartTotal,
  cartPulse,
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
  handleDemoCheckout,
}) {
  return (
    <section className="section menu-section" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <div className="section-heading reveal">
          <p className="section-kicker">Signature Menu</p>
          <h2 id="menu-title">Curated Flavours for Every Mood</h2>
          <p>
            Search signature dishes, filter categories, and preview how a luxury restaurant can
            present online ordering without a backend.
          </p>
        </div>

        <div className="menu-tools reveal">
          <label className="search-field" htmlFor="menu-search">
            <span>Search menu</span>
            <input
              id="menu-search"
              type="search"
              value={query}
              placeholder="Search pasta, coffee, dessert..."
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div className="category-tabs" role="list" aria-label="Menu categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={category === activeCategory ? "is-active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-layout">
          <div className="menu-grid" aria-live="polite">
            {filteredMenu.length ? (
              filteredMenu.map((item) => <MenuCard key={item.id} item={item} addToCart={addToCart} />)
            ) : (
              <div className="empty-state">
                <h3>No signature item found</h3>
                <p>Try another search term or select a different category.</p>
              </div>
            )}
          </div>
          <CartSummary
            cart={cart}
            cartTotal={cartTotal}
            cartPulse={cartPulse}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            handleDemoCheckout={handleDemoCheckout}
          />
        </div>
      </div>
    </section>
  );
}

function MenuCard({ item, addToCart }) {
  const menuImage = getMenuImage(item);

  return (
    <article className="menu-card">
      <div className="menu-card-image">
        <img
          src={menuImage.image}
          alt={`${item.name} at Demo 1`}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: menuImage.position }}
        />
        <span className={`food-type ${item.type === "Veg" ? "veg" : "non-veg"}`}>{item.type}</span>
        {item.popular && <span className="popular-badge">Popular</span>}
      </div>
      <div className="menu-card-body">
        <div>
          <div className="menu-card-meta">
            <p className="menu-category">{item.category}</p>
            <span aria-label={`${item.rating} star rating`}>★ {item.rating}</span>
          </div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        <div className="menu-card-footer">
          <strong>{formatPrice(item.price)}</strong>
          <button className="button button-small" type="button" onClick={() => addToCart(item)}>
            Add to Order
          </button>
        </div>
      </div>
    </article>
  );
}

function CartSummary({
  cart,
  cartTotal,
  cartPulse,
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
  handleDemoCheckout,
}) {
  return (
    <aside className={`cart-summary ${cartPulse ? "is-pulsing" : ""}`} aria-labelledby="cart-title">
      <div className="cart-header">
        <div>
          <p className="section-kicker">Demo Order</p>
          <h3 id="cart-title">Luxury Order Summary</h3>
        </div>
        {cart.length > 0 && (
          <button className="text-button" type="button" onClick={clearCart}>
            Clear
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <p className="cart-empty">Add signature items to preview a smooth ordering flow.</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <span>{formatPrice(item.price)} each</span>
              </div>
              <div className="quantity-controls" aria-label={`Quantity controls for ${item.name}`}>
                <button type="button" onClick={() => decreaseQty(item.id)} aria-label={`Decrease ${item.name}`}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => increaseQty(item.id)} aria-label={`Increase ${item.name}`}>
                  +
                </button>
              </div>
              <div className="cart-line-total">
                <span>{formatPrice(item.price * item.quantity)}</span>
                <button type="button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-total">
        <span>Total</span>
        <strong>{formatPrice(cartTotal)}</strong>
      </div>
      <button className="button button-primary button-wide" type="button" onClick={handleDemoCheckout}>
        Try Demo Checkout
      </button>
      <p className="demo-note">
        This is a demo ordering experience. A real website can connect this flow to WhatsApp,
        online payments, or a restaurant dashboard.
      </p>
    </aside>
  );
}

function Offers({ showToast }) {
  return (
    <section className="section offers-section" id="specials" aria-labelledby="specials-title">
      <div className="container">
        <div className="section-heading reveal">
          <p className="section-kicker">Exclusive Offers</p>
          <h2 id="specials-title">Premium Deals Crafted for Every Occasion</h2>
          <p>
            Demo 1 can highlight luxury promotions, signature combos, and limited-time deals with
            conversion-focused calls to action.
          </p>
        </div>
        <div className="offer-grid">
          {offers.map((offer) => (
            <article className="offer-card reveal" key={offer.id}>
              <span className="offer-value">{offer.value}</span>
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <span className="validity">{offer.validity}</span>
              <button
                className="button button-secondary"
                type="button"
                onClick={() =>
                  showToast(
                    "Offer selected. In a real website, this can connect to WhatsApp, checkout, or booking."
                  )
                }
              >
                Claim Offer
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ setLightbox }) {
  return (
    <section className="section gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-heading reveal">
          <p className="section-kicker">Visual Taste</p>
          <h2 id="gallery-title">Step Into the World of Demo 1</h2>
          <p>
            Cinematic food, interiors, desserts, beverages, private events, and cafe moments help
            customers imagine the visit before they arrive.
          </p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <button
              className="gallery-card reveal"
              type="button"
              key={`${item.title}-${index}`}
              onClick={() => setLightbox(item)}
            >
              <img src={item.image} alt={`${item.title} at Demo 1`} loading="lazy" decoding="async" />
              <span className="gallery-overlay">
                <strong>{item.title}</strong>
                <small>{item.category}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section reviews-section" id="reviews" aria-labelledby="reviews-title">
      <div className="container reviews-layout">
        <div className="rating-card reveal">
          <p className="section-kicker">Guest Stories</p>
          <strong>4.8/5</strong>
          <span>Based on 1,200+ happy guests</span>
          <div aria-label="Five star rating">★★★★★</div>
        </div>
        <div>
          <div className="section-copy reveal">
            <p className="section-kicker">Guest Stories</p>
            <h2 id="reviews-title">What Guests Say About Demo 1</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article className="testimonial-card reveal" key={testimonial.id}>
                <div className="testimonial-head">
                  <span className="avatar" aria-hidden="true">
                    {testimonial.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.type}</span>
                  </div>
                </div>
                <div className="stars" aria-label={`${testimonial.rating} star rating`}>
                  {"★".repeat(testimonial.rating)}
                </div>
                <p>"{testimonial.review}"</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="section why-section" aria-labelledby="why-title">
      <div className="container">
        <div className="section-heading reveal">
          <p className="section-kicker">Why Demo 1</p>
          <h2 id="why-title">Designed for Taste, Comfort, and Convenience</h2>
        </div>
        <div className="why-grid">
          {features.map((feature) => (
            <article className="why-card reveal" key={feature.title}>
              <span aria-hidden="true">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventsSection({ scrollToSection }) {
  return (
    <section className="events-section" aria-labelledby="events-title">
      <div className="container events-panel reveal">
        <div>
          <p className="section-kicker">Private Events</p>
          <h2 id="events-title">Host Memorable Moments at Demo 1</h2>
          <p>
            Demo 1 can be used for birthdays, anniversaries, family dinners, business meetups, cafe
            events, and private celebrations.
          </p>
          <button className="button button-primary" type="button" onClick={() => scrollToSection("reservation")}>
            Plan Your Event
          </button>
        </div>
        <div className="event-list">
          {eventTypes.map((eventType) => (
            <article key={eventType}>
              <span aria-hidden="true">0{eventTypes.indexOf(eventType) + 1}</span>
              <h3>{eventType}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReservationForm({ reservation, setReservation, errors, success, handleSubmit }) {
  const updateField = (field, value) => setReservation((current) => ({ ...current, [field]: value }));

  return (
    <section className="section reservation-section" id="reservation" aria-labelledby="reservation-title">
      <div className="container form-layout">
        <div className="section-copy reveal">
          <p className="section-kicker">Private Reservation</p>
          <h2 id="reservation-title">Reserve Your Perfect Table</h2>
          <p>
            The Demo 1 reservation flow validates customer details instantly and shows how a real
            restaurant can move table requests into WhatsApp, email, CRM, or an admin panel.
          </p>
          <div className="reservation-perks">
            {reservationBenefits.map((benefit) => (
              <span key={benefit}>{benefit}</span>
            ))}
          </div>
          <div className="hours-card">
            <strong>Opening Hours</strong>
            <span>Mon - Fri: 10:00 AM - 10:00 PM</span>
            <span>Sat - Sun: 9:00 AM - 11:00 PM</span>
          </div>
          {success && (
            <div className="success-card" role="status">
              <strong>Thank you!</strong>
              <p>
                Your table request has been received. This is a demo reservation flow. In a real
                website, it can connect to WhatsApp, email, CRM, or restaurant admin panel.
              </p>
            </div>
          )}
        </div>

        <form className="form-card reveal" onSubmit={handleSubmit} noValidate>
          <InputField
            label="Full Name"
            id="reservation-name"
            value={reservation.name}
            error={errors.name}
            onChange={(value) => updateField("name", value)}
          />
          <InputField
            label="Phone Number"
            id="reservation-phone"
            type="tel"
            value={reservation.phone}
            error={errors.phone}
            onChange={(value) => updateField("phone", value)}
          />
          <InputField
            label="Email"
            id="reservation-email"
            type="email"
            value={reservation.email}
            error={errors.email}
            onChange={(value) => updateField("email", value)}
          />
          <div className="form-row">
            <InputField
              label="Date"
              id="reservation-date"
              type="date"
              min={todayInputValue()}
              value={reservation.date}
              error={errors.date}
              onChange={(value) => updateField("date", value)}
            />
            <InputField
              label="Time"
              id="reservation-time"
              type="time"
              value={reservation.time}
              error={errors.time}
              onChange={(value) => updateField("time", value)}
            />
          </div>
          <div className="form-row">
            <InputField
              label="Number of Guests"
              id="reservation-guests"
              type="number"
              min="1"
              max="30"
              value={reservation.guests}
              error={errors.guests}
              onChange={(value) => updateField("guests", value)}
            />
            <label className="field" htmlFor="reservation-occasion">
              <span>Occasion</span>
              <select
                id="reservation-occasion"
                value={reservation.occasion}
                onChange={(event) => updateField("occasion", event.target.value)}
              >
                <option>Casual Dining</option>
                <option>Birthday Celebration</option>
                <option>Anniversary Dinner</option>
                <option>Family Dinner</option>
                <option>Business Meeting</option>
                <option>Private Event</option>
                <option>Other</option>
              </select>
            </label>
          </div>
          <label className="field" htmlFor="reservation-request">
            <span>Special Request</span>
            <textarea
              id="reservation-request"
              rows="4"
              value={reservation.request}
              placeholder="Preferred seating, celebration notes, food preferences..."
              onChange={(event) => updateField("request", event.target.value)}
            />
          </label>
          <button className="button button-primary button-wide" type="submit">
            Send Table Request
          </button>
        </form>
      </div>
    </section>
  );
}

function FAQ({ openFaq, setOpenFaq }) {
  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="section-copy reveal">
          <p className="section-kicker">Need Help?</p>
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <p>
            Demo 1 explains which features are demo-only today and which can be connected in a live
            restaurant project.
          </p>
        </div>
        <div className="faq-list reveal">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <article className={`faq-item ${isOpen ? "is-open" : ""}`} key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <strong aria-hidden="true">+</strong>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ contact, setContact, errors, success, handleSubmit, showToast, scrollToSection }) {
  const updateField = (field, value) => setContact((current) => ({ ...current, [field]: value }));

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div className="contact-info reveal">
          <p className="section-kicker">Visit Demo 1</p>
          <h2 id="contact-title">Let's Create Your Perfect Dining Moment</h2>
          <div className="contact-list">
            <p>
              <strong>Address</strong>
              Demo 1, Main Market Road, City Center, India
            </p>
            <p>
              <strong>Phone</strong>
              +91 98765 43210
            </p>
            <p>
              <strong>Email</strong>
              <a href="mailto:hello@demo1.com">hello@demo1.com</a>
            </p>
            <p>
              <strong>Hours</strong>
              Mon - Fri: 10:00 AM - 10:00 PM
              <br />
              Sat - Sun: 9:00 AM - 11:00 PM
            </p>
          </div>
          <div className="contact-action-grid">
            <a className="action-card" href="tel:+919876543210">
              <span>Call Now</span>
              <strong>+91 98765 43210</strong>
            </a>
            <a className="action-card" href={whatsappUrl} target="_blank" rel="noreferrer">
              <span>Chat on WhatsApp</span>
              <strong>Start conversation</strong>
            </a>
            <button className="action-card" type="button" onClick={() => showToast("Directions can connect to a real map in a live Demo 1 website.")}>
              <span>Get Directions</span>
              <strong>Main Market Road</strong>
            </button>
            <button className="action-card" type="button" onClick={() => scrollToSection("reservation")}>
              <span>Reserve Table</span>
              <strong>Request instantly</strong>
            </button>
          </div>
          <div className="map-card" aria-label="Luxury styled map placeholder for Demo 1">
            <span>Demo 1</span>
            <strong>Main Market Road</strong>
            <small>Luxury map placeholder</small>
          </div>
        </div>

        <form className="form-card contact-form reveal" onSubmit={handleSubmit} noValidate>
          <h3>Send an Inquiry</h3>
          {success && (
            <div className="success-card compact" role="status">
              Your inquiry has been received as a frontend demo message.
            </div>
          )}
          <InputField
            label="Name"
            id="contact-name"
            value={contact.name}
            error={errors.name}
            onChange={(value) => updateField("name", value)}
          />
          <InputField
            label="Email"
            id="contact-email"
            type="email"
            value={contact.email}
            error={errors.email}
            onChange={(value) => updateField("email", value)}
          />
          <label className="field" htmlFor="contact-message">
            <span>Message</span>
            <textarea
              id="contact-message"
              rows="6"
              value={contact.message}
              placeholder="Tell Demo 1 about your table, event, or customer inquiry."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              onChange={(event) => updateField("message", event.target.value)}
            />
            {errors.message && (
              <small className="error-text" id="contact-message-error">
                {errors.message}
              </small>
            )}
          </label>
          <button className="button button-primary button-wide" type="submit">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

function InputField({ label, id, type = "text", value, error, onChange, ...props }) {
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        type={type}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
      {error && (
        <small className="error-text" id={`${id}-error`}>
          {error}
        </small>
      )}
    </label>
  );
}

function Footer({ scrollToSection, showToast }) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const quickLinks = ["home", "about", "menu", "specials", "reservation", "contact"];
  const menuLinks = ["Starters", "Main Course", "Beverages", "Desserts", "Combos"];
  const socialItems = ["Instagram", "Facebook", "YouTube", "WhatsApp"];

  const handleNewsletter = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      showToast("Enter a valid email to preview exclusive Demo 1 offers.");
      return;
    }
    setNewsletterEmail("");
    showToast("Exclusive offer signup captured as a Demo 1 frontend preview.");
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              D1
            </span>
            <strong>Demo 1</strong>
          </div>
          <p>
            Demo 1 is a futuristic luxury restaurant and cafe presentation website for menus,
            reservations, offers, reviews, gallery moments, and customer engagement.
          </p>
          <p className="footer-note">
            This is a demo website for presentation purposes. Real restaurant details, menu items,
            pricing, bookings, online orders, and payment integrations can be customized.
          </p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <div className="footer-links">
            {quickLinks.map((id) => (
              <button type="button" key={id} onClick={() => scrollToSection(id)}>
                {navLinks.find((link) => link.id === id)?.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3>Menu</h3>
          <div className="footer-links">
            {menuLinks.map((label) => (
              <button type="button" key={label} onClick={() => scrollToSection("menu")}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3>Contact Info</h3>
          <p>Demo 1, Main Market Road, City Center, India</p>
          <p>+91 98765 43210</p>
          <p>hello@demo1.com</p>
          <div className="social-row">
            {socialItems.map((item) => (
              <button
                type="button"
                key={item}
                aria-label={`${item} placeholder for Demo 1`}
                onClick={() => showToast(`${item} can connect to the real Demo 1 profile.`)}
              >
                {item.slice(0, 2)}
              </button>
            ))}
          </div>
        </div>
        <form className="newsletter-card" onSubmit={handleNewsletter} noValidate>
          <h3>Get exclusive offers</h3>
          <label htmlFor="newsletter-email">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            value={newsletterEmail}
            placeholder="guest@example.com"
            onChange={(event) => setNewsletterEmail(event.target.value)}
          />
          <button className="button button-secondary button-wide" type="submit">
            Join Demo List
          </button>
        </form>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Demo 1. All rights reserved.</span>
        <span>Demo website created for restaurant/cafe business presentation.</span>
      </div>
    </footer>
  );
}

function FloatingActions({ scrollToSection, cartCount }) {
  return (
    <>
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppLogo />
      </a>
      <div className="mobile-floating-actions" aria-label="Quick actions">
        <button type="button" onClick={() => scrollToSection("reservation")}>
          Reserve
        </button>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        <button type="button" onClick={() => scrollToSection("menu")}>
          Order {cartCount}
        </button>
      </div>
    </>
  );
}

function ScrollTopButton({ visible }) {
  return (
    <button
      className={`scroll-top ${visible ? "is-visible" : ""}`}
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}

function Toast({ message }) {
  return (
    <div className={`toast ${message ? "is-visible" : ""}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}

function Lightbox({ item, onClose }) {
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${item.title} preview`}>
      <button className="lightbox-backdrop" type="button" aria-label="Close gallery preview" onClick={onClose} />
      <div className="lightbox-content">
        <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close gallery preview">
          ×
        </button>
        <img src={item.image} alt={`${item.title} at Demo 1`} decoding="async" />
        <div>
          <strong>{item.title}</strong>
          <span>{item.category}</span>
        </div>
      </div>
    </div>
  );
}
