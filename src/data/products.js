import fruitsImg from '../assets/images/fruits.png';
import vegetablesImg from '../assets/images/vegetables.png';
import dairyImg from '../assets/images/dairy.png';
import snacksImg from '../assets/images/snacks.png';

const products = [
  // Fruits
  {
    id: 1,
    name: 'Fresh Apples',
    price: 180,
    category: 'Fruits',
    image: fruitsImg,
    description: 'Crispy red apples, 1 kg pack',
  },
  {
    id: 2,
    name: 'Ripe Bananas',
    price: 45,
    category: 'Fruits',
    image: fruitsImg,
    description: 'Sweet ripe bananas, 1 dozen',
  },
  {
    id: 3,
    name: 'Juicy Oranges',
    price: 120,
    category: 'Fruits',
    image: fruitsImg,
    description: 'Fresh Nagpur oranges, 1 kg',
  },
  {
    id: 4,
    name: 'Sweet Mangoes',
    price: 250,
    category: 'Fruits',
    image: fruitsImg,
    description: 'Alphonso mangoes, 1 kg',
  },
  {
    id: 5,
    name: 'Green Grapes',
    price: 90,
    category: 'Fruits',
    image: fruitsImg,
    description: 'Seedless green grapes, 500g',
  },

  // Vegetables
  {
    id: 6,
    name: 'Fresh Tomatoes',
    price: 40,
    category: 'Vegetables',
    image: vegetablesImg,
    description: 'Farm fresh tomatoes, 1 kg',
  },
  {
    id: 7,
    name: 'Organic Carrots',
    price: 55,
    category: 'Vegetables',
    image: vegetablesImg,
    description: 'Crunchy organic carrots, 500g',
  },
  {
    id: 8,
    name: 'Baby Spinach',
    price: 35,
    category: 'Vegetables',
    image: vegetablesImg,
    description: 'Fresh baby spinach leaves, 250g',
  },
  {
    id: 9,
    name: 'Broccoli',
    price: 75,
    category: 'Vegetables',
    image: vegetablesImg,
    description: 'Fresh broccoli florets, 500g',
  },
  {
    id: 10,
    name: 'Green Capsicum',
    price: 30,
    category: 'Vegetables',
    image: vegetablesImg,
    description: 'Fresh green capsicum, 500g',
  },

  // Dairy
  {
    id: 11,
    name: 'Amul Milk',
    price: 68,
    category: 'Dairy',
    image: dairyImg,
    description: 'Full cream milk, 1 litre',
  },
  {
    id: 12,
    name: 'Cheddar Cheese',
    price: 220,
    category: 'Dairy',
    image: dairyImg,
    description: 'Premium cheddar cheese, 200g',
  },
  {
    id: 13,
    name: 'Greek Yogurt',
    price: 95,
    category: 'Dairy',
    image: dairyImg,
    description: 'Creamy Greek yogurt, 400g',
  },
  {
    id: 14,
    name: 'Amul Butter',
    price: 56,
    category: 'Dairy',
    image: dairyImg,
    description: 'Salted butter, 100g',
  },
  {
    id: 15,
    name: 'Fresh Paneer',
    price: 110,
    category: 'Dairy',
    image: dairyImg,
    description: 'Soft cottage cheese, 200g',
  },

  // Snacks
  {
    id: 16,
    name: "Lay's Classic",
    price: 30,
    category: 'Snacks',
    image: snacksImg,
    description: 'Classic salted chips, 90g',
  },
  {
    id: 17,
    name: 'Dark Chocolate',
    price: 150,
    category: 'Snacks',
    image: snacksImg,
    description: 'Premium 70% dark chocolate, 100g',
  },
  {
    id: 18,
    name: 'Mixed Nuts',
    price: 320,
    category: 'Snacks',
    image: snacksImg,
    description: 'Roasted mixed dry fruits, 250g',
  },
  {
    id: 19,
    name: 'Oreo Cookies',
    price: 35,
    category: 'Snacks',
    image: snacksImg,
    description: 'Chocolate cream cookies, 120g',
  },
  {
    id: 20,
    name: 'Protein Bars',
    price: 199,
    category: 'Snacks',
    image: snacksImg,
    description: 'Peanut butter protein bar, 60g',
  },
];

export default products;
