import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe('App', () => {

  it('renders with initial count of 0', () => {
    render(<App />)

    const display = screen.getByTestId('count-display')
    expect(display).toHaveTextContent('count is 0')
  })

})
