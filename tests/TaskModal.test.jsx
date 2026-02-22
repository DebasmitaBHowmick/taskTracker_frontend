import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TaskModal from "../src/components/TaskModal";

describe("TaskModal", () => {

  
  // CREATE MODE
 
  it("shows 'New Task' when creating", () => {
    render(
      <TaskModal
        task={{}}                // no id → create mode
        onSave={jest.fn()}
        onClose={jest.fn()}
        loading={false}
      />
    );

    expect(screen.getByText("New Task")).toBeInTheDocument();
    expect(screen.getByText("Create Task")).toBeInTheDocument();
  });


  // EDIT MODE
 
  it("shows 'Edit Task' when task has id", () => {
    const task = {
      id: 1,
      title: "Existing Task",
      description: "Some description",
      status: "PENDING",
    };

    render(
      <TaskModal
        task={task}
        onSave={jest.fn()}
        onClose={jest.fn()}
        loading={false}
      />
    );

    expect(screen.getByText("Edit Task")).toBeInTheDocument();
    expect(screen.getByText("Save Changes")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Existing Task")).toBeInTheDocument();
  });

 
  // VALIDATION

  it("shows error if title is empty", () => {
    render(
      <TaskModal
        task={{}}
        onSave={jest.fn()}
        onClose={jest.fn()}
        loading={false}
      />
    );

    fireEvent.click(screen.getByText("Create Task"));

    expect(screen.getByText("Title is required")).toBeInTheDocument();
  });

 
  // SUCCESSFUL SUBMIT
 
  it("calls onSave with correct data", () => {
    const onSave = jest.fn();

    render(
      <TaskModal
        task={{}}
        onSave={onSave}
        onClose={jest.fn()}
        loading={false}
      />
    );

    fireEvent.change(
      screen.getByPlaceholderText("What needs to be done?"),
      { target: { value: "My Task" } }
    );

    fireEvent.click(screen.getByText("Create Task"));

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "My Task",
        status: "PENDING",
      })
    );
  });


  it("calls onClose when Cancel is clicked", () => {
    const onClose = jest.fn();

    render(
      <TaskModal
        task={{}}
        onSave={jest.fn()}
        onClose={onClose}
        loading={false}
      />
    );

    fireEvent.click(screen.getByText("Cancel"));

    expect(onClose).toHaveBeenCalled();
  });


  // LOADING STATE
 
  it("shows 'Saving...' when loading", () => {
    render(
      <TaskModal
        task={{}}
        onSave={jest.fn()}
        onClose={jest.fn()}
        loading={true}
      />
    );

    expect(screen.getByText("Saving...")).toBeInTheDocument();
  });

});