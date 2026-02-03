import styled from "styled-components";

const Button = styled.button`
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const Wrapper = styled.div`
  display: flex;
  gap: 1rem;
`;

const AlertButtons = () => {
  const send = (type: string) => {
    window.dispatchEvent(
      new CustomEvent("academic-alert", {
        detail: {
          type,
        },
      })
    );
  };

  return (
    <Wrapper>
      <Button onClick={() => send("exam")}>Examen</Button>
      <Button onClick={() => send("task")}>Tarea</Button>
      <Button onClick={() => send("cancel")}>Clase cancelada</Button>
    </Wrapper>
  );
};

export default AlertButtons;
