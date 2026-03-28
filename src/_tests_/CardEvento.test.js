import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CardEvento from "../components/CardEvento.jsx";

describe("CardEvento Component", () => {
  const mockEvento = {
    id: "1",
    title: "Evento Teste",
    description: "Descrição teste",
    date: "2026-03-18",
    location: "Local teste",
    category: "Categoria teste",
    image: "https://via.placeholder.com/150",
  };

  test("renderiza as informações do evento", () => {
    render(
      <MemoryRouter>
        <CardEvento
          {...mockEvento}
          evento={mockEvento}
          onDelete={() => {}}
          iniciarEdit={() => {}}
        />
      </MemoryRouter>
    );

    expect(screen.getByText(/Evento Teste/i)).toBeInTheDocument();
    expect(screen.getByText(/Descrição teste/i)).toBeInTheDocument();
    expect(screen.getByText(/2026-03-18/i)).toBeInTheDocument();
    expect(screen.getByText(/Local teste/i)).toBeInTheDocument();
    expect(screen.getByText(/Categoria teste/i)).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("src", mockEvento.image);
  });

  test("botão de excluir chama função onDelete", () => {
    const mockDelete = jest.fn();

    render(
      <MemoryRouter>
        <CardEvento
          {...mockEvento}
          evento={mockEvento}
          onDelete={mockDelete}
          iniciarEdit={() => {}}
        />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/Excluir/i));

    expect(mockDelete).toHaveBeenCalledTimes(1);
    expect(mockDelete).toHaveBeenCalledWith(mockEvento.id);
  });
});
