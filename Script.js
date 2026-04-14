const products = [
  {
    id: 1,
    name: "Women Embroidered Rayon Kurta Set",
    category: "Fashion",
    price: 603,
    oldPrice: 2499,
    discount: "75% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=600&q=80",
    material: "Viscose Rayon",
    type: "Kurta Set",
    size: "S, M, L, XL, XXL",
    color: "Purple / Maroon",
    pattern: "Embroidered",
    seller: "KRISKA CREATION",
    description: "Elegant embroidered rayon kurta set designed for festive wear, special occasions and comfortable daily style.",
    reviews: "Very Good",
    offer: "Special price available",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 2,
    name: "Women Floral Printed Dress",
    category: "Fashion",
    price: 899,
    oldPrice: 1999,
    discount: "55% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
    material: "Cotton Blend",
    type: "Dress",
    size: "S, M, L, XL",
    color: "Blue Floral",
    pattern: "Printed",
    seller: "Style Aura",
    description: "Comfortable floral dress with lightweight fabric and a stylish everyday fit.",
    reviews: "Good",
    offer: "Trending fashion offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 3,
    name: "Men Casual Denim Jacket",
    category: "Fashion",
    price: 1499,
    oldPrice: 2999,
    discount: "50% off",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=600&q=80",
    material: "Denim",
    type: "Jacket",
    size: "M, L, XL",
    color: "Blue",
    pattern: "Solid",
    seller: "Urban Wear",
    description: "Classic denim jacket with durable stitching and modern casual styling.",
    reviews: "Very Good",
    offer: "Limited time deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 4,
    name: "Women Stylish Handbag",
    category: "Fashion",
    price: 1799,
    oldPrice: 2999,
    discount: "40% off",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
    material: "Synthetic Leather",
    type: "Handbag",
    size: "Medium",
    color: "Brown",
    pattern: "Textured",
    seller: "Fashion Aura",
    description: "Spacious and elegant handbag with premium finish for daily and occasion wear.",
    reviews: "Very Good",
    offer: "Festive fashion offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 5,
    name: "Men White Sneakers",
    category: "Fashion",
    price: 1299,
    oldPrice: 2599,
    discount: "50% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    material: "Synthetic Upper",
    type: "Sneakers",
    size: "7, 8, 9, 10",
    color: "White",
    pattern: "Solid",
    seller: "StepGo",
    description: "Comfortable sneakers with lightweight sole and clean minimal design.",
    reviews: "Good",
    offer: "Hot style deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 6,
    name: "Smart Watch with Fitness Tracking",
    category: "Electronics",
    price: 3999,
    oldPrice: 6999,
    discount: "42% off",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    material: "Silicone Strap and Metal Frame",
    type: "Smart Watch",
    size: "42 mm",
    color: "Silver / White",
    pattern: "Modern",
    seller: "TechTime India",
    description: "Stylish smart watch with activity tracking, notifications and daily health monitoring features.",
    reviews: "Very Good",
    offer: "Bank offer available",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 7,
    name: "Wireless Headphones Over-Ear",
    category: "Electronics",
    price: 2499,
    oldPrice: 4999,
    discount: "50% off",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    material: "Leather Ear Cushions",
    type: "Over-ear Headphones",
    size: "Adjustable",
    color: "Black",
    pattern: "Solid",
    seller: "AudioZone",
    description: "Premium wireless headphones with deep bass and comfortable long-hour listening.",
    reviews: "Excellent",
    offer: "Extra ₹200 off",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 8,
    name: "Bluetooth Speaker Portable",
    category: "Electronics",
    price: 1899,
    oldPrice: 3499,
    discount: "45% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=600&q=80",
    material: "ABS Body",
    type: "Portable Speaker",
    size: "Compact",
    color: "Black",
    pattern: "Solid",
    seller: "SoundBeat",
    description: "Compact wireless speaker with punchy audio and long battery backup.",
    reviews: "Good",
    offer: "Hot electronics deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 9,
    name: "DSLR Camera for Photography",
    category: "Electronics",
    price: 45999,
    oldPrice: 52999,
    discount: "13% off",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
    material: "Metal and Polycarbonate",
    type: "Camera",
    size: "Standard",
    color: "Black",
    pattern: "Professional",
    seller: "Photo World",
    description: "Powerful DSLR camera designed for photography, travel and creative shooting.",
    reviews: "Excellent",
    offer: "Camera festival offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 10,
    name: "Laptop for Work and Study",
    category: "Electronics",
    price: 54999,
    oldPrice: 63999,
    discount: "14% off",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    material: "Aluminium Body",
    type: "Laptop",
    size: "15.6 inch",
    color: "Silver",
    pattern: "Slim",
    seller: "Digital Hub",
    description: "Fast and reliable laptop for office work, learning, streaming and multitasking.",
    reviews: "Very Good",
    offer: "No cost EMI available",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 11,
    name: "5G Smartphone Pro",
    category: "Mobiles",
    price: 22999,
    oldPrice: 28999,
    discount: "20% off",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    material: "Glass and Metal",
    type: "Smartphone",
    size: "6.7 inch",
    color: "Blue",
    pattern: "Premium",
    seller: "Mobile Planet",
    description: "Powerful 5G smartphone with smooth display, fast performance and modern design.",
    reviews: "Very Good",
    offer: "Exchange offer available",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 12,
    name: "Budget Android Smartphone",
    category: "Mobiles",
    price: 12999,
    oldPrice: 15999,
    discount: "18% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
    material: "Polycarbonate Body",
    type: "Smartphone",
    size: "6.5 inch",
    color: "Black",
    pattern: "Slim",
    seller: "SmartCell",
    description: "Affordable smartphone with good battery life and smooth everyday performance.",
    reviews: "Good",
    offer: "Special mobile price",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 13,
    name: "Fast Charging Power Bank",
    category: "Mobiles",
    price: 1299,
    oldPrice: 2199,
    discount: "40% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
    material: "ABS Plastic",
    type: "Power Bank",
    size: "10000 mAh",
    color: "Black",
    pattern: "Matte",
    seller: "ChargeMax",
    description: "Compact power bank with fast charging and reliable battery backup on the go.",
    reviews: "Good",
    offer: "Travel essential deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 14,
    name: "Wireless Mobile Earbuds",
    category: "Mobiles",
    price: 1599,
    oldPrice: 3299,
    discount: "51% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=80",
    material: "Plastic and Silicone",
    type: "Earbuds",
    size: "Compact",
    color: "White",
    pattern: "Modern",
    seller: "AirSound",
    description: "True wireless earbuds with clear sound, touch controls and charging case.",
    reviews: "Very Good",
    offer: "Top mobile accessory",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 15,
    name: "Protective Mobile Back Cover",
    category: "Mobiles",
    price: 399,
    oldPrice: 799,
    discount: "50% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=600&q=80",
    material: "Silicone",
    type: "Back Cover",
    size: "6.5 inch fit",
    color: "Transparent",
    pattern: "Clear",
    seller: "CaseCraft",
    description: "Durable transparent mobile cover with shock protection and slim grip.",
    reviews: "Good",
    offer: "Accessory combo offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 16,
    name: "Matte Finish Lipstick",
    category: "Beauty",
    price: 699,
    oldPrice: 999,
    discount: "30% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
    material: "Skin-safe Cosmetic Formula",
    type: "Lipstick",
    size: "Standard",
    color: "Rose Red",
    pattern: "Matte",
    seller: "Glow Beauty",
    description: "Smooth matte lipstick with rich color and long-lasting finish.",
    reviews: "Very Good",
    offer: "Beauty combo savings",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 17,
    name: "Hydrating Face Cream",
    category: "Beauty",
    price: 499,
    oldPrice: 899,
    discount: "44% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    material: "Dermatologically Tested Formula",
    type: "Face Cream",
    size: "100 g",
    color: "White",
    pattern: "Moisturizing",
    seller: "Pure Glow",
    description: "Daily moisturizing face cream that keeps skin soft and fresh.",
    reviews: "Good",
    offer: "Buy more save more",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 18,
    name: "Luxury Perfume Spray",
    category: "Beauty",
    price: 1499,
    oldPrice: 2499,
    discount: "40% off",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
    material: "Fragrance Blend",
    type: "Perfume",
    size: "100 ml",
    color: "Gold Bottle",
    pattern: "Luxury",
    seller: "Essenza",
    description: "Long-lasting perfume with fresh floral notes and elegant premium feel.",
    reviews: "Very Good",
    offer: "Premium beauty deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 19,
    name: "Foaming Face Wash",
    category: "Beauty",
    price: 299,
    oldPrice: 599,
    discount: "50% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=80",
    material: "Gentle Cleansing Formula",
    type: "Face Wash",
    size: "150 ml",
    color: "White and Blue",
    pattern: "Foam",
    seller: "ClearSkin",
    description: "Refreshing face wash that helps remove dirt and excess oil gently.",
    reviews: "Good",
    offer: "Daily care discount",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 20,
    name: "Professional Makeup Kit",
    category: "Beauty",
    price: 1999,
    oldPrice: 3499,
    discount: "42% off",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
    material: "Cosmetic Multi-kit",
    type: "Makeup Kit",
    size: "Large",
    color: "Multi-color",
    pattern: "Professional",
    seller: "Beauty Box",
    description: "Complete makeup kit with multiple shades for daily and occasion styling.",
    reviews: "Very Good",
    offer: "Top beauty pick",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 21,
    name: "Decorative Table Lamp",
    category: "Home",
    price: 1599,
    oldPrice: 2499,
    discount: "36% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    material: "Metal and Fabric",
    type: "Lamp",
    size: "Medium",
    color: "Gold / White",
    pattern: "Modern",
    seller: "Home Glow",
    description: "Elegant table lamp that adds warmth and style to any room.",
    reviews: "Very Good",
    offer: "Home decor savings",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 22,
    name: "Minimal Wall Clock",
    category: "Home",
    price: 999,
    oldPrice: 1699,
    discount: "41% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=600&q=80",
    material: "Plastic and Glass",
    type: "Wall Clock",
    size: "12 inch",
    color: "White",
    pattern: "Minimal",
    seller: "Decora Home",
    description: "Simple modern wall clock with clean design and easy-to-read dial.",
    reviews: "Good",
    offer: "Best for living room",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 23,
    name: "Cotton Bedsheet Set",
    category: "Home",
    price: 899,
    oldPrice: 1499,
    discount: "40% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    material: "Cotton",
    type: "Bedsheet",
    size: "Queen",
    color: "Grey",
    pattern: "Printed",
    seller: "SoftNest",
    description: "Soft cotton bedsheet set for daily comfort and easy maintenance.",
    reviews: "Good",
    offer: "Bedroom essentials deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 24,
    name: "Curtain Pair for Living Room",
    category: "Home",
    price: 1299,
    oldPrice: 2299,
    discount: "43% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    material: "Polyester Blend",
    type: "Curtains",
    size: "Long",
    color: "Beige",
    pattern: "Textured",
    seller: "Window Styles",
    description: "Stylish curtain pair that adds elegance and privacy to your room.",
    reviews: "Good",
    offer: "Decor special price",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 25,
    name: "Cushion Cover Set of 5",
    category: "Home",
    price: 699,
    oldPrice: 1199,
    discount: "41% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    material: "Cotton Blend",
    type: "Cushion Cover",
    size: "16 x 16 inch",
    color: "Multi-color",
    pattern: "Printed",
    seller: "Cozy Corner",
    description: "Decorative cushion cover set to refresh your sofa and living area.",
    reviews: "Good",
    offer: "Combo home offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 26,
    name: "Microwave Oven",
    category: "Appliances",
    price: 8499,
    oldPrice: 10999,
    discount: "22% off",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=600&q=80",
    material: "Stainless Steel and ABS",
    type: "Microwave",
    size: "20 L",
    color: "Black",
    pattern: "Modern",
    seller: "KitchenTech",
    description: "Compact microwave oven for heating, reheating and simple cooking needs.",
    reviews: "Very Good",
    offer: "Kitchen appliance offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 27,
    name: "Mixer Grinder Set",
    category: "Appliances",
    price: 3499,
    oldPrice: 4999,
    discount: "30% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
    material: "ABS and Steel",
    type: "Mixer Grinder",
    size: "3 Jar Set",
    color: "White",
    pattern: "Kitchen",
    seller: "BlendPro",
    description: "Powerful mixer grinder for chutneys, juices, spices and everyday cooking.",
    reviews: "Very Good",
    offer: "Popular kitchen pick",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 28,
    name: "Electric Kettle",
    category: "Appliances",
    price: 1499,
    oldPrice: 2499,
    discount: "40% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80",
    material: "Steel Body",
    type: "Kettle",
    size: "1.5 L",
    color: "Silver",
    pattern: "Compact",
    seller: "QuickBoil",
    description: "Fast electric kettle ideal for tea, coffee and hot water anytime.",
    reviews: "Good",
    offer: "Daily use appliance deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 29,
    name: "Air Fryer",
    category: "Appliances",
    price: 5499,
    oldPrice: 7999,
    discount: "31% off",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=600&q=80",
    material: "ABS and Non-stick Basket",
    type: "Air Fryer",
    size: "4 L",
    color: "Black",
    pattern: "Modern",
    seller: "HealthCook",
    description: "Convenient air fryer for crispy cooking with less oil and easy handling.",
    reviews: "Very Good",
    offer: "Healthy cooking special",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 30,
    name: "Vacuum Cleaner",
    category: "Appliances",
    price: 6999,
    oldPrice: 9999,
    discount: "30% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80",
    material: "Plastic and Steel",
    type: "Vacuum Cleaner",
    size: "Standard",
    color: "Red / Black",
    pattern: "Utility",
    seller: "CleanHome",
    description: "Efficient vacuum cleaner for dust removal and home cleaning support.",
    reviews: "Very Good",
    offer: "Cleaning essentials deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 31,
    name: "Teddy Bear Soft Toy",
    category: "Toys",
    price: 699,
    oldPrice: 1199,
    discount: "41% off",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80",
    material: "Soft Plush",
    type: "Soft Toy",
    size: "Medium",
    color: "Brown",
    pattern: "Cute",
    seller: "ToyLand",
    description: "Soft teddy bear toy perfect for kids, gifts and room decor.",
    reviews: "Very Good",
    offer: "Kids favorite deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 32,
    name: "Remote Control Car",
    category: "Toys",
    price: 1199,
    oldPrice: 1999,
    discount: "40% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80",
    material: "Child-safe Plastic",
    type: "Remote Car",
    size: "Medium",
    color: "Red",
    pattern: "Sport",
    seller: "Fun Wheels",
    description: "Battery remote control car with responsive steering and sporty look.",
    reviews: "Good",
    offer: "Toy festival discount",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 33,
    name: "Building Blocks Set",
    category: "Toys",
    price: 999,
    oldPrice: 1599,
    discount: "37% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80",
    material: "Plastic",
    type: "Blocks Set",
    size: "100 Pieces",
    color: "Multi-color",
    pattern: "Creative",
    seller: "Brainy Kids",
    description: "Creative building blocks set that helps improve fun and imagination.",
    reviews: "Very Good",
    offer: "Learning toy offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 34,
    name: "Doll House Play Set",
    category: "Toys",
    price: 2499,
    oldPrice: 3999,
    discount: "37% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=600&q=80",
    material: "Plastic",
    type: "Doll House",
    size: "Large",
    color: "Pink",
    pattern: "Kids Play",
    seller: "Happy Kids",
    description: "Fun doll house set with colorful details and engaging play design.",
    reviews: "Good",
    offer: "Best gift deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 35,
    name: "Wooden Puzzle Game",
    category: "Toys",
    price: 599,
    oldPrice: 999,
    discount: "40% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80",
    material: "Wood",
    type: "Puzzle",
    size: "Standard",
    color: "Natural Wood",
    pattern: "Educational",
    seller: "MindPlay",
    description: "Classic puzzle game for learning, focus and enjoyable family playtime.",
    reviews: "Good",
    offer: "Educational toy deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 36,
    name: "Football Match Ball",
    category: "Sports",
    price: 999,
    oldPrice: 1699,
    discount: "41% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=600&q=80",
    material: "PU Leather",
    type: "Football",
    size: "Size 5",
    color: "White / Black",
    pattern: "Classic",
    seller: "PlayMore",
    description: "Durable football ideal for practice sessions and friendly matches.",
    reviews: "Very Good",
    offer: "Sports season offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 37,
    name: "Cricket Bat",
    category: "Sports",
    price: 1499,
    oldPrice: 2499,
    discount: "40% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1624880357913-a8539238245b?auto=format&fit=crop&w=600&q=80",
    material: "Wood Finish",
    type: "Cricket Bat",
    size: "Full Size",
    color: "Wood Brown",
    pattern: "Sport",
    seller: "Cricket Point",
    description: "Balanced cricket bat with comfortable grip for practice and play.",
    reviews: "Good",
    offer: "Batting special deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 38,
    name: "Badminton Racket Professional",
    category: "Sports",
    price: 1299,
    oldPrice: 2199,
    discount: "41% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80",
    material: "Graphite Frame",
    type: "Badminton Racket",
    size: "Standard",
    color: "Black / Red",
    pattern: "Sport",
    seller: "Pro Sports House",
    description: "Lightweight badminton racket with strong grip and frame control.",
    reviews: "Good",
    offer: "Limited stock sports deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 39,
    name: "Yoga Mat Anti-Slip",
    category: "Sports",
    price: 799,
    oldPrice: 1499,
    discount: "46% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=600&q=80",
    material: "EVA Foam",
    type: "Yoga Mat",
    size: "183 cm x 61 cm",
    color: "Pink / Blue / Black",
    pattern: "Plain",
    seller: "Fit Lifestyle",
    description: "Comfortable anti-slip yoga mat suitable for stretching and workouts.",
    reviews: "Good",
    offer: "Fitness essentials deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 40,
    name: "Dumbbells Set",
    category: "Sports",
    price: 1999,
    oldPrice: 2999,
    discount: "33% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80",
    material: "Iron with Rubber Coating",
    type: "Dumbbells",
    size: "10 kg Set",
    color: "Black",
    pattern: "Gym",
    seller: "PowerFit",
    description: "Solid dumbbell set for home fitness, strength training and workouts.",
    reviews: "Very Good",
    offer: "Gym deal available",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 41,
    name: "Story Book for Kids",
    category: "Books",
    price: 399,
    oldPrice: 699,
    discount: "43% off",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    material: "Paper",
    type: "Story Book",
    size: "Paperback",
    color: "Multi-color Cover",
    pattern: "Illustrated",
    seller: "Book Corner",
    description: "Interesting story book for kids with engaging content and colorful pages.",
    reviews: "Very Good",
    offer: "Reading special price",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 42,
    name: "Programming Guide Book",
    category: "Books",
    price: 699,
    oldPrice: 1099,
    discount: "36% off",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",
    material: "Paper",
    type: "Programming Book",
    size: "Paperback",
    color: "Blue Cover",
    pattern: "Educational",
    seller: "LearnFast",
    description: "Helpful programming guide for students and beginners learning coding concepts.",
    reviews: "Excellent",
    offer: "Top educational pick",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 43,
    name: "Notebook Set",
    category: "Books",
    price: 299,
    oldPrice: 499,
    discount: "40% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?auto=format&fit=crop&w=600&q=80",
    material: "Paper",
    type: "Notebook",
    size: "A5 Set",
    color: "Mixed",
    pattern: "Minimal",
    seller: "WriteWell",
    description: "Useful notebook set for school, office work and daily writing needs.",
    reviews: "Good",
    offer: "Stationery combo deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 44,
    name: "Hardcover Journal",
    category: "Books",
    price: 499,
    oldPrice: 899,
    discount: "44% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
    material: "Premium Paper",
    type: "Journal",
    size: "Medium",
    color: "Brown",
    pattern: "Classic",
    seller: "Paper Nest",
    description: "Premium hardcover journal for planning, writing and personal notes.",
    reviews: "Very Good",
    offer: "Writers choice deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 45,
    name: "Desk Calendar Planner",
    category: "Books",
    price: 249,
    oldPrice: 499,
    discount: "50% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=600&q=80",
    material: "Printed Paper",
    type: "Planner",
    size: "Desk Size",
    color: "White",
    pattern: "Organized",
    seller: "PlanIt",
    description: "Desk planner calendar to manage dates, goals and daily schedules easily.",
    reviews: "Good",
    offer: "Office stationery offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 46,
    name: "Office Chair Ergonomic",
    category: "Furniture",
    price: 4999,
    oldPrice: 8999,
    discount: "44% off",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=600&q=80",
    material: "Metal Frame and Cushion",
    type: "Office Chair",
    size: "Adjustable Height",
    color: "Black",
    pattern: "Modern",
    seller: "Office Comfort",
    description: "Ergonomic office chair with back support and premium seating comfort.",
    reviews: "Very Good",
    offer: "Special furniture price",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 47,
    name: "Modern Sofa Set",
    category: "Furniture",
    price: 25999,
    oldPrice: 34999,
    discount: "26% off",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    material: "Wood and Fabric",
    type: "Sofa",
    size: "3-Seater",
    color: "Grey",
    pattern: "Modern",
    seller: "Living Style",
    description: "Spacious modern sofa set designed for living room comfort and elegance.",
    reviews: "Very Good",
    offer: "Living room furniture offer",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 48,
    name: "Wooden Study Table",
    category: "Furniture",
    price: 6999,
    oldPrice: 9999,
    discount: "30% off",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80",
    material: "Engineered Wood",
    type: "Study Table",
    size: "Medium",
    color: "Walnut Brown",
    pattern: "Minimal",
    seller: "StudySpace",
    description: "Functional study table with clean design for learning and office use.",
    reviews: "Good",
    offer: "Student furniture deal",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 49,
    name: "Bedroom Side Table",
    category: "Furniture",
    price: 2499,
    oldPrice: 3999,
    discount: "38% off",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    material: "Wood",
    type: "Side Table",
    size: "Compact",
    color: "Brown",
    pattern: "Classic",
    seller: "HomeWood",
    description: "Compact bedside table with useful storage and a neat elegant look.",
    reviews: "Good",
    offer: "Bedroom furniture savings",
    fulfilled: "Fulfilled by ShopEasy"
  },
  {
    id: 50,
    name: "Bookshelf Storage Rack",
    category: "Furniture",
    price: 5499,
    oldPrice: 7999,
    discount: "31% off",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
    material: "Engineered Wood",
    type: "Bookshelf",
    size: "Large",
    color: "Brown",
    pattern: "Modern",
    seller: "Space Saver",
    description: "Stylish storage rack for books, decor and organized home interiors.",
    reviews: "Very Good",
    offer: "Storage special offer",
    fulfilled: "Fulfilled by ShopEasy"
  }
];

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");
const sectionTitle = document.getElementById("sectionTitle");

