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
  const { loading: isLoading, ...buttonProps } = props;

  return (
    <BaseButton
      {...buttonProps}
      type={props.type ?? "button"}
      disabled={isLoading || props.disabled}
      className={cn(
        styles.button,
        { [styles.loading]: isLoading },
        props.className,
      )}
    >
      <span className={styles.content}>{props.children}</span>
      {isLoading && <CircleNotchIcon className={styles.spinner} size={20} />}
    </BaseButton>
  );
}
