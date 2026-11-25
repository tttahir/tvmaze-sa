import {
  ToggleGroup as BaseToggleGroup,
  type ToggleGroupProps as BaseToggleGroupProps,
} from "@base-ui/react/toggle-group";
import cn from "classnames";
import styles from "./ToggleGroup.module.css";

export function ToggleGroup<Value extends string>(
  props: BaseToggleGroupProps<Value>,
) {
  return (
    <BaseToggleGroup {...props} className={cn(styles.group, props.className)} />
  );
}
