import React, { useEffect, useState } from "react";
import { Box, Grid, Card, CardMedia, CardContent, Typography, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { addToCart } from "../../assets/redux/cartSlice";


export default function MenGarments() {
    const dispatch = useDispatch();
    const [menProducts, setMenProducts] = useState([]);

    useEffect(() => {
        async function fetchMenProducts() {
            try {
                const response = await fetch("http://localhost:3000/men");
                const data = await response.json();
                setMenProducts(data);
            } catch (error) {
                console.error("Error fetching men products:", error);
            }
        }

        fetchMenProducts();
    }, []);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
                Men's Garments
            </Typography>

            <Grid container spacing={3}>
                {menProducts.map((product) => (
                    <Grid item xs={12} sm={6} md={4} key={product.id}>
                        <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
                            <CardMedia
                                component="img"
                                height="240"
                                image={product.image}
                                alt={product.title}
                            />

                            <CardContent>
                                <Typography variant="h6">{product.title}</Typography>

                                <Typography sx={{ fontWeight: "bold", mb: 2 }}>
                                    ₹{product.price}
                                </Typography>

                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={() => handleAddToCart(product)}
                                >
                                    Add to Cart
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}