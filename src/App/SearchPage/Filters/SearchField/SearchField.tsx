import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { Button } from "uikit/Button/Button";
import { Input } from "uikit/Input/Input";
import { usePresenter } from "./logic/usePresenter";
import styles from "./SearchField.module.css";

export function SearchField() {
  const { query, hasQuery, inputRef, handleQueryChange, handleClearQuery } =
    usePresenter();

  return (
    <div role="search">
      <div className={styles.field}>
        <MagnifyingGlassIcon className={styles.icon} size={22} />
        <Input
          ref={inputRef}
          id="show-search"
          type="search"
          name="query"
          placeholder="Введите название шоу…"
          value={query}
          onChange={handleQueryChange}
          autoComplete="off"
          spellCheck={false}
        />
        {hasQuery && (
          <Button className={styles.clearButton} onClick={handleClearQuery}>
            <XIcon size={20} />
          </Button>
        )}
      </div>
    </div>
  );
}
