import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/Login.jsx";

describe("Login Component", () => {
  test("renderiza inputs e botão", () => {
    render(
      <MemoryRouter>
        <Login setIsAuthenticated={() => {}} />
      </MemoryRouter>
    );

    expect(screen.getByPlaceholderText(/E-mail/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Senha/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign in/i })
    ).toBeInTheDocument();
  });

  test("exibe erros de validação ao submeter vazio", async () => {
    render(
      <MemoryRouter>
        <Login setIsAuthenticated={() => {}} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    expect(
      await screen.findByText(/O e-mail é obrigatório/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/A senha é obrigatória/i)
    ).toBeInTheDocument();
  });

  test("chama setIsAuthenticated quando inputs válidos", async () => {
    const mockSetAuth = jest.fn();

    render(
      <MemoryRouter>
        <Login setIsAuthenticated={mockSetAuth} />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/E-mail/i), {
      target: { value: "teste@teste.com" },
    });

    fireEvent.change(screen.getByPlaceholderText(/Senha/i), {
      target: { value: "123456" },
    });

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await screen.findByRole("button", { name: /sign in/i });

    expect(mockSetAuth).toHaveBeenCalledTimes(1);
  });
});
