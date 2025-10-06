// /* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { ReactNode, useEffect } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor, RootState } from "../redux/store";
import { setHydrated } from "../redux/slices/hydrationSlice";
import GlobalLoading from "@/components/shared/ui/loading/GlobalLoading";

interface ReduxProviderProps {
  children: ReactNode;
  serverState?: Partial<RootState>;
}

export default function Providers({
  children,
  serverState,
}: ReduxProviderProps) {
  useEffect(() => {
    if (serverState) {
      store.dispatch({ type: "HYDRATE_STATE", payload: serverState });
      store.dispatch(setHydrated());
    }
  }, [serverState]);

  return (
    <Provider store={store}>
      <PersistGate loading={<GlobalLoading />} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
