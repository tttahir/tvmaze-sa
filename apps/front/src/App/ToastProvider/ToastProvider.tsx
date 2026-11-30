import { Toast as BaseToast } from "@base-ui/react/toast";
import { toastManager } from "uikit/Toast/logic/toastManager";
import type { ToastProviderProps } from "./types";

export function ToastProvider(props: ToastProviderProps) {
  return (
    <BaseToast.Provider toastManager={toastManager} timeout={3000}>
      {props.children}
    </BaseToast.Provider>
  );
}
