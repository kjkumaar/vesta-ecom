import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LoginIcon from '@mui/icons-material/Login';
import { useNavigate, useLocation } from 'react-router-dom'; // ✅ IMPORTS
import { useSelector } from 'react-redux';
import { Badge } from '@mui/material';

const pages = [
  { label: "Home", section: "home" },
  { label: "Products", section: "products" },
  { label: "About us", section: "about" },
  { label: "Contact us", section: "contact" }
];

const settings = [
  { label: "Your Account", action: "/account" },
  { label: "Your Orders", action: "/orders" },
  { label: "Your wishlist", action: "/wishlists" },
  { label: "Logout", action: "logout" }
];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [user, setUser] = React.useState(null); // ✅ MOVED HERE

  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, [location.pathname]);

  const cartCount = useSelector(
    (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const scrollToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const offset = -70;
      const top = element.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <AppBar position="fixed" sx={{ backgroundColor: "#1a559e" }}>
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: "space-between" }}>

          {/* 🔵 LEFT: Logo */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <AdbIcon sx={{ mr: 1 }} />
            <Typography
              variant="h6"
              onClick={() => navigate("/")}
              sx={{
                cursor: "pointer",
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "white",
              }}
            >
              VESTA
            </Typography>
          </Box>

          {/* 🟡 CENTER: Navigation (Desktop) */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
            {pages.map((page) => (
              <Button
                key={page.label}
                sx={{ color: "white" }}
                onClick={() => scrollToSection(page.section)}
              >
                {page.label}
              </Button>
            ))}
          </Box>

          {/* 🔴 RIGHT: Actions */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

            {!user ? (
              <>
                <Button
                  variant="outlined"
                  sx={{ color: "white", borderColor: "white" }}
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>

                <Button
                  variant="contained"
                  sx={{ background: "#ff9800" }}
                  onClick={() => navigate("/signup")}
                >
                  Sign Up
                </Button>
              </>
            ) : (
              <>
                <Typography sx={{ color: "white", mr: 1 }}>
                  Hi, {user.name}
                </Typography>
              </>
            )}

            <IconButton color="inherit" onClick={() => navigate("/cart")}>
              <Badge badgeContent={cartCount} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

            <IconButton onClick={(e) => setAnchorElUser(e.currentTarget)}>
              <Avatar />
            </IconButton>

            <Menu
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={() => setAnchorElUser(null)}
            >
              {settings.map((setting) => (
                <MenuItem
                  key={setting.label}
                  onClick={() => {
                    setAnchorElUser(null);

                    if (setting.action === "logout") {
                      localStorage.removeItem("token");
                      localStorage.removeItem("user");
                      setUser(null);
                    } else {
                      navigate(setting.action);
                    }
                  }}
                >
                  {setting.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>

        </Toolbar>
      </Container>

      {/* 📱 MOBILE MENU */}
      <Box sx={{ display: { xs: "flex", md: "none" }, px: 2 }}>
        <IconButton color="inherit" onClick={(e) => setAnchorElNav(e.currentTarget)}>
          <MenuIcon />
        </IconButton>
        <Menu
          anchorEl={anchorElNav}
          open={Boolean(anchorElNav)}
          onClose={() => setAnchorElNav(null)}
        >
          {pages.map((page) => (
            <MenuItem
              key={page.label}
              onClick={() => {
                setAnchorElNav(null);
                scrollToSection(page.section);
              }}
            >
              {page.label}
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </AppBar>
  );
}

export default ResponsiveAppBar;