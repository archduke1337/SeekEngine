'use client'

/**
 * SearchBar — HeroUI `SearchField` + suggestion/history panels.
 *
 * The field itself is HeroUI's SearchField (search icon, clear button, Enter
 * submit, React Aria semantics) so focus rings, disabled state and the clear
 * affordance come from the design system instead of being re-implemented.
 *
 * The two panels stay custom because they are combobox behaviour rather than
 * field chrome: an ARIA listbox wired to the input via aria-activedescendant.
 */

import { useEffect, useRef, useState, useCallback, memo, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SearchField } from '@heroui/react'
import { Clock } from 'lucide-react'
import { useSearch } from '../../hooks/useSearch'
import { useSearchHistory } from '../../hooks/useSearchHistory'
import LivingIcon from '../shared/LivingIcon'

export default memo(function SearchBar({
  autoFocus = false,
  onTyping,
}: {
  autoFocus?: boolean
  onTyping?: (isTyping: boolean) => void
}) {
  const {
    query,
    suggestions,
    prediction,
    isLoading,
    updateQuery,
    handleSearch,
  } = useSearch()

  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [removingQuery, setRemovingQuery] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const { history, removeEntry } = useSearchHistory()

  const panelStyle = useMemo(
    () => ({
      background: 'var(--dropdown-surface)',
      backdropFilter: 'blur(40px)',
      boxShadow: 'var(--dropdown-shadow)',
      maxHeight: '60vh',
      overflowY: 'auto' as const,
    }),
    []
  )

  const isCommand = query.startsWith('/')
  const isTyping = query.length > 0
  const showSuggestionsList = showSuggestions && !isCommand && suggestions.length > 0
  const showHistory = isFocused && !isTyping && !showSuggestionsList && history.length > 0

  useEffect(() => {
    onTyping?.(isTyping)
  }, [isTyping, onTyping])

  const submit = useCallback(
    (value: string) => {
      const next = value.trim()
      if (!next) return
      handleSearch(next)
      setShowSuggestions(false)
      setSelectedIndex(-1)
    },
    [handleSearch]
  )

  // "/" focuses the field from anywhere on the page
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const active = document.activeElement as HTMLElement | null
      const inEditable = !!active?.matches(
        'input, textarea, select, [contenteditable="true"]'
      )
      if (e.key === '/' && !inEditable) {
        e.preventDefault()
        document.getElementById('seek-search-input')?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  // Close the panels on outside click
  useEffect(() => {
    if (!showSuggestions && !isFocused) return
    function onClickOutside(event: MouseEvent) {
      const target = event.target as Node
      if (panelRef.current?.contains(target)) return
      setShowSuggestions(false)
      setIsFocused(false)
      setSelectedIndex(-1)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [showSuggestions, isFocused])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        const picked = selectedIndex >= 0 ? suggestions[selectedIndex] : undefined
        submit(picked ?? query)
      } else if (e.key === 'ArrowDown' && suggestions.length > 0) {
        e.preventDefault()
        setShowSuggestions(true)
        setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev))
      } else if (e.key === 'ArrowUp' && suggestions.length > 0) {
        e.preventDefault()
        setShowSuggestions(true)
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1))
      } else if (e.key === 'Escape') {
        setShowSuggestions(false)
        setSelectedIndex(-1)
      } else if (e.key === 'Tab' && prediction && prediction !== query) {
        e.preventDefault()
        updateQuery(prediction)
      }
    },
    [prediction, query, selectedIndex, submit, suggestions, updateQuery]
  )

  return (
    <div ref={panelRef} className="relative w-full">
      <SearchField
        aria-label="Search query"
        value={query}
        onChange={(value) => {
          updateQuery(value)
          setShowSuggestions(value.trim().length > 0)
          setSelectedIndex(-1)
        }}
        onSubmit={() => submit(selectedIndex >= 0 ? suggestions[selectedIndex] ?? query : query)}
        onClear={() => {
          updateQuery('')
          setSelectedIndex(-1)
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        isDisabled={false}
        autoFocus={autoFocus}
        fullWidth
      >
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input
            id="seek-search-input"
            placeholder="Search anything…"
            spellCheck={false}
            autoComplete="off"
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showSuggestionsList}
            aria-controls="seek-search-listbox"
            aria-activedescendant={
              selectedIndex >= 0 ? `seek-search-option-${selectedIndex}` : undefined
            }
          />
          <SearchField.ClearButton aria-label="Clear search" />
        </SearchField.Group>
      </SearchField>

      {/* Typing feedback + keyboard hints */}
      <div className="mt-3 flex min-h-[20px] items-center justify-between px-1">
        <div className="flex items-center gap-2">
          {isTyping && isLoading && (
            <LivingIcon size="w-3 h-3" />
          )}
          {prediction && prediction !== query && (
            <span className="truncate text-[11px] text-muted">
              <kbd className="mr-1.5 rounded bg-foreground/[0.04] px-1 py-0.5 text-[10px] text-muted">
                Tab
              </kbd>
              {prediction}
            </span>
          )}
        </div>
        {!isTyping && (
          <div className="hidden items-center gap-3 text-[11px] text-muted sm:flex" aria-hidden="true">
            <span className="flex items-center gap-1.5">
              <kbd className="inline-flex h-5 min-w-[24px] items-center justify-center rounded bg-foreground/[0.04] px-1 text-[10px]">/</kbd>
              to focus
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="inline-flex h-5 min-w-[24px] items-center justify-center rounded bg-foreground/[0.04] px-1 text-[10px]">↵</kbd>
              to search
            </span>
          </div>
        )}
      </div>

      {/* Suggestion listbox */}
      <AnimatePresence>
        {showSuggestionsList && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full z-40 overflow-hidden rounded-2xl"
          >
            <div
              id="seek-search-listbox"
              role="listbox"
              aria-label="Search suggestions"
              className="overflow-hidden rounded-2xl"
              style={panelStyle}
            >
              <div className="flex items-center gap-2 border-b border-separator px-4 py-2.5">
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted">
                  suggestions
                </span>
              </div>
              {suggestions.slice(0, 10).map((suggestion, index) => (
                <div
                  key={`${suggestion}-${index}`}
                  id={`seek-search-option-${index}`}
                  role="option"
                  aria-selected={index === selectedIndex}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    submit(suggestion)
                  }}
                  className={`cursor-pointer px-4 py-3 text-sm transition-colors ${
                    index === selectedIndex ? 'bg-accent/10' : 'hover:bg-foreground/[0.03]'
                  }`}
                >
                  {suggestion.toLowerCase().startsWith(query.toLowerCase()) ? (
                    <>
                      <span className="font-semibold text-foreground">{query}</span>
                      <span className="text-muted">{suggestion.slice(query.length)}</span>
                    </>
                  ) : (
                    <span className="text-foreground/80">{suggestion}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* History */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full z-40 overflow-hidden rounded-2xl"
          >
            <div className="overflow-hidden rounded-2xl" style={panelStyle}>
              <div className="flex items-center gap-2 border-b border-separator px-4 py-2.5">
                <Clock className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted">
                  recent
                </span>
              </div>
              {history.slice(0, 8).map((entry) => (
                <div key={entry.timestamp} className="group relative">
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault()
                      submit(entry.query)
                    }}
                    className="flex min-h-[44px] w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-foreground/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                    <span className="flex-1 truncate text-muted">{entry.query}</span>
                  </button>
                  {removingQuery === entry.query ? (
                    <button
                      type="button"
                      aria-label={`Remove ${entry.query} from history`}
                      onClick={() => {
                        removeEntry(entry.query)
                        setRemovingQuery(null)
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                      ✕
                    </button>
                  ) : (
                    <button
                      type="button"
                      aria-label={`Remove ${entry.query} from history`}
                      onClick={() => setRemovingQuery(entry.query)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-muted opacity-0 transition-opacity hover:text-destructive focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus group-hover:opacity-100"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
})
