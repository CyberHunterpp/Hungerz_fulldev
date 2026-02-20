export const menuData = {
  "Veg 1 Pizza": {
    sizes: { Regular: 150, Medium: 300, Large: 450 },
    items: [
      { name: "Farm Fresh", desc: "Onion, Capsicum, Tomato, Mushroom" },
      { name: "Delight Veg", desc: "Capsicum, Jalapeno, Mushroom" },
      { name: "Makhani Paneer", desc: "Capsicum, Paneer, Makhani Sauce" },
      { name: "Tandoori Paneer", desc: "Onion, Paneer, Tandoori Sauce" },
      { name: "Spicy Achaari", desc: "Jalapeno, Red Pepper, Corn" },
    ],
    familyPizza: { price: 1299, note: '18" Family Pizza (Any 4 Flavour)' },
  },
  "Veg 2 Pizza": {
    sizes: { Regular: 190, Medium: 360, Large: 500 },
    items: [
      { name: "Spicy Paneer", desc: "Capsicum, Red Pepper, Paneer" },
      { name: "Veg Deluxe", desc: "Onion, Capsicum, Mushroom, Corn, Paneer" },
      { name: "Black & White", desc: "Jalapeno, Black Olives, Corn, Extra Cheese" },
      { name: "Chilly", desc: "Jalapeno, Red Pepper, Corn, Spicy Sauce" },
      { name: "Sweet & Spicy", desc: "Pineapple, Red Pepper, Paneer, Jalapeno" },
    ],
    familyPizza: { price: 1399, note: '18" Family Pizza (Any 4 Flavour)' },
  },
  "Veg 3 Pizza": {
    sizes: { Regular: 220, Medium: 450, Large: 560 },
    items: [
      { name: "Mix Veg", desc: "Onion, Capsicum, Tomato, Mushroom, Corn, Black Olives, Jalapeno & Extra Cheese" },
      { name: "Veg Supreme", desc: "Capsicum, Mushroom, Corn, Paneer, Jalapeno, Red Pepper & Extra Cheese" },
      { name: "Veg Exotica", desc: "Paneer, Mushroom, Jalapeno, Onion, Red Pepper, Baby Corn, Pineapple, BBQ Sauce & Extra Cheese" },
    ],
    familyPizza: { price: 1499, note: '18" Family Pizza (Any 4 Flavour)' },
  },
  "Veg Treat": {
    sizes: { Regular: 130, Medium: 250, Large: 350 },
    items: [
      { name: "Double Cheese Margherita", desc: "Classic double cheese goodness" },
      { name: "Cheese & Corn", desc: "Cheese & Sweet Corn" },
      { name: "Cheese & Mushroom", desc: "Cheese & Fresh Mushroom" },
      { name: "Tandoori Pasta Pizza", desc: "Onion, Pasta & Tandoori Sauce" },
      { name: "Loaded Pizza", desc: "Tomato, Jalapeno, Mushroom" },
    ],
  },
  "Mania Range": {
    singles: [
      { name: "Soya", price: 59 },
      { name: "Onion", price: 70 },
      { name: "Capsicum", price: 70 },
      { name: "Corn", price: 70 },
      { name: "Tomato", price: 70 },
    ],
    doubles: [
      { name: "Onion & Jalapeno", price: 80 },
      { name: "Onion & Capsicum", price: 80 },
      { name: "Onion & Corn", price: 80 },
      { name: "Soya & Corn", price: 80 },
      { name: "Corn & Tomato", price: 80 },
      { name: "Jalapeno & Pineapple", price: 90 },
      { name: "Paneer & Onion", price: 100 },
      { name: "Paneer & Capsicum", price: 100 },
    ],
    comboPrices: { singles: 330, doubles: 670 },
  },
  "Simply Veg": {
    sizes: { Regular: 110, Medium: 230, Large: 320 },
    items: [
      { name: "Green Chilly Pizza", desc: "Onion, Capsicum & Green Chilly" },
      { name: "Onion & Tomato", desc: "Onion, Tomato & Makhani Sauce" },
    ],
  },
};

export const offersData = [
  {
    id: 1,
    title: "Burger Starts",
    price: "₹35",
    subtitle: "Crispy & Delicious",
    color: "from-red-600 to-orange-500",
    icon: "burger",
  },
  {
    id: 2,
    title: "Pizza Starts",
    price: "₹59",
    subtitle: "Fresh & Hot",
    color: "from-amber-600 to-yellow-500",
    icon: "pizza",
  },
  {
    id: 3,
    title: "Lava Cake",
    price: "₹99",
    subtitle: "With Ice Cream",
    color: "from-amber-800 to-amber-600",
    icon: "cake",
  },
  {
    id: 4,
    title: "Value Meals",
    price: "₹99",
    subtitle: "2 Pizzas Starting From",
    color: "from-red-700 to-red-500",
    icon: "meal",
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Menu", href: "#menu" },
  { name: "Offers", href: "#offers" },
  { name: "Franchise", href: "#franchise" },
  { name: "Contact", href: "#contact" },
];

export const contactData = {
  address: "Bhojpur Bazar, Main Market, Sunder Nagar (Dist. Mandi)",
  phones: ["97367-27000", "97368-27000"],
  franchisePhones: ["82687-00007", "80913-00000"],
  complaintPhone: "72981-02000",
  website: "www.hungerzindia.com",
  socialPage: "/hungerzindia",
  locations: [
    "Kalka", "Hamirpur", "Mahilpur", "Nangal",
    "New Shimla", "Palampur", "Sanjauli", "Solan",
    "Sundernagar", "Una"
  ],
};

export const images = {
  hero: "https://images.pexels.com/photos/4109256/pexels-photo-4109256.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  pizza: "https://images.unsplash.com/photo-1730929851365-015a0b62ae5b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwxfHx2ZWdldGFyaWFuJTIwcGl6emF8ZW58MHx8fHwxNzcxNTkwODYwfDA&ixlib=rb-4.1.0&q=85",
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGJ1cmdlcnxlbnwwfHx8fDE3NzE1OTA4NTZ8MA&ixlib=rb-4.1.0&q=85",
  lavaCake: "https://images.unsplash.com/photo-1762631176731-42672d735b85?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxsYXZhJTIwY2FrZSUyMGljZSUyMGNyZWFtfGVufDB8fHx8MTc3MTU5MDg2NXww&ixlib=rb-4.1.0&q=85",
  heroAlt: "https://images.pexels.com/photos/4109136/pexels-photo-4109136.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
};
