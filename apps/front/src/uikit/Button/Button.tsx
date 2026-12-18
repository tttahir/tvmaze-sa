import {
  Button as BaseButton,
  type ButtonProps as BaseButtonProps,
} from "@base-ui/react/button";
import { CircleNotchIcon } from "@phosphor-icons/react";
import cn from "classnames";
import styles from "./Button.module.css";

export interface ButtonProps extends BaseButtonProps {
  loading?: boolean;
}

export function Button(props: ButtonProps) {
  const { loading, ...buttonProps } = props;

  // Блокировка при загрузке — часть поведения кнопки.
  // Отдельный Presenter для этого преобразования пропсов избыточен.
  return (
    <BaseButton
      {...buttonProps}
      type={props.type ?? "button"}
      disabled={loading || props.disabled}
      className={cn(
        styles.button,
        { [styles.loading]: loading },
        props.className,
      )}
    >
      <span className={styles.content}>{props.children}</span>
      {loading && <CircleNotchIcon className={styles.spinner} size={20} />}
    </BaseButton>
  );
}
