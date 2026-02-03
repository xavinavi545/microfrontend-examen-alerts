import { ReactNode } from "react";
import styled from "styled-components";

const Container = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: #f5f7fa;
  font-family: system-ui, sans-serif;
`;

const Header = styled.header`
  font-size: 1.6rem;
  font-weight: 600;
  margin-bottom: 2rem;
`;

const Grid = styled.main`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
`;

const Card = styled.section`
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

interface LayoutProps {
  left: ReactNode;
  right: ReactNode;
}

export const Layout = ({ left, right }: LayoutProps) => {
  return (
    <Container>
      <Header>Sistema de Alertas Académicas</Header>
      <Grid>
        <Card>{left}</Card>
        <Card>{right}</Card>
      </Grid>
    </Container>
  );
};
