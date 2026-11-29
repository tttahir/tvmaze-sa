import type { ReactNode } from "react";
import styles from "./Message.module.css";

export type MessageProps = {
  children: ReactNode;
  type?: "error";
};

export function Message(props: MessageProps) {
  return (
    <p
      className={styles.message}
      data-type={props.type}
      role={props.type === "error" ? "alert" : "status"}
    >
      {props.children}
    </p>
  );
}
