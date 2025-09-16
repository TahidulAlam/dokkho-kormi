/* eslint-disable @typescript-eslint/no-explicit-any */

import { combineReducers } from "@reduxjs/toolkit";
import counterReducer from "@/lib/redux/slices/counterSlice";
import hydrationReducer from "@/lib/redux/slices/hydrationSlice";

const rootReducer = combineReducers({
  hydration: hydrationReducer,
  counter: counterReducer,
});

export const hydratedReducer = (state: any, action: any) => {
  if (action.type === 'HYDRATE_STATE') {
    return {
      ...state,
      ...action.payload, 
      hydration: {
        ...state.hydration,
        isHydrated: true,
      },
    };
  }
  return rootReducer(state, action);
};

export default hydratedReducer;