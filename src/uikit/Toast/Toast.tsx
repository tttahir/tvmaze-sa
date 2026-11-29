import { Toast as BaseToast } from "@base-ui/react/toast";
import styles from "./Toast.module.css";

export function Toast() {
  const { toasts } = BaseToast.useToastManager();

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className={styles.viewport}>
        {toasts.map((toast) => (
          <BaseToast.Root key={toast.id} toast={toast} className={styles.toast}>
            <BaseToast.Content>
              <BaseToast.Title className={styles.title} />
              <BaseToast.Description className={styles.description} />
            </BaseToast.Content>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}
