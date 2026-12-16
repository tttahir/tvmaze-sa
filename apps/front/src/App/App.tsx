import { Outlet } from "react-router";
import { Header } from "App/Header/Header";
import { ToastProvider } from "App/ToastProvider/ToastProvider";
import { Toast } from "uikit/Toast/Toast";
import { usePresenter } from "./logic/usePresenter";
import { ServerMessageListener } from "./ServerMessageListener/ServerMessageListener";
import styles from "./App.module.css";

export default function App() {
  usePresenter();

  return (
    <ToastProvider>
      <ServerMessageListener />
      <main className={styles.page}>
        <section className={styles.search}>
          <Header />
          <Outlet />
        </section>
      </main>
      <Toast />
    </ToastProvider>
  );
}
