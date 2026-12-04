// ─────────────────────────────────────────────────────────────
//  PRODUCT CATALOGUE — edit names, prices (PKR), images and
//  details here. Prices are plain numbers in Pakistani Rupees.
// ─────────────────────────────────────────────────────────────

// Builds a sized Unsplash image URL from a photo id.
// Paths starting with "/" are the shop's own photos in public/images and are used as-is.
export const unsplash = (id, width = 800) =>
  id.startsWith('/') ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

// Real photos of the shop at NLI Market (public/images/shop).
export const SHOP_PHOTOS = [
  { src: '/images/shop/shop-front.jpg', alt: 'Alamgeer shop front and interior, NLI Market, Gilgit', caption: 'Our shop at NLI Market' },
  { src: '/images/shop/boutique-suits.jpg', alt: "Women's suits on display outside the boutique", caption: 'Ready-to-wear suits' },
  { src: '/images/shop/velvet-suits.jpg', alt: 'Embroidered velvet suits on mannequins', caption: 'Embroidered velvet' },
  { src: '/images/shop/fabric-shelves.jpg', alt: 'Shelves stacked with unstitched fabric in many colours', caption: 'Unstitched fabric' },
]

export const DEFAULT_SIZES = ['S', 'M', 'L', 'XL', 'XXL']

// Style categories (gender is a separate filter: men / women).
export const CATEGORIES = [
  { id: 'traditional', label: 'Traditional Wear' },
  { id: 'winter', label: 'Winter Collection' },
  { id: 'casual', label: 'Casual Wear' },
  { id: 'formal', label: 'Formal Wear' },
]

export const GENDERS = [
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
]

// Cards shown in the "Shop by Category" section on the homepage.
export const CATEGORY_CARDS = [
  {
    title: "Men's Clothing",
    subtitle: 'Kameez, jackets & more',
    image: 'photo-1734418053756-aad1c16d3558',
    to: '/products?gender=men',
  },
  {
    title: "Women's Clothing",
    subtitle: 'Dresses, kurtas & shawls',
    image: '/images/shop/boutique-suits.jpg',
    to: '/products?gender=women',
  },
  {
    title: 'Traditional Wear',
    subtitle: 'Shalwar kameez & waistcoats',
    image: 'photo-1767775498862-d4740ce574ce',
    to: '/products?category=traditional',
  },
  {
    title: 'Winter Collection',
    subtitle: 'Warm layers for mountain winters',
    image: 'photo-1546595524-63e5598501fc',
    to: '/products?category=winter',
  },
  {
    title: 'Casual Wear',
    subtitle: 'Everyday comfort, easy style',
    image: 'photo-1626557981101-aae6f84aa6ff',
    to: '/products?category=casual',
  },
  {
    title: 'Formal Wear',
    subtitle: 'Sharp suits & occasion wear',
    image: 'photo-1617137968427-85924c800a22',
    to: '/products?category=formal',
  },
]

