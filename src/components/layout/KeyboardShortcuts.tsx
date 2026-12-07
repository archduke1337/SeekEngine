'use client'

/**
 * KeyboardShortcuts — toggled by "?" anywhere outside inputs.
 *
 * Built on HeroUI Modal so the overlay gets a real focus trap, scroll lock,
 * Escape handling and aria-modal semantics (the previous implementation only
 * had role="dialog" and a backdrop click handler). Colours come from theme
 * tokens instead of hardcoded zinc/white, so it follows light and dark themes.
 */

import { useEffect, useState } from 'react'
import { Button, Kbd, Modal, Separator, Typography } from '@heroui/react'

const SHORTCUT_GROUPS = [
  {
    label: 'Navigation',
    items: [
      { keys: ['/'], description: 'Focus search' },
      { keys: ['Esc'], description: 'Close / blur' },
      { keys: ['?'], description: 'Toggle this overlay' },
    ],
  },
  {
    label: 'Search',
    items: [
      { keys: ['Tab'], description: 'Accept suggestion' },
      { keys: ['↑', '↓'], description: 'Navigate suggestions' },
      { keys: ['Enter'], description: 'Search' },
    ],
  },
]

export default function KeyboardShortcuts() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '?' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !(document.activeElement as HTMLElement | null)?.matches?.(
          'input, textarea, select, [contenteditable="true"]'
        )
      ) {
        e.preventDefault()
        setOpen((value) => !value)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <Modal isOpen={open} onOpenChange={setOpen}>
      <Modal.Backdrop variant="blur">
        <Modal.Container placement="center">
          <Modal.Dialog aria-label="Keyboard shortcuts" className="sm:max-w-sm">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Keyboard shortcuts</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="space-y-4">
              {SHORTCUT_GROUPS.map((group) => (
                <div key={group.label}>
                  <Typography type="body-xs" color="muted" className="mb-2 font-semibold uppercase tracking-wider">
                    {group.label}
                  </Typography>
                  <div className="space-y-1.5">
                    {group.items.map((shortcut) => (
                      <div
                        key={shortcut.description}
                        className="flex items-center justify-between py-1"
                      >
                        <Typography type="body-sm" className="text-foreground/80">
                          {shortcut.description}
                        </Typography>
                        <div className="flex gap-1">
                          {shortcut.keys.map((key) => (
                            <Kbd key={key}>{key}</Kbd>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </Modal.Body>

            <Separator />
            <Modal.Footer className="justify-center">
              <Typography type="body-xs" color="muted">
                Press <Kbd className="mx-1">?</Kbd> anywhere to toggle
              </Typography>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  )
}
