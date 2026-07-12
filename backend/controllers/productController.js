import pool from '../database/db.js';

export const getProducts = async (req, res) => {
    try {
        const products = await pool.query(`
            SELECT * FROM products
            ORDER BY create_at DESC
            `);
        // console.log("fetched Products", products);

        res.status(200).json({ success: true, data: products })
    } catch (error) {
        console.log("Error getProducts function", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const createProduct = async (req, res) => {
    console.log("Request body:", req.body);
    const { name, image ,price } = req.body

    if (!name || !image || !price) {
        return res.status(400).json({ success: false, message: "All field are required" 
        });
    }

    try {
        const newProduct = await pool.query(`
            INSERT INTO products (name, image, price)
            VALUES ($1, $2, $3)
            RETURNING *
            `,
            [name, image, price]
        )
        // console.log("new product added:", newProduct);
        res.status(201).json({ success: true, data: newProduct.rows[0] });


    } catch (error) {
        console.log("Error in CreateProducts function", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const getProduct = async (req, res) => {
    const { id } = req.params

    try {
        const product = await pool.query(`
            SELECT * FROM products WHERE id=$1`,
            [id]
        );

        if (product.rows.length === 0){
            return res.status(404).json({ success: false, message: 'Product not found'});
        }

        res.status(200).json({success: true, data: product.rows[0]});

    } catch (error) {
        console.log("Error in getProducts function", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, image } = req.body;

    try {
        const updateProduct = await pool.query(`
            UPDATE products 
            SET name=$1, price=$2, image=$3
            WHERE id = $4
            RETURNING *
            `,
            [name, price, image, id]
        );

        if (updateProduct.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.status(200).json({ success: true, data: updateProduct[0] });

    } catch (error) {
        console.log("Error in updateProducts function", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;;
    try {
        const deleteProduct = await pool.query(`
            DELETE FROM products
            WHERE id=${id}
            RETURNING *
            `);

        res.status(200).json({ success: true, data: deleteProduct[0] });

        if (deleteProduct.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

    } catch (error) {
        console.log("Error in deleteProduct function", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};