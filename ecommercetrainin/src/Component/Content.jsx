import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import bgimage from "../assets/bgimage.jpg";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Showroom from "../assets/Showroom.png";

const cards = [
    { id: 1, title: "Men", description: "Shirts / Pants / Casuals / Formals", path: "/men" },
    { id: 2, title: "Women", description: "Traditional / Modern / Casuals", path: "/women" },
    { id: 3, title: "Kids", description: "Infants / Boys / Girls", path: "/kids" },
    { id: 4, title: "Silks", description: "Kancheepuram / Banaras", path: "/silks" },
    { id: 5, title: "Wedding Wear", description: "Bridal & Groom Collections", path: "/weddingwear" },
    { id: 6, title: "Accessories", description: "Belts / Hats / Watches", path: "/accessories" }
];

export default function SelectActionCard() {
    const navigate = useNavigate();
    const location = useLocation();
    const APP_BAR_HEIGHT = 70;

    // scroll to section
    useEffect(() => {
        if (location.state?.scrollTo) {
            const element = document.getElementById(location.state.scrollTo);
            if (element) {
                const top =
                    element.getBoundingClientRect().top + window.scrollY - APP_BAR_HEIGHT;

                window.scrollTo({ top, behavior: "smooth" });
            }
        }
    }, [location.state]);

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                backgroundImage: `url(${bgimage})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >
            {/* Home */}
            <Box sx={{ textAlign: "center", mt: 3, background: "orange", color: "white" }}>
                <Typography variant="h2" fontWeight="bold">
                    VESTA
                </Typography>

                <img
                    src={Showroom}
                    alt="showroom"
                    style={{ width: "900px", borderRadius: 10, marginTop: 20 }}
                />
            </Box>

            {/* Products */}
            <Grid container spacing={4} justifyContent="center" sx={{ mt: 5, px: 3 }}>
                {cards.map((card) => (
                    <Grid item key={card.id} xs={12} sm={6} md={3}>
                        <Card
                            onClick={() => navigate(card.path)}  // ✅ clean navigation
                            sx={{
                                height: 130,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                borderRadius: 2,
                                cursor: "pointer"
                            }}
                        >
                            <CardActionArea sx={{ background: "#1a559e", height: "100%" }}>
                                <CardContent sx={{ textAlign: "center" }}>
                                    <Typography variant="h6" color="white">
                                        {card.title}
                                    </Typography>

                                    <Typography variant="body2" color="white">
                                        {card.description}
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* About */}
            <Box sx={{ p: 4, color: "white", background: "orange", mt: 6 }}>
                <Typography variant="h3">About Us</Typography>
                <Typography mt={1}>
                    VESTA is your trusted store for premium clothing and accessories...
                </Typography>
            </Box>

            {/* Contact */}
            <Box sx={{ p: 4, color: "white", background: "orange" }}>
                <Typography variant="h3">Contact Us</Typography>
                <Typography mt={1}>Email: support@vesta.com</Typography>
            </Box>
        </Box>
    );
}