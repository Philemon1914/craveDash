export const mockRestaurants = [
  {
    id: '1',
    name: 'Burger & Co',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    deliveryTime: '20-30 min',
    fee: '$1.99',
    tags: ['Burger', 'American', 'Fast Food'],
    menu: [
      { id: '101', name: 'Classic Cheeseburger', description: 'Beef patty, cheddar, lettuce, tomato, house sauce', price: 9.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80' },
      { id: '102', name: 'Double Bacon Burger', description: 'Two beef patties, crispy bacon, cheddar, BBQ sauce', price: 13.99, image: 'https://images.unsplash.com/photo-1594212202875-86ac5a6914db?auto=format&fit=crop&w=300&q=80' },
      { id: '103', name: 'Truffle Fries', description: 'Crispy fries tossed in truffle oil and parmesan', price: 5.99, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: '2',
    name: 'Sushi Zen',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    deliveryTime: '35-45 min',
    fee: '$3.99',
    tags: ['Sushi', 'Japanese', 'Healthy'],
    menu: [
      { id: '201', name: 'Spicy Tuna Roll', description: 'Fresh tuna, spicy mayo, cucumber', price: 8.99, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=300&q=80' },
      { id: '202', name: 'Dragon Roll', description: 'Eel, cucumber, topped with avocado and eel sauce', price: 14.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=300&q=80' },
      { id: '203', name: 'Miso Soup', description: 'Traditional Japanese soup with tofu and seaweed', price: 3.99, image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cb438?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: '3',
    name: 'Pizza Paradiso',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    rating: 4.6,
    deliveryTime: '40-55 min',
    fee: 'Free',
    tags: ['Pizza', 'Italian', 'Comfort'],
    menu: [
      { id: '301', name: 'Margherita', description: 'Tomato sauce, fresh mozzarella, basil', price: 16.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=300&q=80' },
      { id: '302', name: 'Pepperoni', description: 'Tomato sauce, mozzarella, pepperoni slices', price: 18.99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=300&q=80' },
      { id: '303', name: 'Garlic Knots', description: 'Fresh baked dough knots with garlic butter', price: 6.99, image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=300&q=80' }
    ]
  }
];
