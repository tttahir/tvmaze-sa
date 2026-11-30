import { Button } from "uikit/Button/Button";
import type { BreadcrumbsProps } from "./types";
import styles from "./Breadcrumbs.module.css";

export function Breadcrumbs(props: BreadcrumbsProps) {
  return (
    <nav>
      <ol className={styles.breadcrumbs}>
        <li>
          <Button className={styles.home} onClick={props.onHomeClick}>
            Главная
          </Button>
        </li>
        <li>
          <span>·</span>
          <span>Избранное</span>
        </li>
      </ol>
    </nav>
  );
}
