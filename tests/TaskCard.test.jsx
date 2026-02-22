import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TaskCard from "../src/components/TaskCard";

const mockTask = {
  id: 1,
  title: "Write unit tests",
  description: "Cover critical components",
  status: "PENDING",
};

describe("TaskCard", () => {

  it("renders title and description", () => {
    render(
      <TaskCard
        task={mockTask}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onToggle={jest.fn()}
        isAdmin={false}
      />
    );

    expect(screen.getByText("Write unit tests")).toBeInTheDocument();
    expect(screen.getByText("Cover critical components")).toBeInTheDocument();
  });

  it("shows correct badge based on status", () => {
    render(
      <TaskCard
        task={mockTask}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onToggle={jest.fn()}
        isAdmin={false}
      />
    );

    expect(screen.getByText(/Pending/i)).toBeInTheDocument();
  });

  it("calls onToggle when toggle button is clicked", () => {
    const onToggle = jest.fn();

    render(
      <TaskCard
        task={mockTask}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onToggle={onToggle}
        isAdmin={false}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /toggle/i })
    );

    expect(onToggle).toHaveBeenCalledWith(mockTask);
  });

  it("shows user name only for admin", () => {
    const taskWithUser = {
      ...mockTask,
      user: { name: "Alice" }
    };

    const { rerender } = render(
      <TaskCard
        task={taskWithUser}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onToggle={jest.fn()}
        isAdmin={false}
      />
    );

    // Not admin → should not see user
    expect(screen.queryByText("Alice")).not.toBeInTheDocument();

    // Admin → should see user
    rerender(
      <TaskCard
        task={taskWithUser}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
        onToggle={jest.fn()}
        isAdmin={true}
      />
    );

    expect(screen.getByText("Alice")).toBeInTheDocument();
  });

});