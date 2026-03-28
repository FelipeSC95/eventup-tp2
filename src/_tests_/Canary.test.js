import "@testing-library/jest-dom";

describe("Canary Test.", () => {
  test("Deve retornar True para True.", () => {
    const verdade = true;

    const ehVerdade = verdade == true;

    expect(ehVerdade).toBe(true);
  });
});
