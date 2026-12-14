"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { toast } from "sonner";
import { filterSkillSuggestions, highlightedSuggestion } from "./autocomplete-model";

export interface AutocompleteProps {
  suggestions: string[];
  existingNames: string[];
  onAdd: (name: string) => void;
  placeholder: string;
}

interface Navigation {
  suggestions: string[];
  highlightedIndex: number;
  inputValue: string;
  isOpen: boolean;
  highlight: (index: number) => void;
  open: (open: boolean) => void;
  add: (value: string) => void;
}

function navigateSuggestions(event: KeyboardEvent, state: Navigation) {
  if (event.nativeEvent.isComposing) return;
  const { suggestions, highlightedIndex } = state;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    if (suggestions.length === 0) return;
    event.preventDefault();
    state.open(true);
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const next = highlightedIndex + direction;
    state.highlight(next < 0 ? suggestions.length - 1 : next % suggestions.length);
  } else if (event.key === "Enter") {
    event.preventDefault();
    const selected = state.isOpen ? highlightedSuggestion(suggestions, highlightedIndex) : undefined;
    state.add(selected ?? state.inputValue);
  } else if (event.key === "Escape" || event.key === "Tab") {
    state.open(false);
    state.highlight(-1);
  }
}

export function useAutocomplete({ suggestions, existingNames, onAdd }: AutocompleteProps) {
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const filtered = useMemo(() => filterSkillSuggestions(suggestions, existingNames, inputValue),
    [suggestions, existingNames, inputValue]);

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", closeOutside);
    return () => { document.removeEventListener("mousedown", closeOutside); };
  }, []);

  function add(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (existingNames.some((existing) => existing.toLowerCase() === trimmed.toLowerCase())) {
      toast.error("Dieser Skill ist bereits vorhanden");
      return;
    }
    onAdd(trimmed);
    setInputValue("");
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  }

  function change(value: string) {
    setInputValue(value);
    setIsOpen(true);
    setHighlightedIndex(-1);
  }
  const onKeyDown = (event: KeyboardEvent) => {
    navigateSuggestions(event, { suggestions: filtered, highlightedIndex, inputValue, isOpen,
      highlight: setHighlightedIndex, open: setIsOpen, add });
  };
  return { inputValue, isOpen, highlightedIndex, inputRef, containerRef, filtered,
    add, change, onKeyDown, setIsOpen, setHighlightedIndex };
}
