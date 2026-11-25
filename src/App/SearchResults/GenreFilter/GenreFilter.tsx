import { XIcon } from "@phosphor-icons/react";
import { Button } from "uikit/Button/Button";
import { Toggle } from "uikit/Toggle/Toggle";
import { ToggleGroup } from "uikit/ToggleGroup/ToggleGroup";
import { usePresenter } from "./logic/usePresenter";
import styles from "./GenreFilter.module.css";

export function GenreFilter() {
  const {
    genres,
    isVisible,
    hasSelectedGenre,
    selectedValues,
    handleValueChange,
    handleReset,
  } = usePresenter();

  if (!isVisible) return null;

  return (
    <ToggleGroup
      className={styles.filter}
      aria-label="Фильтр по жанру"
      multiple={false}
      value={selectedValues}
      onValueChange={handleValueChange}
    >
      {hasSelectedGenre && (
        <Button
          className={styles.resetButton}
          aria-label="Сбросить фильтр по жанру"
          aria-controls="search-results"
          onClick={handleReset}
        >
          <XIcon size={20} aria-hidden="true" />
        </Button>
      )}
      {genres.map((genre) => (
        <Toggle
          key={genre}
          value={genre}
          className={styles.chip}
          aria-controls="search-results"
        >
          {genre}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
