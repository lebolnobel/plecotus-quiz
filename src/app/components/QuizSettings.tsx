import * as React from 'react';
import useRestoreFocus from '../../hooks/useRestoreFocus';
import {
  GoArrowDown,
  GoArrowUp,
  GoBeaker,
  GoCheck,
  GoGear,
  GoHash,
  GoNumber,
  GoX,
} from 'react-icons/go';
import { IoReturnDownBack } from 'react-icons/io5';
import { usePlecotusContext } from '../../hooks/usePlecotusContext';
import { useQuizContext } from '../../hooks/useQuizContext';
import { ABBR, FOUR_CHOICES } from '../../utils/constants';
import { FormattedMessage, useIntl } from 'react-intl';

type OptionsType = {
  name: string;
  displayName: string | React.ReactNode;
  icon: React.ReactNode;
  role: 'menuitemcheckbox' | 'menuitemradio';
  checked: boolean;
  onClick: () => void;
};

const Switch = (props: { checked: boolean }): React.ReactNode => (
  <span
    aria-hidden="true"
    className={`relative shrink-0 inline-flex w-9 h-5 rounded-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border after:rounded-full after:h-4 after:w-4 after:transition-all motion-reduce:after:transition-none ${
      props.checked
        ? 'bg-natagora after:translate-x-full rtl:after:-translate-x-full after:border-white'
        : 'bg-gray-200 after:border-gray-300'
    }`}
  ></span>
);

