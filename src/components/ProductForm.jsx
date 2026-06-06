import {TextField, Button, Stack} from "@mui/material";
import { useState } from "react";

export default function ProductForm({ onSubmit, initialData }) {
  const [name, setName] = useState(initialData?.name || "");
  const [price, setPrice] = useState(initialData?.price || "");
  const [image, setImage] = useState(initialData?.image || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !image) {
      alert("Por favor, completa todos los campos");
      return;
    }
    onSubmit({ name, price: Number(price), image });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          label="Precio"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <TextField
          label="Imagen"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <Button type="submit" variant="contained">
          Guardar
        </Button>
      </Stack>
    </form>
  );
}
