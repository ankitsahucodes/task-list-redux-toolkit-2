import { createSlice } from "@reduxjs/toolkit";

export const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [
      {
        date: "07/04/2026",
        items: [
          {
            id: 1,
            task: "Get Groceries from the market",
            status: "Pending",
          },
          {
            id: 2,
            task: "Go to Gym",
            status: "Completed",
          },
          {
            id: 3,
            task: "Water the plants",
            status: "Completed",
          },
        ],
      },
      {
        date: "08/04/2026",
        items: [
          {
            id: 4,
            task: "Go to the park",
            status: "Completed",
          },
          {
            id: 5,
            task: "Get my room cleaned",
            status: "Pending",
          },
        ],
      },
    ],
  },
  reducers: {
    statusButtonPressed: (state, action) => {
      state.tasks.forEach((day) => {
        const item = day.items.find((i) => i.id === action.payload);

        if (item) {
          item.status = item.status === "Pending" ? "Completed" : "Pending";
        }
      });
    },
  },
});

export const { statusButtonPressed } = taskSlice.actions;
export default taskSlice.reducer;