let selectedCategory = "all";
let toastTimeout = null;

/* =========================
   USER MANAGEMENT
========================= */
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser")) || null;
}

function setCurrentUser(user) {
  localStorage.setItem("currentUser", JSON.stringify(user));
}

function logoutUser() {
  localStorage.removeItem("currentUser");
}

function getUserStorageKey(type) {
  const currentUser = getCurrentUser();
  if (!currentUser || !currentUser.email) return null;
  return `${type}_${currentUser.email.toLowerCase()}`;
}

/* =========================
   HELPERS
========================= */
function scrollToProducts() {
  const section = document.getElementById("productsSection");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");

  if (!toast || !toastMessage) {
    alert(message);
    return;
  }

  toastMessage.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2200);
}

function viewProduct(productId) {
  window.location.href = `product.html?id=${productId}`;
}

/* =========================
   USER-WISE CART/WISHLIST
========================= */
function getCart() {
  const key = getUserStorageKey("cart");
  if (!key) return [];
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveCart(cart) {
  const key = getUserStorageKey("cart");
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(cart));
}

function getWishlist() {
  const key = getUserStorageKey("wishlist");
  if (!key) return [];
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveWishlist(wishlist) {
  const key = getUserStorageKey("wishlist");
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(wishlist));
}

/* =========================
   CART / WISHLIST ACTIONS
========================= */
function addToCart(productId) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    showToast("Please login first");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
    return;
  }

  const cart = getCart();
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  showToast("Product added to cart");
}

