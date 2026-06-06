import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar 
      sx={{
        display:"flex",
        justifyContent:"space-between",
      }}>
        <Typography variant="h6">Mini Tienda</Typography>

        <div
        style={{
          display:"flex",
          gap:"10px",
        }}
        >
          <Button 
          component={Link}
          to="/"
          color="inherit"
          >
            Inicio
          </Button>
          <Button
          component={Link}
          to="/create"
          color="inherit"
          >
            Crear Producto
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}
