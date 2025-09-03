import { Crown, Leaf, Sparkles, Tag } from "lucide-react";
import {
    Bell,
    Calendar,
    CreditCard,
    Edit,
    Eye,
    EyeOff,
    Gift,
    Heart,
    Lock,
    Mail,
    MapPin,
    Package,
    Phone,
    Save,
    Settings,
    Shield,
    ShoppingBag,
    Star,
    Truck,
    User,
    Users
} from 'lucide-react';
import { FiCreditCard, FiHeadphones, FiPackage, FiShield, FiTruck, FiUsers } from "react-icons/fi";
export const BANNERS = [
    {
        id: 1,
        title: "Enchanted Blooms",
        subtitle: "Spring Collection 2025",
        description:
            "Discover our newest floral symphony that captures the essence of a Mediterranean garden in full bloom.",
        price: "From $89",
        image:
            "https://images.unsplash.com/photo-1458538977777-0549b2370168?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D",
        bgGradient: "from-rose-500 via-pink-600 to-purple-500",
        textColor: "text-white",
        buttonStyle: "bg-white text-rose-600 hover:bg-rose-50",
    },
    {
        id: 2,
        title: "Midnight Noir",
        subtitle: "Limited Edition",
        description:
            "An intoxicating blend of dark berries, vanilla, and mysterious spices for the bold and sophisticated.",
        price: "From $125",
        image:
            "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=600&fit=crop",
        bgGradient: "from-gray-900 via-purple-900 to-black",
        textColor: "text-white",
        buttonStyle:
            "bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:shadow-lg",
    },
    {
        id: 3,
        title: "Ocean Breeze",
        subtitle: "Fresh & Clean",
        description:
            "Transport yourself to pristine beaches with notes of sea salt, citrus, and white florals.",
        price: "From $75",
        image:
            "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D",
        bgGradient: "from-purple-400 via-teal-400 to-pink-500",
        textColor: "text-white",
        buttonStyle: "bg-white text-blue-600 hover:bg-blue-50",
    },
];
export const collections = [
    {
        id: 1,
        title: "Royal Essence",
        subtitle: "Luxury Collection",
        description:
            "Exquisite fragrances crafted for royalty with the finest ingredients from around the world.",
        image:
            "https://plus.unsplash.com/premium_photo-1676748933022-e1183e997436?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D",
        icon: Crown,
        gradient: "from-purple-600 via-pink-600 to-rose-600",
        price: "From $150",
        products: 24,
        badge: "Premium",
        badgeColor: "bg-gold-500",
    },
    {
        id: 2,
        title: "Garden Party",
        subtitle: "Floral Symphony",
        description:
            "Fresh botanical blends that capture the essence of blooming gardens and spring meadows.",
        image:
            "https://images.unsplash.com/photo-1593487568720-92097fb460fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D",
        icon: Leaf,
        gradient: "from-green-500 via-emerald-500 to-teal-600",
        price: "From $89",
        products: 18,
        badge: "Natural",
        badgeColor: "bg-green-500",
    },
    {
        id: 3,
        title: "Midnight Dreams",
        subtitle: "Oriental Mystique",
        description:
            "Seductive and mysterious fragrances that unfold like dreams under the starlit sky.",
        image:
            "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D",
        icon: Sparkles,
        gradient: "from-indigo-600 via-purple-600 to-pink-600",
        price: "From $125",
        products: 15,
        badge: "Limited",
        badgeColor: "bg-purple-500",
    },
];
export const featuredProducts = [
    {
        id: 1,
        name: "Rose Imperium",
        brand: "Luxé Signature",
        price: "$189",
        originalPrice: "$220",
        image:
            "https://images.unsplash.com/photo-1506915925765-ed31516b9080?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D",
        rating: 4.9,
        reviews: 234,
        isNew: true,
        isLoved: false,
    },
    {
        id: 2,
        name: "Velvet Noir",
        brand: "Midnight Collection",
        price: "$156",
        originalPrice: null,
        image:
            "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300&h=400&fit=crop",
        rating: 4.8,
        reviews: 187,
        isNew: false,
        isLoved: true,
    },
    {
        id: 3,
        name: "Ocean Mist",
        brand: "Fresh Botanicals",
        price: "$98",
        originalPrice: "$120",
        image:
            "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=300&h=400&fit=crop",
        rating: 4.7,
        reviews: 156,
        isNew: false,
        isLoved: false,
    },
    {
        id: 4,
        name: "Golden Amber",
        brand: "Royal Essence",
        price: "$234",
        originalPrice: null,
        image:
            "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=300&h=400&fit=crop",
        rating: 5.0,
        reviews: 89,
        isNew: true,
        isLoved: true,
    },
];
export const products = [
    {
        id: 1,
        name: "Rose Imperium Eau de Parfum",
        brand: "Luxé Signature",
        price: 189,
        originalPrice: 220,
        image: "https://images.unsplash.com/photo-1506915925765-ed31516b9080?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHBlcmZ1bWV8ZW58MHx8MHx8fDA%3D",
        rating: 4.9,
        reviews: 234,
        category: "Women",
        notes: ["Rose", "Vanilla", "Sandalwood"],
        size: "50ml",
        isNew: true,
        isLoved: false,
        description: "A luxurious blend of Bulgarian roses with warm vanilla undertones"
    },
    {
        id: 2,
        name: "Velvet Noir Intense",
        brand: "Midnight Collection",
        price: 156,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=500&fit=crop",
        rating: 4.8,
        reviews: 187,
        category: "Men",
        notes: ["Black Pepper", "Leather", "Amber"],
        size: "100ml",
        isNew: false,
        isLoved: true,
        description: "Dark and mysterious with spicy pepper and rich leather"
    },
    {
        id: 3,
        name: "Ocean Mist Fresh",
        brand: "Fresh Botanicals",
        price: 98,
        originalPrice: 120,
        image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=500&fit=crop",
        rating: 4.7,
        reviews: 156,
        category: "Unisex",
        notes: ["Sea Salt", "Citrus", "White Musk"],
        size: "75ml",
        isNew: false,
        isLoved: false,
        description: "Fresh and invigorating like a morning ocean breeze"
    },
    {
        id: 4,
        name: "Golden Amber Royale",
        brand: "Royal Essence",
        price: 234,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
        rating: 5.0,
        reviews: 89,
        category: "Women",
        notes: ["Amber", "Jasmine", "Musk"],
        size: "50ml",
        isNew: true,
        isLoved: true,
        description: "Opulent amber with delicate jasmine florals"
    },
    {
        id: 5,
        name: "Wild Forest Adventure",
        brand: "Nature's Call",
        price: 145,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
        rating: 4.6,
        reviews: 203,
        category: "Men",
        notes: ["Pine", "Cedar", "Bergamot"],
        size: "100ml",
        isNew: false,
        isLoved: false,
        description: "Woody and fresh like a walk through ancient forests"
    },
    {
        id: 6,
        name: "Crystal Garden",
        brand: "Luxé Signature",
        price: 167,
        originalPrice: 195,
        image: "https://images.unsplash.com/photo-1594736797933-d0ca6ce80e25?w=400&h=500&fit=crop",
        rating: 4.8,
        reviews: 167,
        category: "Women",
        notes: ["Peony", "Lily", "White Tea"],
        size: "75ml",
        isNew: false,
        isLoved: true,
        description: "Delicate florals with a clean, sophisticated finish"
    }
];
export const accountStats = [
    {
        icon: ShoppingBag,
        title: "Total Orders",
        value: "24",
        subtitle: "Since joining",
        gradient: "from-rose-500 to-pink-600"
    },
    {
        icon: Heart,
        title: "Wishlist Items",
        value: "12",
        subtitle: "Saved fragrances",
        gradient: "from-purple-500 to-rose-600"
    },
    {
        icon: Gift,
        title: "Reward Points",
        value: "1,250",
        subtitle: "$12.50 value",
        gradient: "from-pink-500 to-rose-600"
    },
    {
        icon: Star,
        title: "Member Level",
        value: "Gold",
        subtitle: "VIP benefits",
        gradient: "from-yellow-500 to-orange-600"
    }
];
export const sidebarItems = [
    { id: 'overview', label: 'Account Overview', icon: User },
    { id: 'orders', label: 'Order History', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'payment', label: 'Payment Methods', icon: CreditCard },
    { id: 'profile', label: 'Profile Settings', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield }
];
export const recentOrders = [
    {
        id: "ORD-1001",
        date: "2025-08-20",
        total: "$245.99",
        status: "Shipped",
        items: [
            { name: "Wireless Headphones", qty: 1 },
            { name: "Laptop Stand", qty: 1 },
        ],
    },
    {
        id: "ORD-1002",
        date: "2025-08-18",
        total: "$89.50",
        status: "Processing",
        items: [
            { name: "Bluetooth Keyboard", qty: 1 },
            { name: "Mouse Pad", qty: 2 },
        ],
    },
    {
        id: "ORD-1003",
        date: "2025-08-15",
        total: "$129.00",
        status: "Delivered",
        items: [{ name: "Smartwatch Band", qty: 3 }],
    },
];
export const favoriteProducts = [
    {
        id: 1,
        name: "iPhone 14 Pro Case",
        price: "$49.99",
        image: "https://via.placeholder.com/150",
    },
    {
        id: 2,
        name: "Mechanical Keyboard",
        price: "$129.00",
        image: "https://via.placeholder.com/150",
    },
    {
        id: 3,
        name: "Noise Cancelling Headphones",
        price: "$199.99",
        image: "https://via.placeholder.com/150",
    },
];
export const notifications = [
    {
        id: 1,
        type: 'order',
        title: 'Order Shipped',
        message: 'Your order #ORD-2024-001 has been shipped and is on its way!',
        time: '2 hours ago',
        read: false,
        icon: Package,
        color: 'blue'
    },
    {
        id: 2,
        type: 'promotion',
        title: 'Flash Sale Alert',
        message: '24-hour flash sale: Up to 40% off on premium fragrances. Limited time only!',
        time: '4 hours ago',
        read: false,
        icon: Tag,
        color: 'red'
    },
    {
        id: 3,
        type: 'product',
        title: 'Back in Stock',
        message: 'Good news! "Golden Amber" from your wishlist is now available.',
        time: '1 day ago',
        read: true,
        icon: Star,
        color: 'yellow'
    },
    {
        id: 4,
        type: 'order',
        title: 'Order Delivered',
        message: 'Your order #ORD-2024-002 has been successfully delivered.',
        time: '2 days ago',
        read: true,
        icon: Package,
        color: 'green'
    },
    {
        id: 5,
        type: 'newsletter',
        title: 'New Fragrance Collection',
        message: 'Discover our latest "Midnight Garden" collection featuring 6 exclusive scents.',
        time: '3 days ago',
        read: true,
        icon: Mail,
        color: 'purple'
    },
    {
        id: 6,
        type: 'account',
        title: 'Profile Update',
        message: 'Your profile information has been successfully updated.',
        time: '5 days ago',
        read: true,
        icon: Settings,
        color: 'gray'
    },
    {
        id: 7,
        type: 'promotion',
        title: 'Birthday Special',
        message: 'Happy Birthday! Enjoy 25% off your next purchase as our gift to you.',
        time: '1 week ago',
        read: true,
        icon: Tag,
        color: 'pink'
    },
    {
        id: 8,
        type: 'product',
        title: 'New Review',
        message: 'Someone reviewed "Rose Noir" that you purchased. Check out what they said!',
        time: '1 week ago',
        read: true,
        icon: Star,
        color: 'yellow'
    }
]
export const wishlistItems = [
    {
        id: 1,
        name: 'Rose Noir Eau de Parfum',
        brand: 'Luxury Scents',
        price: 125.00,
        originalPrice: 150.00,
        rating: 4.9,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D',
        inStock: true,
        dateAdded: '2024-08-20',
        category: 'floral',
        size: '100ml'
    },
    {
        id: 2,
        name: 'Midnight Garden',
        brand: 'Elite Fragrances',
        price: 98.00,
        originalPrice: 98.00,
        rating: 4.8,
        reviews: 189,
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D',
        inStock: true,
        dateAdded: '2024-08-18',
        category: 'oriental',
        size: '75ml'
    },
    {
        id: 3,
        name: 'Golden Amber',
        brand: 'Prestige Collection',
        price: 156.00,
        originalPrice: 180.00,
        rating: 4.9,
        reviews: 312,
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D',
        inStock: false,
        dateAdded: '2024-08-15',
        category: 'woody',
        size: '100ml'
    },
    {
        id: 4,
        name: 'Ocean Breeze',
        brand: 'Fresh Scents',
        price: 89.00,
        originalPrice: 89.00,
        rating: 4.6,
        reviews: 156,
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D',
        inStock: true,
        dateAdded: '2024-08-12',
        category: 'fresh',
        size: '50ml'
    },
    {
        id: 5,
        name: 'Velvet Orchid',
        brand: 'Luxury Scents',
        price: 195.00,
        originalPrice: 220.00,
        rating: 4.7,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D',
        inStock: true,
        dateAdded: '2024-08-10',
        category: 'floral',
        size: '100ml'
    },
    {
        id: 6,
        name: 'Black Tea & Fig',
        brand: 'Artisan Blends',
        price: 142.00,
        originalPrice: 142.00,
        rating: 4.8,
        reviews: 203,
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyZnVtZXxlbnwwfHwwfHx8MA%3D%3D',
        inStock: true,
        dateAdded: '2024-08-08',
        category: 'oriental',
        size: '75ml'
    }
];
export const categories = [
    {
        id: "general",
        name: "General",
        icon: <FiUsers className="w-5 h-5" />,
        count: 8,
    },
    {
        id: "products",
        name: "Perfumes",
        icon: <FiPackage className="w-5 h-5" />,
        count: 6,
    },
    {
        id: "shipping",
        name: "Shipping",
        icon: <FiTruck className="w-5 h-5" />,
        count: 6,
    },
    {
        id: "payment",
        name: "Payment",
        icon: <FiCreditCard className="w-5 h-5" />,
        count: 6,
    },
    {
        id: "warranty",
        name: "Returns & Warranty",
        icon: <FiShield className="w-5 h-5" />,
        count: 6,
    },
    {
        id: "support",
        name: "Support",
        icon: <FiHeadphones className="w-5 h-5" />,
        count: 4,
    },
];
export const faqData = {
    general: [
        {
            id: 1,
            question: "What is Mubbits Perfume Company?",
            answer:
                "Mubbits Perfume Company is a premium fragrance brand established to bring luxury, long-lasting perfumes to customers worldwide. We specialize in crafting unique scents inspired by nature, elegance, and modern lifestyles.",
        },
        {
            id: 2,
            question: "Do you create your own perfumes?",
            answer:
                "Yes, all our perfumes are carefully crafted with high-quality ingredients. Our in-house experts design each fragrance to provide a long-lasting and memorable scent experience.",
        },
        {
            id: 3,
            question: "Are your perfumes unisex?",
            answer:
                "We offer a wide range of perfumes for men, women, and unisex categories. Each fragrance is designed to suit different personalities and occasions.",
        },
        {
            id: 4,
            question: "Where are you located?",
            answer:
                "Our head office and showroom are located in Pakistan, but we ship worldwide. You can also shop online directly from our website.",
        },
        {
            id: 5,
            question: "Do you offer gift packaging?",
            answer:
                "Yes, we provide elegant gift packaging options for all our perfumes, making them perfect for birthdays, anniversaries, or special occasions.",
        },
        {
            id: 6,
            question: "Are your perfumes alcohol-free?",
            answer:
                "We offer both alcohol-based and alcohol-free options. You can check the product details to confirm the type of perfume before purchasing.",
        },
        {
            id: 7,
            question: "Do you offer bulk or corporate orders?",
            answer:
                "Yes, we accept bulk and corporate orders with special discounts. Please contact our sales team for customized pricing.",
        },
        {
            id: 8,
            question: "Are Mubbits perfumes long-lasting?",
            answer:
                "Absolutely! Our perfumes are formulated with premium oils and ingredients to ensure long-lasting fragrance that stays with you throughout the day.",
        },
    ],
    products: [
        {
            id: 9,
            question: "What types of perfumes do you offer?",
            answer:
                "We offer a wide collection including Eau de Parfum, Eau de Toilette, body mists, attars, and exclusive fragrance oils.",
        },
        {
            id: 10,
            question: "Do you sell testers or sample sizes?",
            answer:
                "Yes, we provide tester and mini sizes so you can try a fragrance before committing to a full-size bottle.",
        },
        {
            id: 11,
            question: "Are your perfumes inspired by designer brands?",
            answer:
                "We create original fragrances as well as scents inspired by popular international brands, while maintaining our own unique identity and quality standards.",
        },
        {
            id: 12,
            question: "Are your perfumes suitable for sensitive skin?",
            answer:
                "Our perfumes are dermatologically tested. However, if you have sensitive skin, we recommend trying a small patch test first.",
        },
        {
            id: 13,
            question: "Do your perfumes come with authenticity labels?",
            answer:
                "Yes, every perfume from Mubbits comes with an authenticity seal and proper packaging to ensure originality.",
        },
        {
            id: 14,
            question: "How do I choose the right fragrance?",
            answer:
                "Our product pages include detailed fragrance notes (top, middle, and base). You can also contact our fragrance experts to guide you in selecting the perfect scent.",
        },
    ],
    shipping: [
        {
            id: 15,
            question: "What are your shipping options?",
            answer:
                "We offer standard shipping (3–5 business days), express delivery (1–2 business days), and international shipping for select countries. Tracking is provided for all orders.",
        },
        {
            id: 16,
            question: "Do you offer free shipping?",
            answer:
                "Yes, free standard shipping is available on orders over a certain amount (check promotions on our website).",
        },
        {
            id: 17,
            question: "Do you ship internationally?",
            answer:
                "Yes, Mubbits Perfume Company ships worldwide. Shipping fees and delivery times vary by location.",
        },
        {
            id: 18,
            question: "How do I track my order?",
            answer:
                "Once your order is dispatched, you’ll receive an email with a tracking number. You can track your shipment directly on our website or the courier’s site.",
        },
        {
            id: 19,
            question: "What if my perfume arrives damaged?",
            answer:
                "If your perfume is damaged during shipping, please contact us within 48 hours with photos of the damage. We’ll arrange a replacement or refund.",
        },
        {
            id: 20,
            question: "Can I change my shipping address after placing an order?",
            answer:
                "Yes, you can update your shipping address within 2 hours of placing the order, provided it hasn’t been shipped yet.",
        },
    ],
    payment: [
        {
            id: 21,
            question: "What payment methods do you accept?",
            answer:
                "We accept major credit/debit cards, PayPal, bank transfers, and cash on delivery (available in select regions).",
        },
        {
            id: 22,
            question: "Is my payment secure?",
            answer:
                "Yes, our website uses SSL encryption and secure payment gateways to protect your information.",
        },
        {
            id: 23,
            question: "Do you offer installment or financing options?",
            answer:
                "Currently, we do not offer financing. However, we provide seasonal discounts and special offers to make shopping affordable.",
        },
        {
            id: 24,
            question: "Can I pay with cash on delivery?",
            answer:
                "Yes, cash on delivery is available for local orders in select regions.",
        },
        {
            id: 25,
            question: "Do you charge any hidden fees?",
            answer:
                "No, all prices are transparent. The final amount is shown during checkout, including any applicable taxes or shipping costs.",
        },
        {
            id: 26,
            question: "Do you provide invoices?",
            answer:
                "Yes, invoices are automatically generated and sent via email after you complete your order.",
        },
    ],
    warranty: [
        {
            id: 27,
            question: "What is your return policy?",
            answer:
                "We accept returns within 7 days of delivery for unopened and unused products. Due to hygiene reasons, opened perfumes cannot be returned.",
        },
        {
            id: 28,
            question: "Do your perfumes come with a warranty?",
            answer:
                "Yes, all our perfumes are guaranteed for authenticity and quality. If there’s an issue with the product, we’ll replace it.",
        },
        {
            id: 29,
            question: "What if the perfume doesn’t last long?",
            answer:
                "Our perfumes are crafted to last long. If you face any issues, please contact our support team and we’ll assist you with a replacement or exchange.",
        },
        {
            id: 30,
            question: "Can I exchange a perfume if I don’t like the scent?",
            answer:
                "For hygiene reasons, opened bottles cannot be exchanged. However, we recommend trying our tester sizes before purchasing a full bottle.",
        },
        {
            id: 31,
            question: "What if I received the wrong perfume?",
            answer:
                "If you receive the wrong item, contact us immediately. We’ll arrange a free replacement and cover return shipping.",
        },
        {
            id: 32,
            question: "Do you offer gift returns?",
            answer:
                "Yes, gift recipients can return unopened perfumes in exchange for store credit or a different fragrance.",
        },
    ],
    support: [
        {
            id: 33,
            question: "Do you provide fragrance consultation?",
            answer:
                "Yes, our fragrance experts can help you select the perfect scent based on your preferences and occasion.",
        },
        {
            id: 34,
            question: "Can I contact customer service for help?",
            answer:
                "Yes, our customer support team is available via live chat, email, and phone from Monday to Saturday, 9 AM – 9 PM.",
        },
        {
            id: 35,
            question: "Do you offer after-sales support?",
            answer:
                "Yes, we assist with order tracking, returns, and fragrance recommendations even after your purchase.",
        },
        {
            id: 36,
            question: "Can I request a custom fragrance?",
            answer:
                "Yes, Mubbits Perfume Company offers exclusive customization services for bulk and corporate clients. Contact us for details.",
        },
    ],
};
