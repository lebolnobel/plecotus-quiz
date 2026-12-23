import * as React from 'react';
import Fuse from 'fuse.js';
import {
  GoSearch,
  GoArrowDown,
  GoArrowUp,
  GoMortarBoard,
  GoBug,
  GoFileCode,
  GoQuestion,
  GoCommandPalette,
  GoMegaphone,
  GoGear,
} from 'react-icons/go';
import { IoReturnDownBack } from 'react-icons/io5';
import { MdKeyboardOptionKey } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { usePlecotusContext } from '../../hooks/usePlecotusContext';
import { FEEDBACK, FUZE_OPTS, GITHUB, K_K, K_P } from '../../utils/constants';
import type { FuseResult } from 'fuse.js';
import { FormattedMessage, useIntl } from 'react-intl';

type OptionsType = {
  name: string;
  displayName: string;
  icon: React.ReactNode;
  shortcut: Array<React.ReactNode | string>;
  onClick: () => void;
};

const PaletteCommand = (): React.ReactNode => {
  const ref = React.useRef<HTMLDivElement | null>(null);

  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const [isOpen, setIsOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [index, setIndex] = React.useState(0);

  const intl = useIntl();
  const navigate = useNavigate();

  const { isMac, toggleDebugMode, toggleShortcutsMode, toggleSettingsMode } =
    usePlecotusContext();

  const options: Array<OptionsType> = React.useMemo(
    () => [
      {
        name: 'quiz',
        displayName: intl.formatMessage({ id: 'commands.quiz' }),
        icon: <GoMortarBoard role="presentation" />,
        shortcut: [
          isMac ? (
            <>
              <MdKeyboardOptionKey />
              <span className="sr-only">
                {intl.formatMessage({ id: 'shortcuts.OPTION' })}
              </span>
            </>
          ) : (
            intl.formatMessage({ id: 'shortcuts.ALT' })
          ),
          intl.formatMessage({ id: 'shortcuts.S' }),
        ],
        onClick: () => navigate('/quiz'),
      },
      {
        name: 'quiz-settings',
        displayName: intl.formatMessage({ id: 'commands.settings' }),
        icon: <GoGear role="presentation" />,
        shortcut: [
          isMac ? (
            <>
              <MdKeyboardOptionKey />
              <span className="sr-only">
                {intl.formatMessage({ id: 'shortcuts.OPTION' })}
              </span>
            </>
          ) : (
            intl.formatMessage({ id: 'shortcuts.ALT' })
          ),
          intl.formatMessage({ id: 'shortcuts.Q' }),
        ],
        onClick: () => !!toggleSettingsMode && toggleSettingsMode(),
      },
      {
        name: 'shortcuts',
        displayName: intl.formatMessage({ id: 'commands.shortcuts' }),
        icon: <GoQuestion role="presentation" />,
        shortcut: [intl.formatMessage({ id: 'shortcuts.?' })],
        onClick: () => !!toggleShortcutsMode && toggleShortcutsMode(),
      },
      {
        name: 'feedback',
        displayName: intl.formatMessage({ id: 'commands.feedback' }),
        icon: <GoMegaphone role="presentation" />,
        shortcut: [],
        onClick: () => {
          const tab = window.open(FEEDBACK, '_blank', 'noopener,noreferrer');
          if (tab) tab.opener = null;
        },
      },
      {
        name: 'bug',
        displayName: intl.formatMessage({ id: 'commands.bug' }),
        icon: <GoBug role="presentation" />,
        shortcut: [],
        onClick: () => {
          const tab = window.open(
            `${GITHUB}/issues`,
            '_blank',
            'noopener,noreferrer',
          );
          if (tab) tab.opener = null;
        },
      },
      {
        name: 'debug',
        displayName: intl.formatMessage({ id: 'commands.debug' }),
        icon: <GoFileCode role="presentation" />,
        shortcut: [],
        onClick: () => !!toggleDebugMode && toggleDebugMode(),
      },
      {
        name: 'code',
        displayName: intl.formatMessage({ id: 'commands.code' }),
        icon: <GoCommandPalette role="presentation" />,
        shortcut: [],
        onClick: () => {
          const tab = window.open(GITHUB, '_blank', 'noopener,noreferrer');
          if (tab) tab.opener = null;
        },
      },
    ],
    [
      intl,
      isMac,
      toggleDebugMode,
      toggleShortcutsMode,
      toggleSettingsMode,
      navigate,
    ],
  );

  const fuse = new Fuse(options, FUZE_OPTS);
  const result: Array<FuseResult<OptionsType>> = fuse.search(query);
  const commands: Array<OptionsType> =
    result.length === 0
      ? options
      : result.map((r: FuseResult<OptionsType>) => r?.item);

  React.useEffect(() => {
    const handleBackdropClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event?.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        (event.key.toUpperCase() === K_K || event.key.toUpperCase() === K_P)
      ) {
        event.preventDefault();
        setIsOpen(true);
      }

      if (isOpen) {
        if (event.key === 'Escape') {
          event.preventDefault();
          setIsOpen(false);
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          setIndex((prevIndex) =>
            prevIndex > 0 ? prevIndex - 1 : commands.length - 1,
          );
        } else if (event.key === 'ArrowDown') {
          event.preventDefault();
          setIndex((prevIndex) =>
            prevIndex < commands.length - 1 ? prevIndex + 1 : 0,
          );
        } else if (event.key === 'Tab') {
          // Modal dialog whose only focusable element is the search field
          // (options use aria-activedescendant): Tab must not leave it.
          event.preventDefault();
          inputRef.current?.focus();
        } else if (event.key === 'Enter') {
          // Space is not handled (it must be usable in the search field)
          event.preventDefault();
          commands[index]?.onClick();
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    isOpen && document.addEventListener('mousedown', handleBackdropClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleBackdropClick);
    };
  }, [index, commands, isOpen]);

  React.useEffect(() => {
    if (!isOpen) {
      const active = document.activeElement;
      if (!active || active === document.body) {
        document.body.focus();
      }
    }
    return () => setIndex(0);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40 text-base">
      <div className="fixed inset-0 flex items-center justify-center z-50 mx-6">
        <div className="items-center justify-center shadow-lg max-w-lg w-full">
          <div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={intl.formatMessage({ id: 'aria.commandPalette' })}
            className="max-w-xl mx-auto overflow-hidden transition-all transform bg-white divide-y divide-gray-100 shadow-2xl rounded-xl ring-1 ring-black ring-opacity-5"
          >
            <div className="relative bg-gray-50">
              <GoSearch
                role="presentation"
                className="pointer-events-none absolute top-3.5 left-4 h-5 w-5 text-gray-400 md"
              />
              <input
                ref={inputRef}
                type="text"
                className="w-full h-12 pr-4 text-gray-800 placeholder-gray-400 bg-transparent border-0 pl-11 outline-none"
                placeholder={intl.formatMessage({ id: 'commands.info' })}
                value={query}
                onChange={(e) => {
                  setQuery(e.currentTarget.value);
                  setIndex(0);
                }}
                role="combobox"
                aria-label={intl.formatMessage({ id: 'commands.info' })}
                aria-expanded={isOpen}
                aria-controls="palette-options"
                aria-autocomplete="list"
                aria-activedescendant={
                  commands.length !== 0 ? `palette-option-${index}` : undefined
                }
                autoFocus
              />
            </div>
            <ul
              className="p-3 space-y-2 overflow-y-auto max-h-96 scroll-py-3"
              id="palette-options"
              role="listbox"
              aria-label={intl.formatMessage({ id: 'aria.commandPalette' })}
            >
              {commands.length === 0 ? (
                <li
                  className="p-3 text-gray-500 duration-200 select-none group rounded-xl"
                  id="palette-option-0"
                  key="option-0"
                  role="option"
                  aria-selected={false}
                  aria-disabled="true"
                >
                  <FormattedMessage id="commands.noResult" />
                </li>
              ) : (
                commands.map((option, optIndex) => {
                  const onClick = () => {
                    option.onClick();
                    setIsOpen(false);
                  };

                  return (
                    <li
                      className={`p-3 text-gray-500 duration-200 select-none group rounded-xl hover:text-natagora hover:bg-gray-50 ${index === optIndex ? 'text-natagora bg-gray-50' : ''} cursor-pointer flex`}
                      id={`palette-option-${optIndex}`}
                      key={`option-${option.name}`}
                      role="option"
                      aria-selected={index === optIndex}
                      onClick={onClick}
                    >
                      <span className="pt-0.5">{option.icon}</span>

                      <span className="flex-auto ml-4 text-sm">
                        {option.displayName}
                      </span>

                      {!!option.shortcut && option.shortcut.length !== 0 && (
                        <span className="flex-none ml-3 text-xs font-semibold text-gray-400">
                          <span className="flex items-center">
                            {option.shortcut.map((s, index) => (
                              <kbd
                                key={index}
                                className="flex-inline font-sans pl-2"
                              >
                                {s}
                              </kbd>
                            ))}
                          </span>
                        </span>
                      )}
                    </li>
                  );
                })
              )}
            </ul>

            <div className="flex flex-wrap items-center bg-gray-100 py-2.5 px-4 text-xs text-gray-400">
              <kbd className="px-1 py-1 mx-1 text-gray-600 border rounded bg-gray-600/5 border-gray-600/5">
                <IoReturnDownBack />
                <span className="sr-only">
                  <FormattedMessage id="shortcuts.enter" />
                </span>
              </kbd>
              <span>
                <FormattedMessage id="settings.select" />
              </span>
              <kbd className="px-1 py-1 mx-1 text-gray-600 border rounded bg-gray-600/5 border-gray-600/5">
                <GoArrowDown role="presentation" />
                <span className="sr-only">
                  <FormattedMessage id="shortcuts.arrowDown" />
                </span>
              </kbd>
              <kbd className="px-1 py-1 mx-1 text-gray-600 border rounded bg-gray-600/5 border-gray-600/5">
                <GoArrowUp role="presentation" />
                <span className="sr-only">
                  <FormattedMessage id="shortcuts.arrowUp" />
                </span>
              </kbd>
              <span>
                <FormattedMessage id="settings.navigate" />
              </span>
              <kbd className="px-2 mx-1 text-gray-600 border rounded bg-gray-600/5 border-gray-600/5">
                <FormattedMessage id="shortcuts.esc" />
              </kbd>
              <FormattedMessage id="settings.close" />.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaletteCommand;
