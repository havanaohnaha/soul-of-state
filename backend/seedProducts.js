const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
  // Traditional Art Category - Andhra Pradesh
  {
    name: "Kalamkari Painting",
    description: "Traditional hand-painted textile art from Andhra Pradesh, using natural dyes and depicting mythological scenes.",
    price: 3500,
    category: "Traditional Art",
    images: ["/images/products/kalamkari.jpg"],
    stock: 8,
    culturalSignificance: "Kalamkari is a 3000-year-old art form that uses natural dyes and depicts stories from Indian mythology.",
    origin: {
      state: "Andhra Pradesh",
      region: "Machilipatnam"
    },
    artisan: {
      name: "Venkatesh Rao",
      story: "A fifth-generation Kalamkari artist, Venkatesh has been practicing this art for 25 years, preserving the traditional techniques."
    },
    featured: true
  },
  {
    name: "Cherial Scroll Painting",
    description: "Traditional narrative scroll painting from Telangana, depicting stories from epics and folklore.",
    price: 2800,
    category: "Traditional Art",
    images: ["/images/products/cherial.jpg"],
    stock: 5,
    culturalSignificance: "Cherial scrolls are used by storytellers to narrate epics and folk tales, a tradition dating back centuries.",
    origin: {
      state: "Andhra Pradesh",
      region: "Cherial"
    },
    artisan: {
      name: "Lakshmi Narayan",
      story: "Master of Cherial art, Lakshmi has been creating scrolls for 30 years, keeping the storytelling tradition alive."
    },
    featured: false
  },
  {
    name: "Nirmal Paintings",
    description: "Traditional wooden paintings from Nirmal, known for their intricate designs and natural colors.",
    price: 4200,
    category: "Traditional Art",
    images: ["/images/products/nirmal.jpg"],
    stock: 6,
    culturalSignificance: "Nirmal paintings are known for their unique style of painting on wood, using natural colors and gold leaf.",
    origin: {
      state: "Andhra Pradesh",
      region: "Nirmal"
    },
    artisan: {
      name: "Raju Naik",
      story: "Coming from a family of Nirmal artists, Raju specializes in creating intricate designs on wooden artifacts."
    },
    featured: true
  },
  {
    name: "Tanjore Painting",
    description: "Classical South Indian painting style with rich colors, gold foil, and semi-precious stones.",
    price: 5500,
    category: "Traditional Art",
    images: ["/images/products/tanjore.jpg"],
    stock: 4,
    culturalSignificance: "Tanjore paintings are known for their rich colors, gold foil work, and depiction of Hindu deities.",
    origin: {
      state: "Andhra Pradesh",
      region: "Tirupati"
    },
    artisan: {
      name: "Srinivas Iyer",
      story: "A master of Tanjore painting, Srinivas has been creating these divine artworks for over 20 years."
    },
    featured: true
  },
  {
    name: "Kondapalli Toys",
    description: "Traditional wooden toys from Kondapalli, known for their vibrant colors and intricate carving.",
    price: 1800,
    category: "Traditional Art",
    images: ["/images/products/kondapalli.jpg"],
    stock: 15,
    culturalSignificance: "Kondapalli toys are a 400-year-old tradition, known for their lightweight wood and vibrant colors.",
    origin: {
      state: "Andhra Pradesh",
      region: "Kondapalli"
    },
    artisan: {
      name: "Venkat Rao",
      story: "A third-generation toy maker, Venkat creates these traditional toys using age-old techniques."
    },
    featured: false
  },

  // Handicrafts Category - Andhra Pradesh
  {
    name: "Bidriware Vase",
    description: "Traditional metal handicraft from Bidar, featuring intricate silver inlay work on black metal.",
    price: 4500,
    category: "Handicrafts",
    images: ["/images/products/bidriware.jpg"],
    stock: 7,
    culturalSignificance: "Bidriware is a unique metal handicraft that combines Persian and Indian artistic traditions.",
    origin: {
      state: "Andhra Pradesh",
      region: "Bidar"
    },
    artisan: {
      name: "Mohammed Ali",
      story: "A master craftsman in Bidriware, Mohammed has been creating these intricate pieces for 35 years."
    },
    featured: true
  },
  {
    name: "Etikoppaka Toys",
    description: "Traditional lacquerware toys made from wood, known for their non-toxic colors and smooth finish.",
    price: 1200,
    category: "Handicrafts",
    images: ["/images/products/etikoppaka.jpg"],
    stock: 20,
    culturalSignificance: "Etikoppaka toys are made using traditional techniques and natural dyes, safe for children.",
    origin: {
      state: "Andhra Pradesh",
      region: "Etikoppaka"
    },
    artisan: {
      name: "Ravi Kumar",
      story: "Specializing in Etikoppaka toys, Ravi uses traditional techniques passed down through generations."
    },
    featured: false
  },
  {
    name: "Nirmal Furniture",
    description: "Handcrafted wooden furniture with traditional Nirmal paintings and designs.",
    price: 8500,
    category: "Handicrafts",
    images: ["/images/products/nirmal-furniture.jpg"],
    stock: 3,
    culturalSignificance: "Nirmal furniture combines traditional painting techniques with functional wooden furniture.",
    origin: {
      state: "Andhra Pradesh",
      region: "Nirmal"
    },
    artisan: {
      name: "Prakash Rao",
      story: "A master craftsman who combines traditional Nirmal art with modern furniture design."
    },
    featured: true
  },
  {
    name: "Mangalagiri Saree",
    description: "Traditional handwoven cotton saree with distinctive designs and borders.",
    price: 2800,
    category: "Textiles",
    images: ["/images/products/mangalagiri.jpg"],
    stock: 10,
    culturalSignificance: "Mangalagiri sarees are known for their unique designs and comfortable cotton fabric.",
    origin: {
      state: "Andhra Pradesh",
      region: "Mangalagiri"
    },
    artisan: {
      name: "Lakshmi Devi",
      story: "A master weaver who has been creating Mangalagiri sarees for over 25 years."
    },
    featured: true
  },
  {
    name: "Uppada Jamdani",
    description: "Fine silk saree with intricate jamdani work, known for its lightweight and elegant designs.",
    price: 12000,
    category: "Textiles",
    images: ["/images/products/uppada.jpg"],
    stock: 5,
    culturalSignificance: "Uppada Jamdani sarees are known for their intricate designs and lightweight silk fabric.",
    origin: {
      state: "Andhra Pradesh",
      region: "Uppada"
    },
    artisan: {
      name: "Rama Rao",
      story: "A master weaver specializing in the intricate jamdani technique of Uppada sarees."
    },
    featured: true
  },
  {
    name: "Venkatagiri Saree",
    description: "Fine cotton saree with gold zari work, known for its lightweight and elegant designs.",
    price: 8500,
    category: "Textiles",
    images: ["/images/products/venkatagiri.jpg"],
    stock: 6,
    culturalSignificance: "Venkatagiri sarees are known for their fine cotton fabric and intricate zari work.",
    origin: {
      state: "Andhra Pradesh",
      region: "Venkatagiri"
    },
    artisan: {
      name: "Sundari Devi",
      story: "A master weaver who specializes in creating the delicate Venkatagiri sarees with traditional designs."
    },
    featured: false
  },
  {
    name: "Gadwal Saree",
    description: "Unique cotton-silk blend saree with pure silk border and pallu, featuring traditional designs.",
    price: 9500,
    category: "Textiles",
    images: ["/images/products/gadwal.jpg"],
    stock: 4,
    culturalSignificance: "Gadwal sarees are known for their unique cotton-silk blend and intricate border designs.",
    origin: {
      state: "Andhra Pradesh",
      region: "Gadwal"
    },
    artisan: {
      name: "Padma Rani",
      story: "Coming from a family of Gadwal weavers, Padma creates these unique sarees using traditional techniques."
    },
    featured: true
  },

  // Jewelry Category - Andhra Pradesh
  {
    name: "Temple Jewelry Set",
    description: "Traditional temple jewelry set featuring intricate designs inspired by temple architecture.",
    price: 25000,
    category: "Jewelry",
    images: ["/images/products/temple-jewelry.jpg"],
    stock: 3,
    culturalSignificance: "Temple jewelry is inspired by the intricate designs found in South Indian temples.",
    origin: {
      state: "Andhra Pradesh",
      region: "Tirupati"
    },
    artisan: {
      name: "Gopal Krishna",
      story: "A master craftsman who creates temple jewelry using traditional techniques passed down through generations."
    },
    featured: true
  },
  {
    name: "Silver Filigree Necklace",
    description: "Delicate silver filigree work necklace with traditional designs and patterns.",
    price: 8500,
    category: "Jewelry",
    images: ["/images/products/filigree.jpg"],
    stock: 5,
    culturalSignificance: "Silver filigree work is a traditional craft that requires exceptional skill and precision.",
    origin: {
      state: "Andhra Pradesh",
      region: "Karimnagar"
    },
    artisan: {
      name: "Ravi Shankar",
      story: "Specializing in silver filigree work, Ravi creates intricate jewelry pieces using traditional techniques."
    },
    featured: false
  },
  {
    name: "Pearl Jewelry Set",
    description: "Elegant jewelry set featuring freshwater pearls from the Bay of Bengal.",
    price: 15000,
    category: "Jewelry",
    images: ["/images/products/pearl-set.jpg"],
    stock: 4,
    culturalSignificance: "Pearl jewelry has been a traditional craft in coastal Andhra Pradesh for centuries.",
    origin: {
      state: "Andhra Pradesh",
      region: "Visakhapatnam"
    },
    artisan: {
      name: "Lakshmi Kanth",
      story: "A master craftsman who creates beautiful pearl jewelry using traditional techniques."
    },
    featured: true
  },
  {
    name: "Tribal Silver Jewelry",
    description: "Traditional tribal jewelry made of silver with unique designs and patterns.",
    price: 12000,
    category: "Jewelry",
    images: ["/images/products/tribal-jewelry.jpg"],
    stock: 6,
    culturalSignificance: "Tribal jewelry reflects the rich cultural heritage of Andhra Pradesh's tribal communities.",
    origin: {
      state: "Andhra Pradesh",
      region: "Araku Valley"
    },
    artisan: {
      name: "Tulasi Rao",
      story: "Coming from a tribal community, Tulasi creates traditional silver jewelry using age-old techniques."
    },
    featured: false
  },
  {
    name: "Gold Temple Earrings",
    description: "Traditional temple earrings with intricate designs and gold work.",
    price: 18000,
    category: "Jewelry",
    images: ["/images/products/temple-earrings.jpg"],
    stock: 3,
    culturalSignificance: "Temple earrings are inspired by the divine jewelry worn by deities in temples.",
    origin: {
      state: "Andhra Pradesh",
      region: "Tirupati"
    },
    artisan: {
      name: "Venkateswara Rao",
      story: "A master goldsmith who specializes in creating temple jewelry with traditional designs."
    },
    featured: true
  },

  // Home Decor Category - Andhra Pradesh
  {
    name: "Nirmal Wooden Box",
    description: "Handcrafted wooden box with traditional Nirmal paintings and designs.",
    price: 2800,
    category: "Home Decor",
    images: ["/images/products/nirmal-box.jpg"],
    stock: 8,
    culturalSignificance: "Nirmal wooden boxes are known for their intricate paintings and traditional designs.",
    origin: {
      state: "Andhra Pradesh",
      region: "Nirmal"
    },
    artisan: {
      name: "Krishna Rao",
      story: "A master craftsman who creates beautiful wooden boxes with traditional Nirmal paintings."
    },
    featured: false
  },
  {
    name: "Bidriware Decorative Plate",
    description: "Traditional Bidriware plate with intricate silver inlay work and traditional designs.",
    price: 3500,
    category: "Home Decor",
    images: ["/images/products/bidriware-plate.jpg"],
    stock: 6,
    culturalSignificance: "Bidriware is a unique metal handicraft that combines Persian and Indian artistic traditions.",
    origin: {
      state: "Andhra Pradesh",
      region: "Bidar"
    },
    artisan: {
      name: "Abdul Rahman",
      story: "A master craftsman who creates intricate Bidriware pieces using traditional techniques."
    },
    featured: true
  },
  {
    name: "Kondapalli Wall Hanging",
    description: "Traditional wooden wall hanging with Kondapalli toy designs and vibrant colors.",
    price: 2200,
    category: "Home Decor",
    images: ["/images/products/kondapalli-wall.jpg"],
    stock: 10,
    culturalSignificance: "Kondapalli wall hangings combine traditional toy-making techniques with decorative art.",
    origin: {
      state: "Andhra Pradesh",
      region: "Kondapalli"
    },
    artisan: {
      name: "Surya Prakash",
      story: "A master craftsman who creates beautiful wall hangings using traditional Kondapalli techniques."
    },
    featured: false
  },
  {
    name: "Kalamkari Wall Panel",
    description: "Traditional Kalamkari wall panel depicting mythological scenes and stories.",
    price: 4500,
    category: "Home Decor",
    images: ["/images/products/kalamkari-panel.jpg"],
    stock: 5,
    culturalSignificance: "Kalamkari wall panels bring traditional storytelling art into modern home decor.",
    origin: {
      state: "Andhra Pradesh",
      region: "Machilipatnam"
    },
    artisan: {
      name: "Radha Krishna",
      story: "A master Kalamkari artist who creates beautiful wall panels with traditional designs."
    },
    featured: true
  },
  {
    name: "Brass Temple Lamp",
    description: "Traditional brass temple lamp with intricate designs and patterns.",
    price: 3200,
    category: "Home Decor",
    images: ["/images/products/temple-lamp.jpg"],
    stock: 7,
    culturalSignificance: "Temple lamps are an integral part of traditional home decor in Andhra Pradesh.",
    origin: {
      state: "Andhra Pradesh",
      region: "Tirupati"
    },
    artisan: {
      name: "Ganesh Kumar",
      story: "A master craftsman who creates beautiful brass temple lamps using traditional techniques."
    },
    featured: true
  }
];

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB Connected');
    
    try {
      // Clear existing products
      await Product.deleteMany({});
      console.log('Cleared existing products');
      
      // Add new products
      const products = await Product.create(sampleProducts);
      console.log('Added sample products:', products.length);
      
      process.exit(0);
    } catch (err) {
      console.error('Error seeding products:', err);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  }); 