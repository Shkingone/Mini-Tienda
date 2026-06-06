import MainLayout from "../layouts/MainLayout";
import PageContainer from "../components/PageContainer";
import ProductForm from "../components/ProductForm";
import { createProduct } from "../services/productService";
import{useNavigate} from "react-router-dom";

export default function CreateProduct() {
  const navigate = useNavigate();
  const handleSubmit = async (data) => {
    try {
      await createProduct(data);
      console.log("Producto creado");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <MainLayout>
      <PageContainer>
        <h1>Crear Producto</h1>

        <ProductForm onSubmit={handleSubmit} />
      </PageContainer>
    </MainLayout>
  );
}
