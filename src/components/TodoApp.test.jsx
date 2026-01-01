import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoApp from "./TodoApp";

describe("TodoApp", () => {
  it("renders the input field and add button", () => {
    render(<TodoApp />);
    expect(screen.getByTestId("todo-input")).toBeInTheDocument();
    expect(screen.getByTestId("add-button")).toBeInTheDocument();
  });

  it("displays empty message when there are no todos", () => {
    render(<TodoApp />);
    expect(screen.getByTestId("empty-message")).toBeInTheDocument();
    expect(
      screen.getByText("No todos yet. Add one above!")
    ).toBeInTheDocument();
  });

  it("adds a todo when clicking the add button", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    await user.type(input, "Test Todo");
    await user.click(addButton);

    expect(screen.getByText("Test Todo")).toBeInTheDocument();
    expect(input.value).toBe("");
  });

  it("adds a todo when pressing Enter key", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");

    await user.type(input, "Test Todo");
    await user.keyboard("{Enter}");

    expect(screen.getByText("Test Todo")).toBeInTheDocument();
    expect(input.value).toBe("");
  });

  it("does not add empty todos", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    await user.type(input, "   ");
    await user.click(addButton);

    expect(screen.getByTestId("empty-message")).toBeInTheDocument();
  });

  it("displays multiple todos", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    await user.type(input, "Todo 1");
    await user.click(addButton);
    await user.type(input, "Todo 2");
    await user.click(addButton);
    await user.type(input, "Todo 3");
    await user.click(addButton);

    expect(screen.getByText("Todo 1")).toBeInTheDocument();
    expect(screen.getByText("Todo 2")).toBeInTheDocument();
    expect(screen.getByText("Todo 3")).toBeInTheDocument();
  });

  it("deletes a todo when clicking the cross button", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    await user.type(input, "Todo to delete");
    await user.click(addButton);

    const todoText = screen.getByText("Todo to delete");
    expect(todoText).toBeInTheDocument();

    const deleteButton = screen.getByTestId(/delete-button-/);
    await user.click(deleteButton);

    expect(todoText).not.toBeInTheDocument();
    expect(screen.getByTestId("empty-message")).toBeInTheDocument();
  });

  it("can add and delete multiple todos correctly", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const addButton = screen.getByTestId("add-button");

    // Add three todos
    await user.type(input, "Todo 1");
    await user.click(addButton);
    await user.type(input, "Todo 2");
    await user.click(addButton);
    await user.type(input, "Todo 3");
    await user.click(addButton);

    expect(screen.getByText("Todo 1")).toBeInTheDocument();
    expect(screen.getByText("Todo 2")).toBeInTheDocument();
    expect(screen.getByText("Todo 3")).toBeInTheDocument();

    // Delete the middle one
    const deleteButtons = screen.getAllByTestId(/delete-button-/);
    await user.click(deleteButtons[1]);

    expect(screen.getByText("Todo 1")).toBeInTheDocument();
    expect(screen.queryByText("Todo 2")).not.toBeInTheDocument();
    expect(screen.getByText("Todo 3")).toBeInTheDocument();
  });
});
