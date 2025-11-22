import { act } from "react";
import type { FormData } from "../types";

export type ActivityActions =
  | { type: "SAVE_ACTIVITY"; payload: { newActivity: FormData } }
  | { type: "SET-ACTIVEID"; payload: { id: FormData["id"] } }
  | { type: "DELETE_ACTIVITY"; payload: { id: FormData["id"] } }
  | { type: "RESET_ACTIVITIES" };

export type ActivityState = {
  activities: FormData[];
  activeId: FormData["id"];
};

const saveActivitiesToLocalStorage = (): FormData[] => {
  const savedActivities = localStorage.getItem("activities");
  return savedActivities ? JSON.parse(savedActivities) : [];
};

export const inicialState: ActivityState = {
  activities: saveActivitiesToLocalStorage(),
  activeId: "",
};

export const ActivityReducer = (
  state: ActivityState = inicialState,
  action: ActivityActions
) => {
  if (action.type === "SAVE_ACTIVITY") {
    let updatedActivities: FormData[] = [];

    if (state.activeId) {
      updatedActivities = state.activities.map((activity) =>
        activity.id === state.activeId ? action.payload.newActivity : activity
      );
      console.log("Updated Activities:", updatedActivities);
    } else {
      updatedActivities = [...state.activities, action.payload.newActivity];
    }

    return {
      ...state,
      activities: updatedActivities,
      activeId: "",
    };
  }

  if (action.type === "SET-ACTIVEID") {
    return {
      ...state,
      activeId: action.payload.id,
    };
  }

  if (action.type === "DELETE_ACTIVITY") {
    return {
      ...state,
      activities: state.activities.filter(
        (activity) => activity.id !== action.payload.id
      ),
    };
  }
  if (action.type === "RESET_ACTIVITIES") {
    return {
      activities: [],
      activeId: "",
    };
  }
  return state;
};