function addToWishlist(productId) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    showToast("Please login first");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
    return;
  }

  const wishlist = getWishlist();
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const exists = wishlist.find((item) => item.id === productId);

  if (!exists) {
    wishlist.push(product);
    saveWishlist(wishlist);
    showToast("Product added to wishlist");
  } else {
    showToast("Product already in wishlist");
  }
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  renderCartPage();
  renderCheckoutSummary();
  showToast("Product removed from cart");
}

/* =========================
   PRODUCT CARDS
========================= */
function displayProducts(productList, target = productContainer) {
  if (!target) return;

  target.innerHTML = "";

  if (productList.length === 0) {
    target.innerHTML = `<div class="no-products">No products found.</div>`;
    return;
  }

  productList.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-click-area" onclick="viewProduct(${product.id})">
        <div class="product-image-wrap">
          <img
            src="${product.image}"
            alt="${product.name}"
            class="product-image"
            loading="lazy"
            decoding="async"
            onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'"
          >
          <div class="product-rating-badge">${product.rating} ★</div>
        </div>

        <h3>${product.name}</h3>
        <p class="product-category">${product.category}</p>

        <div class="price-row">
          <span class="product-price">₹${product.price}</span>
          <span class="old-price">₹${product.oldPrice}</span>
        </div>

        <div class="offer-text">${product.offer}</div>
      </div>
    `;

    target.appendChild(card);
  });
}

function filterProducts() {
  if (!searchInput) return;

  const searchText = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  if (sectionTitle) {
    sectionTitle.textContent =
      selectedCategory === "all" ? "Suggested For You" : `${selectedCategory} Products`;
  }

  displayProducts(filteredProducts);
}

/* =========================
   PRODUCT DETAILS PAGE
========================= */
function changeMainImage(src, element) {
  const main = document.getElementById("mainProductImage");
  if (main) main.src = src;

  document.querySelectorAll(".thumb-list img").forEach((img) => {
    img.classList.remove("active-thumb");
  });

  if (element) {
    element.classList.add("active-thumb");
  }
}

function shareProduct() {
  if (navigator.share) {
    navigator.share({
      title: document.title,
      text: "Check this product",
      url: window.location.href
    }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href);
    showToast("Product link copied");
  } else {
    showToast("Share not supported");
  }
}

function renderProductDetails() {
  const productDetails = document.getElementById("productDetails");
  if (!productDetails) return;

  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id"));
  const product = products.find((item) => item.id === productId);

  if (!product) {
    productDetails.innerHTML = `<div class="no-products">Product not found.</div>`;
    return;
  }

  const gallery = product.gallery && product.gallery.length
    ? product.gallery
    : [product.image];

  productDetails.innerHTML = `
    <div class="details-layout">
      <div class="left-gallery">
        <div class="gallery-box">
          <div class="thumb-list">
            ${gallery.map((img, index) => `
              <img
                src="${img}"
                alt="${product.name}"
                loading="lazy"
                decoding="async"
                class="${index === 0 ? "active-thumb" : ""}"
                onclick="changeMainImage('${img.replace(/'/g, "\\'")}', this)"
              >
            `).join("")}
          </div>

          <div>
            <div class="main-image-box">
              <img
                id="mainProductImage"
                src="${gallery[0]}"
                alt="${product.name}"
                loading="eager"
                decoding="async"
                onerror="this.src='https://via.placeholder.com/600x600?text=No+Image'"
              >
              <div class="floating-icon">
                <button onclick="addToWishlist(${product.id})">♡</button>
                <button onclick="shareProduct()">↗</button>
              </div>
            </div>
          </div>
        </div>

        <div class="left-action-bar">
          <button class="buy-cart" onclick="addToCart(${product.id})">Add to Cart</button>
          <button class="buy-wishlist" onclick="addToWishlist(${product.id})">Wishlist</button>
        </div>
      </div>

      <div class="right-info">
        <div class="details-card">
          <div class="product-brand-line">Brand Special • ${product.fulfilled}</div>
          <h1 class="details-title">${product.name}</h1>
          <div class="details-sub">${product.type}</div>

          <div class="rating-row">
            <span class="rating-pill">${product.rating} ★</span>
            <span class="rating-label">${product.reviews} • based on verified buyers</span>
          </div>

          <div class="price-block">
            <span class="big-price">₹${product.price}</span>
            <span class="strike-price">₹${product.oldPrice}</span>
            <span class="discount-tag">${product.discount}</span>
          </div>

          <div class="special-offer">${product.offer}</div>

          <div class="seller-box">
            <h4>Seller Details</h4>
            <p><strong>${product.seller}</strong></p>
            <p>${product.fulfilled}</p>
            <p>Trusted seller with good service and quality assurance.</p>
          </div>
        </div>

        <div class="details-card">
          <div class="icon-service-row">
            <div class="service-box">
              <div class="icon">↩️</div>
              <p>10-Day Return</p>
            </div>
            <div class="service-box">
              <div class="icon">💵</div>
              <p>Cash on Delivery</p>
            </div>
            <div class="service-box">
              <div class="icon">🛡️</div>
              <p>Assured Quality</p>
            </div>
          </div>
        </div>

        <div class="info-section">
          <h3>Product Highlights</h3>
          <div class="highlights-grid">
            <strong>Material</strong><span>${product.material}</span>
            <strong>Pattern</strong><span>${product.pattern}</span>
            <strong>Type</strong><span>${product.type}</span>
            <strong>Size</strong><span>${product.size}</span>
            <strong>Color</strong><span>${product.color}</span>
            <strong>Category</strong><span>${product.category}</span>
          </div>
        </div>

        <div class="info-section">
          <h3>All Details</h3>
          <div class="highlights-grid">
            <strong>Description</strong><span>${product.description}</span>
            <strong>Suitable For</strong><span>Daily wear, gifting, personal use and special occasions</span>
            <strong>Delivery</strong><span>Fast delivery available in selected locations</span>
            <strong>Warranty</strong><span>As per seller terms</span>
          </div>
        </div>

        <div class="info-section">
          <h3>Ratings and Reviews</h3>
          <div class="review-box">
            <div class="review-score">${product.rating} ★</div>
            <div class="review-status">${product.reviews}</div>
            <div class="review-note">based on 1,394 ratings by verified buyers</div>
          </div>

          <div class="review-images">
            ${gallery.slice(0, 4).map((img) => `
              <img
                src="${img}"
                alt="${product.name}"
                loading="lazy"
                decoding="async"
                onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'"
              >
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  renderRelatedProducts(productId, product.category);
}

function renderRelatedProducts(productId, category) {
  const relatedProducts = document.getElementById("relatedProducts");
  if (!relatedProducts) return;

  const related = products.filter(
    (item) => item.id !== productId && item.category === category
  );

  if (related.length > 0) {
    displayProducts(related.slice(0, 4), relatedProducts);
  } else {
    displayProducts(
      products.filter((item) => item.id !== productId).slice(0, 4),
      relatedProducts
    );
  }
}

/* =========================
   WISHLIST PAGE
========================= */
function renderWishlistPage() {
  const wishlistItems = document.getElementById("wishlistItems");
  if (!wishlistItems) return;

  const currentUser = getCurrentUser();

  if (!currentUser) {
    wishlistItems.innerHTML = `<div class="no-products">Please login to view your wishlist.</div>`;
    return;
  }

  const wishlist = getWishlist();

  if (wishlist.length === 0) {
    wishlistItems.innerHTML = `<div class="no-products">Wishlist is empty.</div>`;
    return;
  }

  displayProducts(wishlist, wishlistItems);
}

/* =========================
   CART PAGE
========================= */
function renderCartPage() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartItems || !cartTotal) return;

  const currentUser = getCurrentUser();

  if (!currentUser) {
    cartItems.innerHTML = `<div class="no-products">Please login to view your cart.</div>`;
    cartTotal.textContent = "0";
    return;
  }

  const cart = getCart();
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="no-products">Cart is empty.</div>`;
    cartTotal.textContent = "0";
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    const card = document.createElement("div");
    card.className = "cart-card";

    card.innerHTML = `
      <img
        src="${item.image}"
        alt="${item.name}"
        class="cart-image"
        loading="lazy"
        decoding="async"
        onerror="this.src='https://via.placeholder.com/300x300?text=No+Image'"
      >
      <div class="cart-info">
        <h3>${item.name}</h3>
        <p>${item.category}</p>
        <p><strong>₹${item.price}</strong></p>
        <p>Quantity: ${item.quantity}</p>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;

    cartItems.appendChild(card);
  });

  cartTotal.textContent = total;
}

/* =========================
   CHECKOUT
========================= */
function handleCheckoutButton() {
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (!checkoutBtn) return;

  checkoutBtn.addEventListener("click", () => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      showToast("Please login first");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1000);
      return;
    }

    const cart = getCart();

    if (cart.length === 0) {
      showToast("Your cart is empty.");
      return;
    }

    window.location.href = "checkout.html";
  });
}

function renderCheckoutSummary() {
  const checkoutItemCount = document.getElementById("checkoutItemCount");
  const checkoutTotal = document.getElementById("checkoutTotal");

  if (!checkoutItemCount || !checkoutTotal) return;

  const currentUser = getCurrentUser();

  if (!currentUser) {
    checkoutItemCount.textContent = "0";
    checkoutTotal.textContent = "0";
    return;
  }

  const cart = getCart();
  let totalItems = 0;
  let totalAmount = 0;

  cart.forEach((item) => {
    totalItems += item.quantity;
    totalAmount += item.price * item.quantity;
  });

  checkoutItemCount.textContent = totalItems;
  checkoutTotal.textContent = totalAmount;
}

function handleCheckoutForm() {
  const checkoutForm = document.getElementById("checkoutForm");
  if (!checkoutForm) return;

  checkoutForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const currentUser = getCurrentUser();

    if (!currentUser) {
      showToast("Please login first");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1000);
      return;
    }

    const cart = getCart();

    if (cart.length === 0) {
      showToast("Your cart is empty.");
      return;
    }

    saveCart([]);
    showToast("Order placed successfully!");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1800);
  });
}

/* =========================
   AUTH
========================= */
function handleRegisterForm() {
  const registerForm = document.getElementById("registerForm");
  if (!registerForm) return;

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value.trim();

    if (!name || !email || !password) {
      showToast("Please fill all fields");
      return;
    }

    const users = getUsers();
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      showToast("User already exists with this email");
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);

    showToast("Registration successful");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  });
}

function handleLoginForm() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email || !password) {
      showToast("Please enter email and password");
      return;
    }

    const users = getUsers();
    const matchedUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (!matchedUser) {
      showToast("Invalid email or password");
      return;
    }

    setCurrentUser({
      name: matchedUser.name,
      email: matchedUser.email
    });

    showToast("Login successful");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1200);
  });
}

function updateHeaderUserUI() {
  const headerRight = document.querySelector(".header-right");
  if (!headerRight) return;

  const currentUser = getCurrentUser();
  const loginLink = headerRight.querySelector('a[href="login.html"]');
  const registerLink = headerRight.querySelector('a[href="register.html"]');

  if (currentUser) {
    if (loginLink) {
      loginLink.textContent = currentUser.name;
      loginLink.removeAttribute("href");
      loginLink.style.cursor = "default";
    }

    if (registerLink) {
      registerLink.textContent = "Logout";
      registerLink.href = "#";
      registerLink.onclick = function (e) {
        e.preventDefault();
        logoutUser();
        showToast("Logged out successfully");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1000);
      };
    }
  }
}

/* =========================
   INIT
========================= */
document.addEventListener("DOMContentLoaded", () => {
  if (productContainer) {
    displayProducts(products);
  }

  renderProductDetails();
  renderWishlistPage();
  renderCartPage();
  renderCheckoutSummary();
  handleCheckoutButton();
  handleCheckoutForm();
  handleLoginForm();
  handleRegisterForm();
  updateHeaderUserUI();

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      categoryButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      selectedCategory = button.dataset.category;
      filterProducts();
    });
  });
});