export const products = [
  {
    id: 'womens-embroidered-velvet-suit',
    name: "Women's Embroidered Velvet Suit",
    price: 14500,
    gender: 'women',
    category: 'formal',
    image: '/images/shop/velvet-suits.jpg',
    gallery: ['/images/shop/shop-front.jpg'],
    colors: ['Olive', 'Maroon', 'Black'],
    description:
      'A rich velvet suit with delicate embroidery and a matching dupatta, from the collection on display at our shop. Warm and elegant for winter weddings and festive evenings.',
    featured: true,
    isNew: true,
  },
  {
    id: 'unstitched-fabric-suit',
    name: 'Unstitched Fabric Suit',
    price: 3500,
    gender: 'women',
    category: 'traditional',
    image: '/images/shop/fabric-shelves.jpg',
    gallery: [],
    colors: ['Maroon', 'Navy', 'Mustard', 'Pink'],
    sizes: ['3-Piece', '2-Piece'],
    description:
      'Choose from shelves of printed and embroidered unstitched fabric in every colour, ready to be tailored to your size. Visit the shop to see the full range.',
    featured: false,
    isNew: true,
  },
  {
    id: 'mens-white-shalwar-kameez',
    name: "Men's Classic Shalwar Kameez",
    price: 4500,
    gender: 'men',
    category: 'traditional',
    image: 'photo-1734418046223-567d550f457d',
    gallery: ['photo-1734418053756-aad1c16d3558', 'photo-1734418040900-e964f84e8abb'],
    colors: ['White', 'Beige', 'Sky Blue'],
    description:
      'A clean, classic shalwar kameez in breathable cotton. Straight-cut kameez with a neat collar and a relaxed shalwar, made for daily wear, Jummah and family gatherings.',
    featured: true,
    isNew: false,
  },
  {
    id: 'mens-winter-jacket',
    name: "Men's Winter Jacket",
    price: 8500,
    gender: 'men',
    category: 'winter',
    image: 'photo-1546595524-63e5598501fc',
    gallery: ['photo-1521129334744-e49785eaf335'],
    colors: ['Black', 'Olive', 'Navy'],
    description:
      'A warm, padded jacket built for cold Gilgit evenings. Wind-resistant outer shell, soft inner lining and deep pockets, with a modern fit that layers over a kameez or a sweater.',
    featured: true,
    isNew: true,
  },
  {
    id: 'mens-embroidered-waistcoat',
    name: "Men's Waistcoat",
    price: 5500,
    gender: 'men',
    category: 'traditional',
    image: 'photo-1767775498862-d4740ce574ce',
    gallery: ['photo-1774267230662-575d1f4ec1bd'],
    colors: ['Black', 'Charcoal', 'Maroon'],
    description:
      'A tailored waistcoat that lifts any shalwar kameez. Structured shoulders, a fitted cut and subtle detailing, ready for weddings, Eid and formal occasions.',
    featured: true,
    isNew: false,
  },
  {
    id: 'womens-floral-dress',
    name: "Women's Floral Dress",
    price: 6200,
    gender: 'women',
    category: 'casual',
    image: 'photo-1614098097306-c67b8020c04e',
    gallery: [],
    colors: ['Blue', 'Ivory', 'Rose'],
    description:
      'A graceful printed dress in soft fabric with a flowing silhouette. Light and comfortable for warm days, easy to dress up with a shawl or dupatta.',
    featured: true,
    isNew: false,
  },
  {
    id: 'traditional-wool-shawl',
    name: 'Traditional Shawl',
    price: 6500,
    gender: 'women',
    category: 'winter',
    image: 'photo-1759355346769-bc38a7c3e5e5',
    gallery: ['photo-1522276280767-ce4a7715cf46'],
    colors: ['Cream', 'Maroon', 'Grey'],
    sizes: ['Free Size'],
    description:
      'A soft, warm shawl with a traditional pattern and fringed edges. Wrap it over a dress or kurta for winter days and evenings out.',
    featured: true,
    isNew: true,
  },
  {
    id: 'knit-sweater',
    name: 'Knit Sweater',
    price: 3200,
    gender: 'women',
    category: 'winter',
    image: 'photo-1574201635302-388dd92a4c3f',
    gallery: ['photo-1773747310662-e7cc9e681226'],
    colors: ['Grey', 'Brown', 'Black'],
    description:
      'A cosy, chunky knit sweater with a relaxed fit. Warm without the bulk, easy to wear alone or layered under a coat or shawl.',
    featured: false,
    isNew: false,
  },
  {
    id: 'mens-casual-shirt',
    name: "Men's Casual Shirt",
    price: 2800,
    gender: 'men',
    category: 'casual',
    image: 'photo-1626557981101-aae6f84aa6ff',
    gallery: ['photo-1596755094514-f87e34085b2c'],
    colors: ['Blue Check', 'White', 'Navy'],
    description:
      'A smart-casual button-down shirt in breathable cotton. Wear it tucked in for work or loose with jeans at the weekend.',
    featured: true,
    isNew: false,
  },
  {
    id: 'mens-formal-suit',
    name: "Men's Formal Suit",
    price: 18500,
    gender: 'men',
    category: 'formal',
    image: 'photo-1617137968427-85924c800a22',
    gallery: ['photo-1617137984095-74e4e5e3613f'],
    colors: ['Navy', 'Charcoal', 'Black'],
    description:
      'A two-piece suit with a sharp, modern cut. Single-breasted jacket and matching trousers for weddings, office events and special occasions.',
    featured: true,
    isNew: false,
  },
  {
    id: 'womens-yellow-kurta-set',
    name: "Women's Kurta Set",
    price: 4800,
    gender: 'women',
    category: 'traditional',
    image: 'photo-1701252072712-e939599623f2',
    gallery: [],
    colors: ['Yellow', 'Mint', 'Peach'],
    description:
      'A bright kurta set with a matching trouser and dupatta. Comfortable for everyday wear and festive enough for Eid and mehndi.',
    featured: false,
    isNew: true,
  },
  {
    id: 'womens-formal-bridal-wear',
    name: "Women's Formal Dress",
    price: 24000,
    gender: 'women',
    category: 'formal',
    image: 'photo-1747847470930-4b672079da40',
    gallery: [],
    colors: ['Teal', 'Red', 'Gold'],
    description:
      'An elegant formal outfit with rich detailing, designed for weddings and special celebrations. Pairs beautifully with traditional jewellery.',
    featured: false,
    isNew: true,
  },
  {
    id: 'womens-grey-traditional-suit',
    name: "Women's Traditional Suit",
    price: 5200,
    gender: 'women',
    category: 'traditional',
    image: 'photo-1773439878338-c61b0fe9ed48',
    gallery: [],
    colors: ['Grey', 'Black', 'Beige'],
    description:
      'A simple, graceful three-piece suit with a contrasting scarf. A versatile everyday outfit that looks polished from morning to evening.',
    featured: false,
    isNew: false,
  },
  {
    id: 'mens-kurta',
    name: "Men's Kurta",
    price: 3500,
    gender: 'men',
    category: 'casual',
    image: 'photo-1727835523545-70ee992b5763',
    gallery: [],
    colors: ['Green', 'White', 'Mustard'],
    description:
      'A relaxed, lightweight kurta for everyday comfort. Pair it with shalwar or jeans for an easy, modern look.',
    featured: false,
    isNew: true,
  },
  {
    id: 'mens-black-suit',
    name: "Men's Black Tuxedo Suit",
    price: 21000,
    gender: 'men',
    category: 'formal',
    image: 'photo-1618886614638-80e3c103d31a',
    gallery: [],
    colors: ['Black'],
    description:
      'A classic black suit for evening events and weddings. Clean lines and a confident fit for the most important occasions.',
    featured: false,
    isNew: false,
  },
  {
    id: 'womens-winter-coat',
    name: "Women's Winter Coat",
    price: 9500,
    gender: 'women',
    category: 'winter',
    image: 'photo-1760551936951-aa0fabc550d8',
    gallery: [],
    colors: ['Camel', 'Black', 'Cream'],
    description:
      'A warm, tailored coat with a soft scarf look. Keeps you comfortable through the cold months while staying elegant.',
    featured: false,
    isNew: true,
  },
]

export const getProduct = (id) => products.find((p) => p.id === id)
export const featuredProducts = products.filter((p) => p.featured)
export const newArrivals = products.filter((p) => p.isNew)
export const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id
export const genderLabel = (id) => GENDERS.find((g) => g.id === id)?.label ?? id

export const formatPKR = (amount) => `PKR ${Number(amount).toLocaleString('en-PK')}`
