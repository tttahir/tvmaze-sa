import {
  Toggle as BaseToggle,
  type ToggleProps as BaseToggleProps,
} from "@base-ui/react/toggle";
import cn from "classnames";
import styles from "./Toggle.module.css";

export function Toggle<Value extends string>(props: BaseToggleProps<Value>) {
  return (
    <BaseToggle {...props} className={cn(styles.toggle, props.className)} />
  );
}
