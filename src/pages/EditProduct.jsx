import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import PageContainer from "../components/PageContainer";
import ProductForm from "../components/ProductForm";
import Loader from "../components/Loader";
import { getProductById, updateProduct } from "../services/productService";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      const product = await getProductById(id);
      setProduct(product);
      setLoading(false);
    }

    fetchProduct();
  }, [id]);

  const handleSumit = async (data) => {
    try {
      await updateProduct(id, data);

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  /* const handleUpdateProduct = async (updatedProduct) => {
    await updateProduct(id, updatedProduct);
    navigate("/products");
  }; */

  if (loading) {
    return <Loader />;
  }

    return (
    <MainLayout>
      <PageContainer>
        <ProductForm
          initialData={product}
          onSubmit={handleSumit}
        />
      </PageContainer>
    </MainLayout>
  );
}
