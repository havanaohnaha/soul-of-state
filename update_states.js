const fs = require('fs');
const path = require('path');

// Directory containing state files
const statesDir = path.join(__dirname, 'states');

// Read the template file
const templateContent = fs.readFileSync(path.join(statesDir, 'template.html'), 'utf8');

// State-specific content
const stateContent = {
    'andhra-pradesh': {
        description: 'Discover the rich cultural heritage of Andhra Pradesh, from its famous Kalamkari textiles to unique handicrafts.',
        categories: {
            textiles: {
                description: 'Experience the exquisite Kalamkari art and handloom traditions of Andhra Pradesh.',
                products: [
                    { title: 'Kalamkari Saree', price: '₹8,999', description: 'Hand-painted Kalamkari saree with natural dyes', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Mangalagiri Cotton', price: '₹2,499', description: 'Pure cotton saree with traditional Nizam border', image: 'saree2.jpg', badge: 'New Arrival' },
                    { title: 'Uppada Silk', price: '₹12,999', description: 'Handwoven Uppada silk saree with intricate designs', image: 'saree3.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Andhra Pradesh, including Bidriware and Etikoppaka toys.',
                products: [
                    { title: 'Bidriware Art', price: '₹3,999', description: 'Traditional metal inlay work from Bidar', image: 'bidri1.jpg', badge: 'Best Seller' },
                    { title: 'Etikoppaka Toys', price: '₹999', description: 'Handcrafted wooden toys with natural dyes', image: 'toy1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'arunachal-pradesh': {
        description: 'Experience the unique tribal crafts and traditional products of Arunachal Pradesh.',
        categories: {
            handicrafts: {
                description: 'Discover the rich tribal handicrafts of Arunachal Pradesh.',
                products: [
                    { title: 'Tribal Weaving', price: '₹4,999', description: 'Traditional tribal handwoven textile', image: 'weave1.jpg', badge: 'Best Seller' },
                    { title: 'Bamboo Craft', price: '₹1,499', description: 'Handcrafted bamboo artifacts', image: 'bamboo1.jpg', badge: 'New Arrival' }
                ]
            },
            jewelry: {
                description: 'Explore the unique tribal jewelry of Arunachal Pradesh.',
                products: [
                    { title: 'Tribal Necklace', price: '₹2,999', description: 'Traditional tribal bead necklace', image: 'necklace1.jpg', badge: 'Best Seller' },
                    { title: 'Bamboo Earrings', price: '₹799', description: 'Handcrafted bamboo earrings', image: 'earring1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'assam': {
        description: 'Discover the rich heritage of Assam through its traditional silk, handicrafts, and tea.',
        categories: {
            textiles: {
                description: 'Experience the world-famous Muga and Pat silk of Assam.',
                products: [
                    { title: 'Muga Silk Saree', price: '₹25,999', description: 'Pure Muga silk saree with traditional motifs', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Pat Silk Saree', price: '₹15,999', description: 'Handwoven Pat silk saree', image: 'saree2.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Savor the unique preserved foods of Assam.',
                products: [
                    { title: 'Assam Tea', price: '₹499', description: 'Premium Assam tea leaves', image: 'tea1.jpg', badge: 'Best Seller' },
                    { title: 'Bamboo Shoot Pickle', price: '₹299', description: 'Traditional bamboo shoot pickle', image: 'pickle1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'bihar': {
        description: 'Explore the traditional crafts and products of Bihar, from Madhubani paintings to unique handicrafts.',
        categories: {
            paintings: {
                description: 'Discover the famous Madhubani paintings of Bihar.',
                products: [
                    { title: 'Madhubani Painting', price: '₹5,999', description: 'Traditional Madhubani art on handmade paper', image: 'painting1.jpg', badge: 'Best Seller' },
                    { title: 'Folk Art Canvas', price: '₹3,999', description: 'Contemporary folk art painting', image: 'painting2.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Bihar.',
                products: [
                    { title: 'Sikki Grass Craft', price: '₹1,999', description: 'Handcrafted Sikki grass items', image: 'sikki1.jpg', badge: 'Best Seller' },
                    { title: 'Stone Carving', price: '₹4,999', description: 'Traditional stone carved artifacts', image: 'stone1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'chhattisgarh': {
        description: 'Experience the rich tribal heritage of Chhattisgarh through its unique crafts and products.',
        categories: {
            handicrafts: {
                description: 'Discover the unique tribal handicrafts of Chhattisgarh.',
                products: [
                    { title: 'Tribal Bell Metal', price: '₹3,999', description: 'Handcrafted bell metal artifacts', image: 'metal1.jpg', badge: 'Best Seller' },
                    { title: 'Bamboo Craft', price: '₹1,499', description: 'Traditional bamboo handicrafts', image: 'bamboo1.jpg', badge: 'New Arrival' }
                ]
            },
            textiles: {
                description: 'Explore the traditional textiles of Chhattisgarh.',
                products: [
                    { title: 'Tribal Weaving', price: '₹2,999', description: 'Handwoven tribal textile', image: 'weave1.jpg', badge: 'Best Seller' },
                    { title: 'Traditional Saree', price: '₹3,499', description: 'Handcrafted traditional saree', image: 'saree1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'goa': {
        description: 'Experience the unique blend of Portuguese and Indian influences in Goa\'s traditional products and crafts.',
        categories: {
            handicrafts: {
                description: 'Explore Goa\'s unique handicrafts, including shell crafts and bamboo products.',
                products: [
                    { title: 'Shell Craft', price: '₹1,999', description: 'Handcrafted shell art pieces', image: 'shell1.jpg', badge: 'Best Seller' },
                    { title: 'Bamboo Craft', price: '₹999', description: 'Traditional bamboo handicrafts', image: 'bamboo1.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Taste the unique preserved foods of Goa.',
                products: [
                    { title: 'Goan Fish Pickle', price: '₹399', description: 'Traditional Goan style fish pickle', image: 'pickle1.jpg', badge: 'Best Seller' },
                    { title: 'Goan Prawn Balchao', price: '₹499', description: 'Traditional Goan prawn preserve', image: 'balchao1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'gujarat': {
        description: 'Discover the vibrant crafts and textiles of Gujarat, from Bandhani to Patola.',
        categories: {
            textiles: {
                description: 'Experience the famous Bandhani and Patola textiles of Gujarat.',
                products: [
                    { title: 'Patola Saree', price: '₹45,999', description: 'Handwoven Patola silk saree', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Bandhani Dupatta', price: '₹3,999', description: 'Traditional Bandhani tie-dye dupatta', image: 'dupatta1.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Gujarat.',
                products: [
                    { title: 'Kutch Embroidery', price: '₹4,999', description: 'Hand-embroidered Kutch work', image: 'embroidery1.jpg', badge: 'Best Seller' },
                    { title: 'Brass Craft', price: '₹2,999', description: 'Traditional brass artifacts', image: 'brass1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'haryana': {
        description: 'Experience the traditional crafts and products of Haryana.',
        categories: {
            textiles: {
                description: 'Discover the traditional textiles of Haryana.',
                products: [
                    { title: 'Phulkari Dupatta', price: '₹5,999', description: 'Hand-embroidered Phulkari work', image: 'dupatta1.jpg', badge: 'Best Seller' },
                    { title: 'Traditional Saree', price: '₹3,999', description: 'Handwoven traditional saree', image: 'saree1.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Haryana.',
                products: [
                    { title: 'Terracotta Craft', price: '₹1,999', description: 'Handcrafted terracotta items', image: 'terracotta1.jpg', badge: 'Best Seller' },
                    { title: 'Wood Craft', price: '₹2,999', description: 'Traditional wood carved artifacts', image: 'wood1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'himachal-pradesh': {
        description: 'Discover the unique crafts and products of Himachal Pradesh.',
        categories: {
            handicrafts: {
                description: 'Explore the traditional handicrafts of Himachal Pradesh.',
                products: [
                    { title: 'Kullu Shawl', price: '₹4,999', description: 'Handwoven Kullu shawl', image: 'shawl1.jpg', badge: 'Best Seller' },
                    { title: 'Chamba Rumal', price: '₹3,999', description: 'Traditional Chamba embroidery', image: 'rumal1.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Taste the unique preserved foods of Himachal Pradesh.',
                products: [
                    { title: 'Honey', price: '₹599', description: 'Pure Himalayan honey', image: 'honey1.jpg', badge: 'Best Seller' },
                    { title: 'Dry Fruits', price: '₹899', description: 'Premium dry fruits collection', image: 'dryfruits1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'jammu-kashmir': {
        description: 'Experience the exquisite crafts and products of Jammu & Kashmir.',
        categories: {
            handicrafts: {
                description: 'Discover the famous handicrafts of Jammu & Kashmir.',
                products: [
                    { title: 'Pashmina Shawl', price: '₹25,999', description: 'Pure Pashmina shawl', image: 'shawl1.jpg', badge: 'Best Seller' },
                    { title: 'Paper Mache', price: '₹2,999', description: 'Traditional paper mache craft', image: 'paper1.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Savor the unique preserved foods of Jammu & Kashmir.',
                products: [
                    { title: 'Saffron', price: '₹1,999', description: 'Pure Kashmiri saffron', image: 'saffron1.jpg', badge: 'Best Seller' },
                    { title: 'Dry Fruits', price: '₹1,499', description: 'Premium dry fruits collection', image: 'dryfruits1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'jharkhand': {
        description: 'Explore the rich tribal heritage of Jharkhand through its unique crafts.',
        categories: {
            handicrafts: {
                description: 'Discover the unique tribal handicrafts of Jharkhand.',
                products: [
                    { title: 'Tribal Painting', price: '₹2,999', description: 'Traditional tribal art', image: 'painting1.jpg', badge: 'Best Seller' },
                    { title: 'Bamboo Craft', price: '₹1,499', description: 'Handcrafted bamboo items', image: 'bamboo1.jpg', badge: 'New Arrival' }
                ]
            },
            jewelry: {
                description: 'Explore the unique tribal jewelry of Jharkhand.',
                products: [
                    { title: 'Tribal Necklace', price: '₹1,999', description: 'Traditional tribal jewelry', image: 'necklace1.jpg', badge: 'Best Seller' },
                    { title: 'Bead Work', price: '₹999', description: 'Handcrafted bead jewelry', image: 'bead1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'karnataka': {
        description: 'Discover the rich heritage of Karnataka through its traditional crafts and products.',
        categories: {
            textiles: {
                description: 'Experience the famous Mysore silk and Ilkal sarees.',
                products: [
                    { title: 'Mysore Silk Saree', price: '₹15,999', description: 'Pure Mysore silk saree', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Ilkal Saree', price: '₹4,999', description: 'Traditional Ilkal handloom', image: 'saree2.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Karnataka.',
                products: [
                    { title: 'Sandalwood Craft', price: '₹3,999', description: 'Handcrafted sandalwood items', image: 'sandal1.jpg', badge: 'Best Seller' },
                    { title: 'Bidriware', price: '₹2,999', description: 'Traditional metal inlay work', image: 'bidri1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'kerala': {
        description: 'Experience the rich heritage of Kerala through its traditional products.',
        categories: {
            textiles: {
                description: 'Discover the unique handloom traditions of Kerala.',
                products: [
                    { title: 'Kasavu Saree', price: '₹12,999', description: 'Traditional Kerala gold-bordered saree', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Mundu', price: '₹2,499', description: 'Traditional Kerala dhoti', image: 'mundu1.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Savor the authentic flavors of Kerala.',
                products: [
                    { title: 'Kerala Banana Chips', price: '₹299', description: 'Traditional banana chips', image: 'chips1.jpg', badge: 'Best Seller' },
                    { title: 'Kerala Pickle', price: '₹199', description: 'Traditional Kerala pickle', image: 'pickle1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'madhya-pradesh': {
        description: 'Explore the rich crafts and products of Madhya Pradesh.',
        categories: {
            handicrafts: {
                description: 'Discover the unique handicrafts of Madhya Pradesh.',
                products: [
                    { title: 'Chanderi Saree', price: '₹8,999', description: 'Handwoven Chanderi silk', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Maheshwari Saree', price: '₹6,999', description: 'Traditional Maheshwari handloom', image: 'saree2.jpg', badge: 'New Arrival' }
                ]
            },
            paintings: {
                description: 'Explore the traditional paintings of Madhya Pradesh.',
                products: [
                    { title: 'Gond Painting', price: '₹3,999', description: 'Traditional Gond tribal art', image: 'painting1.jpg', badge: 'Best Seller' },
                    { title: 'Bhili Art', price: '₹2,999', description: 'Traditional Bhili painting', image: 'painting2.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'maharashtra': {
        description: 'Discover the rich heritage of Maharashtra through its traditional products.',
        categories: {
            textiles: {
                description: 'Experience the famous Paithani and Narayan Peth sarees.',
                products: [
                    { title: 'Paithani Saree', price: '₹35,999', description: 'Handwoven Paithani silk', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Narayan Peth', price: '₹4,999', description: 'Traditional Narayan Peth saree', image: 'saree2.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Maharashtra.',
                products: [
                    { title: 'Warli Painting', price: '₹2,999', description: 'Traditional Warli art', image: 'painting1.jpg', badge: 'Best Seller' },
                    { title: 'Kolhapuri Chappal', price: '₹1,999', description: 'Handcrafted leather footwear', image: 'chappal1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'manipur': {
        description: 'Experience the unique crafts and products of Manipur.',
        categories: {
            textiles: {
                description: 'Discover the traditional textiles of Manipur.',
                products: [
                    { title: 'Manipuri Saree', price: '₹5,999', description: 'Traditional Manipuri handloom', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Phanek', price: '₹3,999', description: 'Traditional Manipuri wrap', image: 'phanek1.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Manipur.',
                products: [
                    { title: 'Bamboo Craft', price: '₹1,999', description: 'Handcrafted bamboo items', image: 'bamboo1.jpg', badge: 'Best Seller' },
                    { title: 'Cane Craft', price: '₹2,499', description: 'Traditional cane work', image: 'cane1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'meghalaya': {
        description: 'Discover the unique crafts and products of Meghalaya.',
        categories: {
            handicrafts: {
                description: 'Explore the traditional handicrafts of Meghalaya.',
                products: [
                    { title: 'Bamboo Craft', price: '₹1,999', description: 'Handcrafted bamboo items', image: 'bamboo1.jpg', badge: 'Best Seller' },
                    { title: 'Cane Craft', price: '₹2,499', description: 'Traditional cane work', image: 'cane1.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Taste the unique preserved foods of Meghalaya.',
                products: [
                    { title: 'Honey', price: '₹599', description: 'Pure forest honey', image: 'honey1.jpg', badge: 'Best Seller' },
                    { title: 'Bamboo Shoot', price: '₹299', description: 'Traditional bamboo shoot pickle', image: 'bamboo1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'mizoram': {
        description: 'Experience the unique crafts and products of Mizoram.',
        categories: {
            handicrafts: {
                description: 'Discover the traditional handicrafts of Mizoram.',
                products: [
                    { title: 'Bamboo Craft', price: '₹1,999', description: 'Handcrafted bamboo items', image: 'bamboo1.jpg', badge: 'Best Seller' },
                    { title: 'Cane Craft', price: '₹2,499', description: 'Traditional cane work', image: 'cane1.jpg', badge: 'New Arrival' }
                ]
            },
            textiles: {
                description: 'Explore the traditional textiles of Mizoram.',
                products: [
                    { title: 'Puan', price: '₹3,999', description: 'Traditional Mizo wrap', image: 'puan1.jpg', badge: 'Best Seller' },
                    { title: 'Traditional Shawl', price: '₹2,999', description: 'Handwoven Mizo shawl', image: 'shawl1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'nagaland': {
        description: 'Discover the unique crafts and products of Nagaland.',
        categories: {
            handicrafts: {
                description: 'Explore the traditional handicrafts of Nagaland.',
                products: [
                    { title: 'Bamboo Craft', price: '₹1,999', description: 'Handcrafted bamboo items', image: 'bamboo1.jpg', badge: 'Best Seller' },
                    { title: 'Wood Craft', price: '₹2,499', description: 'Traditional wood carving', image: 'wood1.jpg', badge: 'New Arrival' }
                ]
            },
            textiles: {
                description: 'Discover the traditional textiles of Nagaland.',
                products: [
                    { title: 'Naga Shawl', price: '₹4,999', description: 'Traditional Naga tribal shawl', image: 'shawl1.jpg', badge: 'Best Seller' },
                    { title: 'Traditional Wrap', price: '₹3,999', description: 'Handwoven Naga wrap', image: 'wrap1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'odisha': {
        description: 'Experience the rich heritage of Odisha through its traditional crafts.',
        categories: {
            handicrafts: {
                description: 'Discover the famous handicrafts of Odisha.',
                products: [
                    { title: 'Silver Filigree', price: '₹4,999', description: 'Handcrafted silver filigree work', image: 'silver1.jpg', badge: 'Best Seller' },
                    { title: 'Pattachitra', price: '₹2,999', description: 'Traditional cloth painting', image: 'painting1.jpg', badge: 'New Arrival' }
                ]
            },
            textiles: {
                description: 'Explore the traditional textiles of Odisha.',
                products: [
                    { title: 'Sambalpuri Saree', price: '₹8,999', description: 'Handwoven Sambalpuri silk', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Bomkai Saree', price: '₹6,999', description: 'Traditional Bomkai handloom', image: 'saree2.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'punjab': {
        description: 'Discover the vibrant crafts and products of Punjab.',
        categories: {
            textiles: {
                description: 'Experience the famous Phulkari and traditional textiles.',
                products: [
                    { title: 'Phulkari Dupatta', price: '₹5,999', description: 'Hand-embroidered Phulkari work', image: 'dupatta1.jpg', badge: 'Best Seller' },
                    { title: 'Traditional Saree', price: '₹3,999', description: 'Handwoven traditional saree', image: 'saree1.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Taste the unique preserved foods of Punjab.',
                products: [
                    { title: 'Punjabi Pickle', price: '₹299', description: 'Traditional Punjabi pickle', image: 'pickle1.jpg', badge: 'Best Seller' },
                    { title: 'Papad', price: '₹199', description: 'Traditional Punjabi papad', image: 'papad1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'rajasthan': {
        description: 'Experience the rich heritage of Rajasthan through its traditional crafts.',
        categories: {
            handicrafts: {
                description: 'Discover the famous handicrafts of Rajasthan.',
                products: [
                    { title: 'Blue Pottery', price: '₹2,999', description: 'Traditional Jaipur blue pottery', image: 'pottery1.jpg', badge: 'Best Seller' },
                    { title: 'Kundan Jewelry', price: '₹15,999', description: 'Traditional Kundan work', image: 'jewelry1.jpg', badge: 'New Arrival' }
                ]
            },
            textiles: {
                description: 'Explore the traditional textiles of Rajasthan.',
                products: [
                    { title: 'Bandhani Saree', price: '₹6,999', description: 'Traditional Bandhani work', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Leheriya Dupatta', price: '₹3,999', description: 'Traditional Leheriya tie-dye', image: 'dupatta1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'sikkim': {
        description: 'Discover the unique crafts and products of Sikkim.',
        categories: {
            handicrafts: {
                description: 'Explore the traditional handicrafts of Sikkim.',
                products: [
                    { title: 'Thangka Painting', price: '₹4,999', description: 'Traditional Buddhist art', image: 'painting1.jpg', badge: 'Best Seller' },
                    { title: 'Wood Craft', price: '₹2,999', description: 'Handcrafted wooden items', image: 'wood1.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Taste the unique preserved foods of Sikkim.',
                products: [
                    { title: 'Honey', price: '₹599', description: 'Pure Himalayan honey', image: 'honey1.jpg', badge: 'Best Seller' },
                    { title: 'Tea', price: '₹399', description: 'Premium Sikkim tea', image: 'tea1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'tamil-nadu': {
        description: 'Experience the rich heritage of Tamil Nadu through its traditional crafts.',
        categories: {
            textiles: {
                description: 'Discover the famous Kanchipuram silk and traditional textiles.',
                products: [
                    { title: 'Kanchipuram Silk', price: '₹25,999', description: 'Pure Kanchipuram silk saree', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Korvai Saree', price: '₹15,999', description: 'Traditional Korvai work', image: 'saree2.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Tamil Nadu.',
                products: [
                    { title: 'Tanjore Painting', price: '₹5,999', description: 'Traditional Tanjore art', image: 'painting1.jpg', badge: 'Best Seller' },
                    { title: 'Brass Craft', price: '₹3,999', description: 'Traditional brass work', image: 'brass1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'telangana': {
        description: 'Discover the rich heritage of Telangana through its traditional crafts.',
        categories: {
            textiles: {
                description: 'Experience the famous Pochampally and traditional textiles.',
                products: [
                    { title: 'Pochampally Saree', price: '₹8,999', description: 'Handwoven Pochampally silk', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Gadwal Saree', price: '₹6,999', description: 'Traditional Gadwal handloom', image: 'saree2.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Telangana.',
                products: [
                    { title: 'Bidriware', price: '₹3,999', description: 'Traditional metal inlay work', image: 'bidri1.jpg', badge: 'Best Seller' },
                    { title: 'Nirmal Paintings', price: '₹2,999', description: 'Traditional Nirmal art', image: 'painting1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'tripura': {
        description: 'Experience the unique crafts and products of Tripura.',
        categories: {
            handicrafts: {
                description: 'Discover the traditional handicrafts of Tripura.',
                products: [
                    { title: 'Bamboo Craft', price: '₹1,999', description: 'Handcrafted bamboo items', image: 'bamboo1.jpg', badge: 'Best Seller' },
                    { title: 'Cane Craft', price: '₹2,499', description: 'Traditional cane work', image: 'cane1.jpg', badge: 'New Arrival' }
                ]
            },
            textiles: {
                description: 'Explore the traditional textiles of Tripura.',
                products: [
                    { title: 'Risa', price: '₹2,999', description: 'Traditional Tripura wrap', image: 'risa1.jpg', badge: 'Best Seller' },
                    { title: 'Rikutu', price: '₹1,999', description: 'Traditional Tripura shawl', image: 'rikutu1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'uttar-pradesh': {
        description: 'Discover the rich cultural heritage of Uttar Pradesh through its traditional products.',
        categories: {
            textiles: {
                description: 'Experience the world-renowned Banarasi silk and Lucknowi chikankari.',
                products: [
                    { title: 'Banarasi Silk Saree', price: '₹15,999', description: 'Handwoven Banarasi silk', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Lucknowi Chikankari', price: '₹3,999', description: 'Traditional Lucknowi embroidery', image: 'chikankari1.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of Uttar Pradesh.',
                products: [
                    { title: 'Brassware', price: '₹2,999', description: 'Traditional brass craft', image: 'brass1.jpg', badge: 'Best Seller' },
                    { title: 'Glass Work', price: '₹1,999', description: 'Traditional glass craft', image: 'glass1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'uttarakhand': {
        description: 'Experience the unique crafts and products of Uttarakhand.',
        categories: {
            handicrafts: {
                description: 'Discover the traditional handicrafts of Uttarakhand.',
                products: [
                    { title: 'Wood Craft', price: '₹2,999', description: 'Handcrafted wooden items', image: 'wood1.jpg', badge: 'Best Seller' },
                    { title: 'Ringal Craft', price: '₹1,999', description: 'Traditional bamboo craft', image: 'ringal1.jpg', badge: 'New Arrival' }
                ]
            },
            preservative_foods: {
                description: 'Taste the unique preserved foods of Uttarakhand.',
                products: [
                    { title: 'Honey', price: '₹599', description: 'Pure Himalayan honey', image: 'honey1.jpg', badge: 'Best Seller' },
                    { title: 'Dry Fruits', price: '₹899', description: 'Premium dry fruits', image: 'dryfruits1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    },
    'west-bengal': {
        description: 'Discover the rich heritage of West Bengal through its traditional crafts.',
        categories: {
            textiles: {
                description: 'Experience the famous Baluchari and Kantha work.',
                products: [
                    { title: 'Baluchari Saree', price: '₹12,999', description: 'Traditional Baluchari silk', image: 'saree1.jpg', badge: 'Best Seller' },
                    { title: 'Kantha Work', price: '₹4,999', description: 'Traditional Kantha embroidery', image: 'kantha1.jpg', badge: 'New Arrival' }
                ]
            },
            handicrafts: {
                description: 'Explore the unique handicrafts of West Bengal.',
                products: [
                    { title: 'Terracotta', price: '₹1,999', description: 'Traditional terracotta craft', image: 'terracotta1.jpg', badge: 'Best Seller' },
                    { title: 'Dokra Art', price: '₹3,999', description: 'Traditional metal craft', image: 'dokra1.jpg', badge: 'New Arrival' }
                ]
            }
        }
    }
};

// Function to update state-specific content
function updateStateContent(content, stateName) {
    const stateKey = stateName.toLowerCase().replace(/\s+/g, '-');
    const stateData = stateContent[stateKey] || {
        description: `Discover the rich cultural heritage and traditional products of ${stateName}, showcasing unique crafts and authentic flavors.`,
        categories: {}
    };

    // Replace state name in title
    content = content.replace(/<title>.*?<\/title>/, `<title>${stateName} - Traditional Products | Soul of State</title>`);
    
    // Replace state name in header
    content = content.replace(/<h1>.*?<\/h1>/, `<h1>${stateName}</h1>`);
    
    // Update state description
    content = content.replace(/<p>.*?<\/p>/, `<p>${stateData.description}</p>`);
    
    // Update image paths
    content = content.replace(/images\/states\/\[state-name\]/g, `images/states/${stateKey}`);
    
    // Update category descriptions and products
    Object.entries(stateData.categories).forEach(([category, data]) => {
        // Update category description
        const categoryRegex = new RegExp(`<section id="${category}".*?<p>.*?<\/p>`, 's');
        content = content.replace(categoryRegex, `<section id="${category}" class="category-section">\n        <div class="container">\n            <div class="category-header">\n                <h2>${category.charAt(0).toUpperCase() + category.slice(1).replace('_', ' ')}</h2>\n                <p>${data.description}</p>`);

        // Update products
        if (data.products) {
            const productsHtml = data.products.map((product, index) => `
                <!-- Product ${index + 1} -->
                <div class="product-card">
                    <div class="product-image">
                        <img src="../images/states/${stateKey}/${category}/${product.image}" alt="${product.title}">
                        <div class="product-badge">${product.badge}</div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.title}</h3>
                        <div class="product-price">${product.price}</div>
                        <p class="product-description">${product.description}</p>
                        <button class="add-to-cart">
                            <i class="fas fa-shopping-cart"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            `).join('');

            const productsGridRegex = new RegExp(`<div class="products-grid">.*?<\/div>`, 's');
            content = content.replace(productsGridRegex, `<div class="products-grid">${productsHtml}</div>`);
        }
    });
    
    return content;
}

// Process each state file
const stateFiles = fs.readdirSync(statesDir)
    .filter(file => file.endsWith('.html') && file !== 'template.html');

stateFiles.forEach(file => {
    const stateName = path.basename(file, '.html')
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    
    console.log(`Updating ${stateName}...`);
    
    // Create new content based on template
    let newContent = templateContent;
    newContent = updateStateContent(newContent, stateName);
    
    // Write updated content to file
    fs.writeFileSync(path.join(statesDir, file), newContent);
    console.log(`Updated ${file}`);
});

console.log('All state files have been updated successfully!'); 