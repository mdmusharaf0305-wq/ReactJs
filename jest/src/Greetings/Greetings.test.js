
import { render, screen, fireEvent } from "@testing-library/react";
import Greetings from "./Greetings";

test("render greetings component with Hello Divya", () => {
    render(<Greetings name="Divya"/>)
    const element = screen.getByText("Hello Divya");
    expect(element).toBeInTheDocument();
});

test("do not render wrong names", () => {
    render(<Greetings name="Divya"/>)
    const element = screen.queryByText("Jhon");
    expect(element).not.toBeInTheDocument();
});

//Describe creates test suites in test file and group the related test cases
describe('Butoon related', () => {
    test("render correct greet button", () =>{
        render(<Greetings name="Musharraf"/>)
        const button = screen.getByRole("button")
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent("Greet");
    });
    
    test("mocked click event", () => {
        const mockOnClick = jest.fn();
        render(<Greetings name="Musharraf" onClick={mockOnClick} />)
        const button = screen.getByRole("button");
        fireEvent.click(button);
        expect(mockOnClick).toHaveBeenCalledTimes(1);
    })
})
