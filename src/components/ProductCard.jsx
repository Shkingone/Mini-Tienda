import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";


export default function ProductCard({ product }) {
  
  return (
    <Card>
      <CardMedia
        componet="img"
        height="200"
        image={product.image}
        alt={product.name}
      />

      <CardContent>
        <Typography variant="h6">{product.name}</Typography>

        <Typography variant="h5" color="sucess.main">
          R$ {product.price}
        </Typography>

        <Button
          component={Link}
          to={`/product/${product.id}`}
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
        >
          Ver producto
        </Button>
      </CardContent>
    </Card>
  );
}
