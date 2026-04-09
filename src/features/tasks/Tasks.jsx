import { useSelector, useDispatch } from "react-redux";
import { statusButtonPressed } from "./taskSlice";

const Tasks = () => {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => {
    console.log(state.tasks);
    return state.tasks;
  });
  return (
    <div>
      {tasks.tasks.map((day) => (
        <div key={day.date}>
          <h2>{day.date}</h2>
          <ul>
            {day.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <p>
                  <span>{item.task}</span>{" "}
                  <button
                    onClick={() => dispatch(statusButtonPressed(item.id))}
                  >
                    {item.status}
                  </button>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Tasks;
