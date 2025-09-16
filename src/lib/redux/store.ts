/* eslint-disable @typescript-eslint/no-explicit-any */
import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "./storage";
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import counterReducer from "./slices/counterSlice";
import hydrationReducer from "./slices/hydrationSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["counter"],
  // Optional: Add blacklist for slices that shouldn't be persisted
  // blacklist: ['hydration'],
};

const appReducer = {
  counter: counterReducer,
  hydration: hydrationReducer,
};

const rootReducer = (state: any, action: any) => {
  if (action.type === 'HYDRATE_STATE') {
    return {
      ...state,
      ...action.payload,
      hydration: {
        isHydrated: true,
      },
    };
  }
  
  let newState = state;
  Object.keys(appReducer).forEach(key => {
    newState = {
      ...newState,
      [key]: (appReducer as any)[key]((state as any)?.[key], action),
    };
  });
  return newState;
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const makeStore = () => {
  return configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
  });
};

export const store = makeStore();
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
