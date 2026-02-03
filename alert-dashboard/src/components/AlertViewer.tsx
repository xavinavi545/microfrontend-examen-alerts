import { useEffect, useState } from "react";
import styled from "styled-components";

const Box = styled.div<{ type?: string }>`
  padding: 1rem;
  border-radius: 8px;
  color: white;
  background: ${({ type }) =>
    type === "exam"
      ? "#1976d2"
      : type === "task"
      ? "#2e7d32"
      : type === "cancel"
      ? "#d32f2f"
      : "#9e9e9e"};
`;

const AlertViewer = () => {
  const [alert, setAlert] = useState<{ type: string } | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent;
      setAlert(custom.detail);
    };

    window.addEventListener("academic-alert", handler);
    return () => window.removeEventListener("academic-alert", handler);
  }, []);

  if (!alert) return <div>Sin alertas</div>;

  return <Box type={alert.type}>Alerta: {alert.type}</Box>;
};

export default AlertViewer;
