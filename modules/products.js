export const PRODUCTS_DATA = [
    {
        id: 'p1',
        name: 'Organic Avocados',
        price: 4800,
        unit: 'each',
        category: 'Fruits',
        rating: 4.8,
        reviewCount: 124,
        image: 'https://images.unsplash.com/photo-1523049673856-38866d8c6e2e?auto=format&fit=crop&w=500&q=80',
        description: 'Creamy, rich, and perfectly ripe Haas avocados.'
    },
    {
        id: 'p2',
        name: 'Fresh Kale Bunch',
        price: 2500,
        unit: 'bunch',
        category: 'Vegetables',
        rating: 4.5,
        reviewCount: 89,
        image: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?auto=format&fit=crop&w=500&q=80',
        description: 'Vibrant green curly kale, perfect for salads or chips.'
    },
    {
        id: 'p3',
        name: 'Heirloom Tomatoes',
        price: 8000,
        unit: 'kg',
        category: 'Vegetables',
        rating: 4.9,
        reviewCount: 203,
        image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=80',
        description: 'Juicy, colorful heirloom tomatoes grown with care.'
    },
    {
        id: 'p4',
        name: 'Carrots Bunch',
        price: 3500,
        unit: 'bunch',
        category: 'Vegetables',
        rating: 4.7,
        reviewCount: 156,
        image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=500&q=80',
        description: 'Fresh, crunchy organic carrots with tops attached.'
    },
    {
        id: 'p5',
        name: 'Sourdough Bread',
        price: 9500,
        unit: 'loaf',
        category: 'Grains',
        rating: 4.7,
        reviewCount: 156,
        image: 'https://images.unsplash.com/photo-1585476290130-9670a45e9c70?auto=format&fit=crop&w=500&q=80',
        description: 'Freshly baked artisan sourdough with a crunchy crust.'
    },
    {
        id: 'p6',
        name: 'Organic Quinoa',
        price: 7500,
        unit: 'kg',
        category: 'Grains',
        rating: 4.6,
        reviewCount: 78,
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80',
        description: 'Nutritious, protein-packed organic white quinoa.'
    },
    {
        id: 'p7',
        name: 'Honeycrisp Apples',
        price: 6500,
        unit: 'kg',
        category: 'Fruits',
        rating: 4.9,
        reviewCount: 245,
        image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80',
        description: 'Sweet, crisp, and juicy locally grown apples.'
    },
    {
        id: 'p8',
        name: 'Rolled Oats',
        price: 5500,
        unit: 'bag',
        category: 'Grains',
        rating: 4.8,
        reviewCount: 112,
        image: 'https://images.unsplash.com/photo-1613137684033-b3c076212136?auto=format&fit=crop&w=500&q=80',
        description: 'Old-fashioned rolled oats, perfect for breakfast.'
    }
];

export const REVIEWS_DATA = [
    {
        id: 'r1',
        name: 'Sarah M.',
        avatar: 'SM',
        rating: 5,
        product: 'Raw Honey',
        date: '2 days ago',
        comment: 'Best honey I\'ve ever tasted! You can really tell the difference from store-bought. My whole family loves it. Will definitely be ordering again.'
    },
    {
        id: 'r2',
        name: 'James K.',
        avatar: 'JK',
        rating: 5,
        product: 'Heirloom Tomatoes',
        date: '5 days ago',
        comment: 'These tomatoes are incredible. So much flavor and color. Made an amazing caprese salad. The freshness is unmatched!'
    },
    {
        id: 'r3',
        name: 'Amara O.',
        avatar: 'AO',
        rating: 4,
        product: 'Organic Avocados',
        date: '1 week ago',
        comment: 'Perfectly ripe every single time. I\'ve been ordering weekly for my morning toast. Great quality and fast delivery.'
    },
    {
        id: 'r4',
        name: 'David L.',
        avatar: 'DL',
        rating: 5,
        product: 'Sourdough Bread',
        date: '1 week ago',
        comment: 'The crust on this bread is perfection. Tastes like it came straight from a European bakery. Absolutely worth every penny.'
    },
    {
        id: 'r5',
        name: 'Priya R.',
        avatar: 'PR',
        rating: 5,
        product: 'Free-Range Eggs',
        date: '2 weeks ago',
        comment: 'The yolks are so rich and orange! You can taste the quality. My kids love the scrambled eggs I make with these.'
    },
    {
        id: 'r6',
        name: 'Michael T.',
        avatar: 'MT',
        rating: 4,
        product: 'Fresh Kale Bunch',
        date: '2 weeks ago',
        comment: 'Super fresh and vibrant green. Makes the best kale chips. Much better than what I find at the supermarket.'
    }
];

export function initProducts(ui, cart) {

    function getProducts() {
        return PRODUCTS_DATA;
    }

    function getProductById(id) {
        return PRODUCTS_DATA.find(p => p.id === id);
    }

    function getReviews() {
        return REVIEWS_DATA;
    }

    return {
        getProducts,
        getProductById,
        getReviews
    };
}
