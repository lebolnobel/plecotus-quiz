import * as React from 'react';
import useRestoreFocus from '../../hooks/useRestoreFocus';
import {
  GoMortarBoard,
  GoQuestion,
  GoGear,
  GoX,
  GoArrowRight,
  GoScreenFull,
  GoMoveToStart,
} from 'react-icons/go';
import { MdKeyboardOptionKey } from 'react-icons/md';
import { usePlecotusContext } from '../../hooks/usePlecotusContext';
import { K_question } from '../../utils/constants';
import { FormattedMessage, useIntl } from 'react-intl';

type OptionsType = {
  name: string;
  displayName: React.ReactNode;
  icon: React.ReactNode;
  shortcut: Array<React.ReactNode | string>;
};

const Shortcuts = (): React.ReactNode => {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const intl = useIntl();

  const { isMac, showShortcuts, toggleShortcutsMode } = usePlecotusContext();

  const options: Array<OptionsType> = React.useMemo(
    () => [
      {
        name: 'quiz',
        displayName: <FormattedMessage id="shortcuts.quiz" />,
        icon: <GoMortarBoard />,
        shortcut: [
          isMac ? (
            <>
              <MdKeyboardOptionKey />
              <span className="sr-only">
                <FormattedMessage id="shortcuts.OPTION" />
              </span>
            </>
          ) : (
            <FormattedMessage id="shortcuts.ALT" />
          ),
          <FormattedMessage key="S" id="shortcuts.S" />,
        ],
      },
      {
        name: 'next-quiz',
        displayName: <FormattedMessage id="shortcuts.next" />,
        icon: <GoArrowRight />,
        shortcut: [
          isMac ? (
            <>
              <MdKeyboardOptionKey />
              <span className="sr-only">
                <FormattedMessage id="shortcuts.OPTION" />
              </span>
            </>
          ) : (
            <FormattedMessage id="shortcuts.ALT" />
          ),
          <FormattedMessage key="N" id="shortcuts.N" />,
        ],
      },
      {
        name: 'reset-quiz',
        displayName: <FormattedMessage id="shortcuts.reset" />,
        icon: <GoMoveToStart />,
        shortcut: [
          isMac ? (
            <>
              <MdKeyboardOptionKey />
              <span className="sr-only">
                <FormattedMessage id="shortcuts.OPTION" />
              </span>
            </>
          ) : (
            <FormattedMessage id="shortcuts.ALT" />
          ),
          <FormattedMessage key="N" id="shortcuts.R" />,
        ],
      },
      {
        name: 'full-screen',
        displayName: <FormattedMessage id="shortcuts.fullScreen" />,
        icon: <GoScreenFull />,
        shortcut: [
          isMac ? (
            <>
              <MdKeyboardOptionKey />
              <span className="sr-only">
                <FormattedMessage id="shortcuts.OPTION" />
              </span>
            </>
          ) : (
            <FormattedMessage id="shortcuts.ALT" />
          ),
          <FormattedMessage key="N" id="shortcuts.F" />,
        ],
      },
      {
        name: 'quiz-settings',
        displayName: <FormattedMessage id="shortcuts.settings" />,
        icon: <GoGear />,
        shortcut: [
          isMac ? (
            <>
              <MdKeyboardOptionKey />
              <span className="sr-only">
                <FormattedMessage id="shortcuts.OPTION" />
              </span>
            </>
          ) : (
            <FormattedMessage id="shortcuts.ALT" />
          ),
          <FormattedMessage key="N" id="shortcuts.Q" />,
        ],
      },
      {
        name: 'shortcuts',
        displayName: <FormattedMessage id="shortcuts.shortcuts" />,
        icon: <GoQuestion />,
        shortcut: [<FormattedMessage key="N" id="shortcuts.?" />],
      },
    ],
    [isMac],
  );

  React.useEffect(() => {
    const handleBackdropClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event?.target as Node)) {
        !!toggleShortcutsMode && toggleShortcutsMode();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === K_question) {
        event.preventDefault();
        toggleShortcutsMode && toggleShortcutsMode();
      }

      if (showShortcuts) {
        if (event.key === 'Escape') {
          event.preventDefault();
          toggleShortcutsMode && toggleShortcutsMode();
        }
        if (event.key === 'Tab') {
          event.preventDefault();
          ref.current?.querySelector<HTMLElement>('button')?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    showShortcuts &&
      document.addEventListener('mousedown', handleBackdropClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleBackdropClick);
    };
  }, [showShortcuts, toggleShortcutsMode]);

  // Give the focus back to the element which opened the modal
  useRestoreFocus(!!showShortcuts);

  if (!showShortcuts) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40 text-base">
      <div className="fixed inset-0 flex items-center justify-center z-50 mx-4">
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-labelledby="shortcuts-title"
          className="items-center justify-center shadow-lg max-w-xl w-full"
        >
          <div className="max-w-xl mx-auto overflow-hidden transition-all motion-reduce:transition-none transform bg-white divide-y divide-gray-100 shadow-2xl rounded-xl ring-1 ring-black ring-opacity-5">
            <button
              type="button"
              aria-label={intl.formatMessage({ id: 'aria.close' })}
              onClick={toggleShortcutsMode}
              className="absolute top-3 end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center focus:outline-none focus:ring-2 focus:ring-natagora/40"
              autoFocus
            >
              <GoX size="24" className="inline-flex" />
            </button>
            <div className="p-4">
              <div className="flex flex-row items-center text-left">
                <div className="text-2xl pr-4">
                  <GoQuestion size="24" />
                </div>
                <div>
                  <h3
                    id="shortcuts-title"
                    className="flex-auto text-2xl font-medium text-slate-900 uppercase"
                  >
                    <FormattedMessage id="shortcuts.shortcuts" />
                  </h3>
                </div>
              </div>
            </div>

            <ul className="p-3 space-y-2 overflow-y-auto max-h-96 scroll-py-3">
              {options.map((option) => (
                <li
                  className="p-3 text-gray-500 duration-200 select-none group rounded-xl flex"
                  key={`option-${option.name}`}
                >
                  <span className="pt-0.5">{option.icon}</span>

                  <span className="flex-auto ml-4 text-sm">
                    {option.displayName}
                  </span>

                  <span className="flex-none ml-3 text-xs font-semibold text-gray-400">
                    <span className="flex items-center">
                      {option.shortcut.map((s, index) => (
                        <kbd key={index} className="flex-inline font-sans pl-2">
                          {s}
                        </kbd>
                      ))}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center bg-gray-100 py-2.5 px-4 text-xs text-gray-400">
              <kbd className="px-2 mx-1 text-gray-600 border rounded bg-gray-600/5 border-gray-600/5">
                <FormattedMessage id="shortcuts.?" />
              </kbd>
              <span>
                <FormattedMessage id="settings.help" />
              </span>
              <kbd className="px-2 mx-1 text-gray-600 border rounded bg-gray-600/5 border-gray-600/5 lowercase">
                <FormattedMessage id="shortcuts.ALT" />
              </kbd>
              <span>
                <FormattedMessage id="settings.overlay" />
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

export default Shortcuts;
