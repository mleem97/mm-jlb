"use client";

import { useId } from "react";
import { Plus } from "lucide-react";
import { m, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { highlightedSuggestion } from "./autocomplete-model";
import { useAutocomplete, type AutocompleteProps } from "./use-autocomplete";

type SuggestionState = Omit<ReturnType<typeof useAutocomplete>, "inputRef" | "containerRef">;

function Suggestions({ id, state }: { id: string; state: SuggestionState }) {
  return (
    <AnimatePresence>
      {state.isOpen && state.filtered.length > 0 && (
        <m.div
          id={id}
          role="listbox"
          aria-label="Skill-Vorschläge"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="absolute z-50 mt-1 w-full rounded-md border bg-popover shadow-md max-h-48 overflow-y-auto"
        >
          {state.filtered.map((suggestion, index) => (
            <button
              key={suggestion}
              id={`${id}-${index}`}
              type="button"
              role="option"
              tabIndex={-1}
              aria-selected={index === state.highlightedIndex}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors ${index === state.highlightedIndex ? "bg-accent" : ""}`}
              onMouseDown={(event) => { event.preventDefault(); }}
              onClick={() => { state.add(suggestion); }}
              onMouseEnter={() => { state.setHighlightedIndex(index); }}
            >
              {suggestion}
            </button>
          ))}
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function AutocompleteInput(props: AutocompleteProps) {
  const { inputRef, containerRef, ...state } = useAutocomplete(props);
  const listId = useId();
  const expanded = state.isOpen && state.filtered.length > 0;
  const active = expanded && highlightedSuggestion(state.filtered, state.highlightedIndex) !== undefined;
  return (
    <div ref={containerRef} className="relative">
      <div className="flex gap-2">
        <Input
          ref={inputRef}
          role="combobox"
          aria-label={props.placeholder}
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-activedescendant={active ? `${listId}-${state.highlightedIndex}` : undefined}
          value={state.inputValue}
          onChange={(event) => { state.change(event.target.value); }}
          onFocus={() => { if (state.inputValue.trim()) state.setIsOpen(true); }}
          onKeyDown={state.onKeyDown}
          placeholder={props.placeholder}
          className="flex-1"
        />
        <Button type="button" size="sm" disabled={!state.inputValue.trim()}
          onClick={() => { state.add(state.inputValue); }} className="gap-1 shrink-0">
          <Plus className="w-4 h-4" />
          Hinzufügen
        </Button>
      </div>
      <Suggestions id={listId} state={state} />
    </div>
  );
}
