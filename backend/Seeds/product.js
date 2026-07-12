import { sql } from "../config/db.js";

const SAMPLE_PRODUCTS = [
    {
        "name": "Wireless Headphones",
        "price": 59.99,
        "image_url": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2lyZWxlc3MlMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
    },
    {
        "name": "Smart Watch",
        "price": 129.99,
        "image_url": "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
    },
    {
        "name": "Bluetooth Speaker",
        "price": 39.99,
        "image_url": "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ymx1ZXRvb3RoJTIwc3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
    },
    {
        "name": "Gaming Mouse",
        "price": 24.99,
        "image_url": "https://images.unsplash.com/photo-1628832307345-7404b47f1751?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nJTIwbW91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500"
    },
    {
        "name": "Portable Charger",
        "price": 19.99,
        "image_url": "https://images.unsplash.com/photo-1706275399494-fb26bbc5da63?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cG9ydGFibGUlMjBjaGFyZ2VyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"
    }
];

async function seedDatabase() {
    try {
        await sql`TRUNCATE TABLE products RESTART IDENTITY`;
        for (const product of SAMPLE_PRODUCTS) {
            await sql`
                INSERT INTO product (name, price, image)
                VALUES (${product.name}, ${product.price}, ${product.image})
            `;
        }
        console.log("Database seeded successfully");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1)
        
    }
}

seedDatabase();
