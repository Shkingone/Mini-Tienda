import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PageContainer from "../components/PageContainer";
import { getProductById } from "../services/productService";
import { Card, CardMedia, Typography } from "@mui/material";
import Loader from "../components/Loader";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Product() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return (
      <MainLayout>
        <PageContainer>
          <Typography variant="h5">Producto no encontrado</Typography>
        </PageContainer>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <PageContainer>
        <Card sx={{ p: 4, mt: 4 }}>
          <CardMedia
            component="img"
            height="400"
            image={product.image}
            alt={product.name}
            sx={{
              borderRadius: 2,
              objectFit: "cover",
            }}
          />
          <Button
            component={Link}
            to={`/edit/${product.id}/`}
            variant="contained"
            sx={{ mt: 3 }}
          >
            Editar
          </Button>

          <Button color="error" 
           variant="outlined"
           sx={{ mt: 3, ml: 2 }}>
            Eliminar
          </Button>

          <Typography variant="h4" fontWeight="bold" mt={4}>
            {product.name}
          </Typography>

          <Typography variant="h5" color="success.main" mt={2}>
            R$ {Number(product.price).toFixed(2)}
          </Typography>

          {product.description && (
            <Typography variant="body1" mt={3}>
              {product.description}
            </Typography>
          )}
        </Card>
      </PageContainer>
    </MainLayout>
  );
}
