import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import PageContainer from "../components/PageContainer";
import ProductGrid from "../components/ProductGrid";
import { Typography } from "@mui/material";
import { getProducts } from "../services/productService";
import Loader from "../components/Loader";



export default function Home() {
 
  

const [loading, setLoading] = useState(true);
const [products, setProducts] = useState([]);
 
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
    
  }, []);

  if (loading) {
    return <Loader />;
  }
if (products.length === 0) {
  return (
    <MainLayout>
      <PageContainer>
        <Typography variant="h5">
          No hay productos disponibles
        </Typography>
      </PageContainer>
    </MainLayout>
  );
}

  return (
      <MainLayout>
        <PageContainer>
        <Typography variant="h4" fontWeight="bold" mb={4}>
          Productos destacados
        </Typography>

       <ProductGrid products={products} />
      </PageContainer>
      </MainLayout>
   
  );
}
