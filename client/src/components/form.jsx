import { useState, useEffect } from "react";
import axios from "axios";

function Form() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [notification, setNotification] = useState("");
  const [showtask, setShowtask] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (task.trim() === "") return;

    try {
      const res = await axios.post("http://localhost:5000/api/tasks", {
        task: task,
      });
      setTasks([...tasks, res.data]);
      setTask("");
      setNotification("Task added successfully");
      setTimeout(() => setNotification(""), 3000);
    } catch (err) {
      console.log(err);
    }
  };
  const toggleTask = () => setShowtask(!showtask);
  return (
    <div className="container mx-auto bg-gray-200 h-[100vh] pt-[10px] pb-[10px]">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-[80%] mx-auto my-[50%] justify-center items-center md:h-auto bg-[#fff] md:w-[50%] mx-auto  md:mt-[50px]"
      >
        <h1 className="text-2xl text-blue-300 font-sans font-bold">Todo App</h1>
        {notification && <h2>{notification}</h2>}
        <div className="flex flex-col  md:justify-between md:items-center w-[80%] mx-auto  mt-[20px]">
          <input
            className="bg-gray-100 w-[100%] md:w-[70%] p-[10px] placeholder:border-none placeholder:outline-none"
            type="text"
            name="task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task"
          />
          <button
            type="submit"
            className="bg-blue-300 text-white mt-[10px] p-[10px] cursor-pointer hover:bg-blue-500"
          >
            Add Task
          </button>
        </div>

        <button
          type="button"
          onClick={toggleTask}
          className="bg-blue-300 text-white my-[10px] p-[10px] cursor-pointer hover:bg-blue-500"
        >
          {showtask ? "Close all Task" : "Show all Tasks"}
        </button>

        {showtask &&
          tasks.map((task) => (
            <div key={task._id}>
              <p>{task.task}</p>
            </div>
          ))}
      </form>
    </div>
  );
}
export default Form;
