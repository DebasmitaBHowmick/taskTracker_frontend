

import axios from "axios";
import { getTasks,createTask,updateTask, deleteTask, loginUser} from "../src/services/api";

// Mock axios
jest.mock("axios");

describe("API Service", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // -----------------------------
  // TASKS
  // -----------------------------

  it("getTasks should call GET /tasks and return tasks", async () => {
    const mockTasks = [
      { id: 1, title: "Test", status: "PENDING" }
    ];

    axios.get.mockResolvedValue({ data: mockTasks });

    const result = await getTasks("fake-token");

    expect(axios.get).toHaveBeenCalled();
    expect(result).toEqual(mockTasks);
  });

  it("createTask should call POST /tasks", async () => {
    const newTask = {
      title: "New Task",
      description: "",
      status: "PENDING"
    };

    axios.post.mockResolvedValue({
      data: { id: 2, ...newTask }
    });

    const result = await createTask(newTask, "fake-token");

    expect(axios.post).toHaveBeenCalled();
    expect(result.title).toBe("New Task");
  });

  it("updateTask should call PUT /tasks/:id", async () => {
    const updatedTask = {
      id: 1,
      title: "Updated",
      status: "COMPLETED"
    };

    axios.put.mockResolvedValue({ data: updatedTask });

    const result = await updateTask(1, updatedTask, "fake-token");

    expect(axios.put).toHaveBeenCalled();
    expect(result.status).toBe("COMPLETED");
  });

  it("deleteTask should call DELETE /tasks/:id", async () => {
    axios.delete.mockResolvedValue({
      data: { message: "Deleted successfully" }
    });

    const result = await deleteTask(1, "fake-token");

    expect(axios.delete).toHaveBeenCalled();
    expect(result.message).toBe("Deleted successfully");
  });

  // -----------------------------
  // AUTH
  // -----------------------------

  it("loginUser should return token", async () => {
    axios.post.mockResolvedValue({
      data: { token: "jwt-token" }
    });

    const result = await loginUser({
      email: "test@test.com",
      password: "pass123"
    });

    expect(result.token).toBe("jwt-token");
  });

});