import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

function normalizeOption(option) {
  return typeof option === 'string' ? { value: option, label: option } : option;
}

export default function DropdownSelect({
  id,
  label,
  value,
  options,
  onChange,
  disabled = false,
  wrapperClassName = 'w-full',
  buttonClassName = '',
  textClassName = 'text-left',
  menuClassName = '',
  renderIcon,
}) {
  const generatedId = useId();
  const buttonId = id || generatedId;
  const listboxId = `${buttonId}-listbox`;
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);
  const indicatorRef = useRef(null);
  const wasOpenRef = useRef(false);

  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);

  const normalized = options.map(normalizeOption);
  const selectedIndex = normalized.findIndex((opt) => opt.value === value);
  const selectedOption = selectedIndex >= 0 ? normalized[selectedIndex] : normalized[0];
  const [highlightedIndex, setHighlightedIndex] = useState(selectedIndex >= 0 ? selectedIndex : 0);

  const openMenu = () => {
    setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  };

  useLayoutEffect(() => {
    if (!open || !rootRef.current) return undefined;

    const updateDirection = () => {
      if (!rootRef.current) return;
      const rect = rootRef.current.getBoundingClientRect();
      const viewportHeight = document.documentElement.clientHeight;
      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;
      setOpenUpward(spaceBelow < 220 && spaceAbove > spaceBelow);
    };

    updateDirection();
    window.addEventListener('resize', updateDirection);
    window.addEventListener('scroll', updateDirection, true);
    return () => {
      window.removeEventListener('resize', updateDirection);
      window.removeEventListener('scroll', updateDirection, true);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) {
      wasOpenRef.current = false;
      return;
    }

    const activeEl = optionRefs.current[highlightedIndex];
    const indicatorEl = indicatorRef.current;
    if (activeEl && indicatorEl) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      indicatorEl.style.transition =
        !wasOpenRef.current || prefersReduced
          ? 'none'
          : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), height 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 150ms ease';
      indicatorEl.style.transform = `translateY(${activeEl.offsetTop}px)`;
      indicatorEl.style.height = `${activeEl.offsetHeight}px`;
      indicatorEl.style.opacity = '1';
    }
    wasOpenRef.current = true;
  }, [open, highlightedIndex, normalized.length]);

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
      } else if (event.key === 'Tab') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) {
      wasOpenRef.current = false;
      return;
    }

    const activeEl = optionRefs.current[highlightedIndex];
    const indicatorEl = indicatorRef.current;
    if (activeEl && indicatorEl) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      indicatorEl.style.transition =
        !wasOpenRef.current || prefersReduced
          ? 'none'
          : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), height 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 150ms ease';
      indicatorEl.style.transform = `translateY(${activeEl.offsetTop}px)`;
      indicatorEl.style.height = `${activeEl.offsetHeight}px`;
      indicatorEl.style.opacity = '1';
    }
    wasOpenRef.current = true;
  }, [open, highlightedIndex, normalized.length]);

  useEffect(() => {
    if (!open) return;
    const targetIndex = selectedIndex >= 0 ? selectedIndex : 0;
    optionRefs.current[targetIndex]?.scrollIntoView({ block: 'nearest' });
  }, [open, selectedIndex]);

  const selectOption = (option) => {
    onChange?.(option.value);
    closeMenu(true);
  };

  const moveHighlight = (delta) => {
    if (!normalized.length) return;
    const nextIndex = (highlightedIndex + delta + normalized.length) % normalized.length;
    setHighlightedIndex(nextIndex);
    optionRefs.current[nextIndex]?.focus();
    optionRefs.current[nextIndex]?.scrollIntoView({ block: 'nearest' });
  };

  const handleButtonKeyDown = (event) => {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openMenu();
      } else {
        moveHighlight(event.key === 'ArrowDown' ? 1 : -1);
      }
    } else if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      const option = normalized[highlightedIndex];
      if (option) selectOption(option);
    }
  };

  const handleListKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveHighlight(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveHighlight(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setHighlightedIndex(0);
      optionRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      const last = normalized.length - 1;
      setHighlightedIndex(last);
      optionRefs.current[last]?.focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const option = normalized[highlightedIndex];
      if (option) selectOption(option);
    }
  };

  const defaultChevron = (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
    >
      <path d="M5 7.5L10 12.5L15 7.5" />
    </svg>
  );

  return (
    <div ref={rootRef} className={`relative min-w-0 max-w-full ${open ? 'z-40' : ''} ${wrapperClassName}`}>
      <button
        ref={buttonRef}
        id={buttonId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={label || undefined}
        onClick={() => {
          if (disabled) return;
          if (open) closeMenu();
          else openMenu();
        }}
        onKeyDown={handleButtonKeyDown}
        className={`group min-w-0 max-w-full transition-[border-color,box-shadow,background-color,transform] duration-200 ease-out enabled:hover:border-accent enabled:hover:shadow-[0_4px_14px_rgba(126,47,54,0.12)] ${buttonClassName}`}
      >
        <span className={`min-w-0 flex-1 truncate ${textClassName}`}>{selectedOption?.label ?? ''}</span>
        {renderIcon ? renderIcon(open) : defaultChevron}
      </button>

      {open && !disabled && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={buttonId}
          onKeyDown={handleListKeyDown}
          onMouseLeave={() => setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0)}
          className={`absolute inset-x-0 z-50 max-h-60 w-full max-w-full overflow-y-auto rounded-2xl border border-primary bg-white p-1.5 shadow-[0_10px_28px_rgba(89,64,69,0.18)] ${
            openUpward ? 'dropdown-menu-enter-up bottom-full mb-1.5' : 'dropdown-menu-enter top-full mt-1.5'
          } ${menuClassName}`}
        >
          <li
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-1.5 top-0 rounded-xl bg-surface opacity-0 shadow-[inset_0_0_0_1px_rgba(217,79,92,0.3)]"
          />
          {normalized.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlightedIndex;
            return (
              <li key={option.value} role="presentation">
                <button
                  ref={(el) => {
                    optionRefs.current[index] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onFocus={() => setHighlightedIndex(index)}
                  onClick={() => selectOption(option)}
                  className={`relative z-10 flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs leading-snug wrap-break-word transition-colors duration-150 lg:text-sm ${
                    isSelected ? 'font-bold text-primary' : 'text-primary'
                  } ${isSelected && !isHighlighted ? 'bg-surface/50' : ''}`}
                >
                  <span
                    className={`min-w-0 flex-1 wrap-break-word transition-transform duration-200 ease-out ${
                      isHighlighted ? 'translate-x-1' : ''
                    }`}
                  >
                    {option.label}
                  </span>
                  {isSelected ? (
                    <span aria-hidden="true" className="shrink-0 text-xs font-bold text-accent">
                      ✓
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className={`shrink-0 text-sm leading-none text-accent/80 transition-all duration-200 ease-out ${
                        isHighlighted ? 'translate-x-0 opacity-100' : '-translate-x-1.5 opacity-0'
                      }`}
                    >
                      ›
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
