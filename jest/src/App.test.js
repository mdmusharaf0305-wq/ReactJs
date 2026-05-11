
import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./Greetings/Greetings", () => {
    return () => <div>Mocked Greeting</div>;
});

test("render App component", () => {
    render(<App />);
    const element = screen.getByText("App Component");
    expect(element).toBeInTheDocument();
});

test("render mocked greeting component ", () => {
    render(<App />);
    const header = screen.getByText("Mocked Greeting");
    expect(header).toBeInTheDocument();
})