export const treeData = [
  {
    id: '1',
    name: 'Oak Tree',
    category: 'Timber',
    shortDescription: 'Strong and durable timber tree.',
    detailedDescription: 'Oaks are hardwood trees known for their immense strength and longevity. They support a massive ecosystem of wildlife.',
    benefits: 'Provides excellent wood for furniture, acorns for wildlife, and deep shade.',
    idealClimate: 'Temperate climates, well-drained soil.',
    image: require('../assets/trees/oak.jpg')
  },
  {
    id: '2',
    name: 'Apple Tree',
    category: 'Fruit',
    shortDescription: 'Produces sweet and crunchy apples.',
    detailedDescription: 'The apple tree is a deciduous tree cultivated worldwide for its fruit. It blossoms beautifully in spring.',
    benefits: 'Yields nutritious fruits, provides spring nectar for bees.',
    idealClimate: 'Cool to temperate climates, requires a chilling period.',
    image: require('../assets/trees/apple.jpg')
  },
  {
    id: '3',
    name: 'Neem Tree',
    category: 'Medicinal',
    shortDescription: 'Famous for its medicinal properties.',
    detailedDescription: 'Neem is a fast-growing tree with incredible medicinal benefits. Every part of the tree has been used in traditional medicine.',
    benefits: 'Antibacterial, anti-fungal, natural pesticide, purifies air.',
    idealClimate: 'Tropical and subtropical regions, drought-resistant.',
    image: require('../assets/trees/neem.jpg')
  },
  {
    id: '4',
    name: 'Maple Tree',
    category: 'Timber',
    shortDescription: 'Known for its beautiful autumn leaves and syrup.',
    detailedDescription: 'Maple trees are recognized by their distinct palmate leaves that turn vibrant red and orange in autumn.',
    benefits: 'Source of maple syrup, excellent shade tree, high-quality wood.',
    idealClimate: 'Cooler temperate climates with moist, well-drained soil.',
    image: require('../assets/trees/maple.jpg')
  },
  {
    id: '5',
    name: 'Mango Tree',
    category: 'Fruit',
    shortDescription: 'Produces the king of fruits.',
    detailedDescription: 'A large, evergreen tree that yields juicy mangoes. It can grow massive and provide extensive canopy cover.',
    benefits: 'Delicious and nutritious fruits, dense shade.',
    idealClimate: 'Tropical and frost-free subtropical climates.',
    image: require('../assets/trees/mango.jpg')
  },
  {
    id: '6',
    name: 'Banyan Tree',
    category: 'Shade',
    shortDescription: 'Massive tree with aerial roots.',
    detailedDescription: 'The banyan tree is a type of fig that begins its life as an epiphyte. It develops iconic aerial prop roots that look like additional trunks.',
    benefits: 'Provides massive shaded area, ecological keystone species.',
    idealClimate: 'Tropical and subtropical climates with high humidity.',
    image: require('../assets/trees/banyan.jpg')
  },
  {
    id: '7',
    name: 'Pine Tree',
    category: 'Timber',
    shortDescription: 'Evergreen conifer with needles.',
    detailedDescription: 'Pine trees are evergreen, coniferous resinous trees. They are extremely common in the Northern Hemisphere and vital for the timber industry.',
    benefits: 'Valuable timber and paper pulp, provides pine nuts, prevents soil erosion.',
    idealClimate: 'Highly adaptable, prefers cooler climates and sandy soils.',
    image: require('../assets/trees/pine.jpg')
  },
  {
    id: '8',
    name: 'Eucalyptus',
    category: 'Medicinal',
    shortDescription: 'Fast-growing tree with aromatic leaves.',
    detailedDescription: 'Native to Australia, these tall trees have highly aromatic leaves containing eucalyptus oil, widely used for medicinal purposes.',
    benefits: 'Essential oil production, relieves respiratory ailments, fast-growing timber.',
    idealClimate: 'Warm to hot climates, tolerates dry conditions well.',
    image: require('../assets/trees/eucalyptus.jpg')
  },
  {
    id: '9',
    name: 'Lemon Tree',
    category: 'Fruit',
    shortDescription: 'Small evergreen tree producing sour lemons.',
    detailedDescription: 'Lemon trees are small, thorny evergreens that produce bright yellow citrus fruits all year round in favorable climates.',
    benefits: 'Vitamin C rich fruits, natural cleaning agent, fragrant blossoms.',
    idealClimate: 'Subtropical to Mediterranean climates, sensitive to frost.',
    image: require('../assets/trees/lemon.jpg')
  },
  {
    id: '10',
    name: 'Peepal Tree',
    category: 'Shade',
    shortDescription: 'Sacred fig tree with heart-shaped leaves.',
    detailedDescription: 'Also known as the Bodhi tree, it is considered sacred in several religions. It is known for its heart-shaped leaves with an extended drip tip.',
    benefits: 'Exceptional shade provider, high oxygen output, cultural significance.',
    idealClimate: 'Tropical climates, very hardy once established.',
    image: require('../assets/trees/peepal.jpg')
  },
  {
    id: '11',
    name: 'Cherry Blossom',
    category: 'Ornamental',
    shortDescription: 'Famous for spectacular pink spring blooms.',
    detailedDescription: 'Also called Sakura, these trees are planted primarily for their breathtaking floral display in spring rather than fruit.',
    benefits: 'Incredible aesthetic value, boosts tourism, edible blossoms in some cultures.',
    idealClimate: 'Temperate climates with distinct seasons.',
    image: require('../assets/trees/cherry.jpg')
  }
];

export const getCategories = () => {
  const categories = ['All', ...new Set(treeData.map(tree => tree.category))];
  return categories;
};
