import { Container } from "@mui/material";

export default function PageContainer({ children }) {
  return <Container maxWidth="lg">{children}</Container>;
}