const QuizSettings = (): React.ReactNode => {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const menuRef = React.useRef<HTMLUListElement | null>(null);
  const closeRef = React.useRef<HTMLButtonElement | null>(null);

  const intl = useIntl();

  const [index, setIndex] = React.useState(0);

  const { showSettings, toggleSettingsMode } = usePlecotusContext();
  const {
    display,
    selectToAnswerMode,
    nbChoices,
    totalQuestions,
    toggleDisplay,
    toggleSelectToAnswer,
    toggleNbChoices,
    setQuestions,
  } = useQuizContext();

  const options: Array<OptionsType> = React.useMemo(
    () => [
      {
        name: 'advanced-name',
        displayName: <FormattedMessage id="settings.advancedName" />,
        icon: <GoBeaker />,
        role: 'menuitemcheckbox',
        checked: display === ABBR,
        onClick: () => !!toggleDisplay && toggleDisplay(),
      },
      {
        name: 'advanced-answer',
        displayName: <FormattedMessage id="settings.advancedAnswer" />,
        icon: <GoBeaker />,
        role: 'menuitemcheckbox',
        checked: selectToAnswerMode,
        onClick: () => !!toggleSelectToAnswer && toggleSelectToAnswer(),
      },
      {
        name: 'nb-questions',
        displayName: <FormattedMessage id="settings.modeFourQuestions" />,
        icon: <GoHash />,
        role: 'menuitemcheckbox',
        checked: nbChoices === FOUR_CHOICES,
        onClick: () => !!toggleNbChoices && toggleNbChoices(),
      },
      ...[10, 25, 50].map(
        (nb): OptionsType => ({
          name: `question-${nb}`,
          displayName: (
            <FormattedMessage
              id="settings.nb"
              values={{ nb: <strong>{nb}</strong> }}
            />
          ),
          icon: <GoNumber />,
          role: 'menuitemradio',
          checked: totalQuestions === nb,
          onClick: () => !!setQuestions && setQuestions(nb),
        }),
      ),
    ],
    [
      display,
      nbChoices,
      selectToAnswerMode,
      totalQuestions,
      toggleDisplay,
      toggleSelectToAnswer,
      toggleNbChoices,
      setQuestions,
    ],
  );

  React.useEffect(() => {
    const handleBackdropClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event?.target as Node)) {
        toggleSettingsMode && toggleSettingsMode();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (showSettings) {
        const isMenuFocused = document.activeElement === menuRef.current;

        if (event.key === 'Escape') {
          event.preventDefault();
          toggleSettingsMode && toggleSettingsMode();
        } else if (event.key === 'Tab') {
          event.preventDefault();
          (isMenuFocused ? closeRef : menuRef).current?.focus();
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          menuRef.current?.focus(); // Arrows always navigate the list
          setIndex((prevIndex) =>
            prevIndex > 0 ? prevIndex - 1 : options.length - 1,
          );
        } else if (event.key === 'ArrowDown') {
          event.preventDefault();
          menuRef.current?.focus(); // Arrows always navigate the list
          setIndex((prevIndex) =>
            prevIndex < options.length - 1 ? prevIndex + 1 : 0,
          );
        } else if (
          (event.key === 'Enter' || event.key === ' ') &&
          isMenuFocused
        ) {
          event.preventDefault(); // Avoid scrolling the page on Space
          options[index].onClick();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    showSettings && document.addEventListener('mousedown', handleBackdropClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleBackdropClick);
    };
  }, [options, index, showSettings, toggleSettingsMode]);

  React.useEffect(() => {
    if (showSettings) menuRef.current?.focus();
    return () => setIndex(0);
  }, [showSettings]);

  // Give the focus back to the element which opened the modal
  useRestoreFocus(!!showSettings);

  if (!showSettings) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40 text-base">
      <div className="fixed inset-0 flex items-center justify-center z-50 mx-6">
        <div className="items-center justify-center shadow-lg max-w-lg w-full">
          <div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
            className="max-w-xl mx-auto overflow-hidden transition-all motion-reduce:transition-none transform bg-white divide-y divide-gray-100 shadow-2xl rounded-xl ring-1 ring-black ring-opacity-5"
          >
            <div className="relative bg-gray-50">
              <GoGear className="pointer-events-none absolute top-3.5 left-4 h-5 w-5 text-gray-400" />
              <h3
                id="settings-title"
                className="flex items-center h-12 pl-11 pr-12 text-gray-800"
              >
                <FormattedMessage id="action.settings" />
              </h3>
              <button
                ref={closeRef}
                type="button"
                aria-label={intl.formatMessage({ id: 'aria.close' })}
                onClick={toggleSettingsMode}
                className="absolute top-2 right-2 w-8 h-8 inline-flex justify-center items-center rounded-lg text-gray-400 hover:bg-gray-200 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-natagora/40"
              >
                <GoX className="h-5 w-5" />
              </button>
            </div>

            <ul
              ref={menuRef}
              className="p-3 space-y-2 overflow-y-auto max-h-96 scroll-py-3 focus:outline-none"
              role="menu"
              aria-labelledby="settings-title"
              aria-activedescendant={`settings-option-${index}`}
              tabIndex={0}
            >
              {options.map((option, optIndex) => (
                <li
                  className={`p-3 text-gray-500 duration-200 select-none group rounded-xl hover:text-natagora hover:bg-gray-50 ${index === optIndex ? 'text-natagora bg-gray-50' : ''} cursor-pointer flex items-center`}
                  id={`settings-option-${optIndex}`}
                  key={`option-${option.name}`}
                  role={option.role}
                  aria-checked={option.checked}
                  onClick={() => {
                    setIndex(optIndex);
                    option.onClick();
                  }}
                >
                  <span>{option.icon}</span>

                  <span className="flex-auto ml-4 text-sm">
                    {option.displayName}
                  </span>

                  {option.role === 'menuitemcheckbox' ? (
                    <Switch checked={option.checked} />
                  ) : (
                    option.checked && <GoCheck className="h-5 w-5" />
                  )}
                </li>
              ))}
            </ul>

            <div className="hidden sm:flex flex-wrap items-center bg-gray-100 py-2.5 px-4 text-xs text-gray-400">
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
                <GoArrowDown />
                <span className="sr-only">
                  <FormattedMessage id="shortcuts.arrowDown" />
                </span>
              </kbd>
              <kbd className="px-1 py-1 mx-1 text-gray-600 border rounded bg-gray-600/5 border-gray-600/5">
                <GoArrowUp />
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

export default QuizSettings;
