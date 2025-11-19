import { act } from "react";
import type { FormData } from "../types";

export type ActivityActions = {
  type: "SAVE_ACTIVITY";
  payload: { newActivity: FormData };
};

type ActivityState = {
  activities: FormData[];
};

export const inicialState: ActivityState = {
  activities: [],
};

export const ActivityReducer = (
  state: ActivityState = inicialState,
  action: ActivityActions
) => {
  if (action.type === "SAVE_ACTIVITY") {
    console.log(action.payload.newActivity);

    return {
      ...state,
      activities: [...state.activities, action.payload.newActivity],
    };
  }

  return state;
};
