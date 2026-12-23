import * as React from 'react';
import Overlay from './accessibility/Overlay';
import { NavLink, useLocation } from 'react-router-dom';
import { GoHome } from 'react-icons/go';
import { usePlecotusContext } from '../../hooks/usePlecotusContext';
import { FormattedMessage, useIntl } from 'react-intl';
import { LOCALE } from '../../locales';

const Nav = (): React.ReactNode => {
  const [isOpen, setIsOpen] = React.useState(false);

  const intl = useIntl();
  const location = useLocation();
  const { locale, setLocale } = usePlecotusContext();

  const isLocaleActive = (key: string): boolean =>
    locale.toUpperCase() === key.toUpperCase();

  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const className: (isActive?: boolean) => string = (isActive = false) =>
    `block py-2 px-3 rounded text-natagora focus:outline-none focus:ring-2 focus:ring-natagora/40
    ${isActive ? 'text-white bg-natagora' : 'md:hover:bg-gray-100 md:hover:text-natagora'}`;

  return (
    <nav
      className="text-base bg-gray-50 border-gray-200"
      aria-label={intl.formatMessage({ id: 'aria.mainNav' })}
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <NavLink
          to="/"
          className="flex items-center space-x-3 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-natagora/40"
        >
          <img
            src="/favicon.ico"
            className="h-8"
            alt={intl.formatMessage({ id: 'appName' })}
            width="32"
            height="32"
          />
          <h1 className="self-center text-2xl font-medium whitespace-nowrap uppercase">
            <FormattedMessage id="appTitle" />
          </h1>
        </NavLink>

        <button
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-natagora/40"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
          aria-label={intl.formatMessage({ id: 'aria.openMenu' })}
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
        <div
          id="navbar-default"
          className={`w-full md:block md:w-auto ${!isOpen ? 'hidden' : ''}`}
        >
          <ul className="font-medium flex flex-col p-4 mt-4 md:flex-row md:space-x-4 lg:space-x-8 rtl:space-x-reverse md:p-0 md:mt-0 md:border-0">
            <li className="relative">
              <NavLink
                to="/"
                className={({ isActive }) => className(isActive)}
                title={intl.formatMessage({ id: 'menu.home' })}
                aria-label={intl.formatMessage({ id: 'menu.home' })}
                aria-keyshortcuts={intl.formatMessage({ id: 'shortcuts.H' })}
              >
                <GoHome role="presentation" size="24" />
                <Overlay>
                  <div className="overlay absolute top-0 inset-x-2/4 bg-gray-200 w-8 text-center text-natagora py-1 px-2 -ml-4 mt-1 rounded">
                    <FormattedMessage id="shortcuts.H" />
                  </div>
                </Overlay>
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to="/quiz"
                className={({ isActive }) => className(isActive)}
                title={intl.formatMessage({ id: 'menu.quiz' })}
                aria-keyshortcuts={intl.formatMessage({ id: 'shortcuts.S' })}
              >
                <FormattedMessage id="menu.quiz" />
                <Overlay>
                  <div className="overlay absolute top-0 inset-x-2/4 bg-gray-200 w-8 text-center text-natagora py-1 px-2 -ml-4 mt-1 rounded">
                    <FormattedMessage id="shortcuts.S" />
                  </div>
                </Overlay>
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to="/counting"
                className={({ isActive }) => className(isActive)}
                title={intl.formatMessage({ id: 'menu.counting' })}
                aria-keyshortcuts={intl.formatMessage({ id: 'shortcuts.C' })}
              >
                <FormattedMessage id="menu.counting" />
                <Overlay>
                  <div className="overlay absolute top-0 inset-x-2/4 bg-gray-200 w-8 text-center text-natagora py-1 px-2 -ml-4 mt-1 rounded">
                    <FormattedMessage id="shortcuts.C" />
                  </div>
                </Overlay>
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to="/learn"
                className={({ isActive }) => className(isActive)}
                title={intl.formatMessage({ id: 'menu.learn' })}
                aria-keyshortcuts={intl.formatMessage({ id: 'shortcuts.1' })}
              >
                <FormattedMessage id="menu.learn" />

                <Overlay>
                  <div className="overlay absolute top-0 inset-x-2/4 bg-gray-200 w-8 text-center text-natagora py-1 px-2 -ml-4 mt-1 rounded">
                    <FormattedMessage id="shortcuts.1" />
                  </div>
                </Overlay>
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to="/about"
                className={({ isActive }) => className(isActive)}
                title={intl.formatMessage({ id: 'menu.about' })}
                aria-keyshortcuts={intl.formatMessage({ id: 'shortcuts.2' })}
              >
                <FormattedMessage id="menu.about" />

                <Overlay>
                  <div className="overlay absolute top-0 inset-x-2/4 bg-gray-200 w-8 text-center text-natagora py-1 px-2 -ml-4 mt-1 rounded">
                    <FormattedMessage id="shortcuts.2" />
                  </div>
                </Overlay>
              </NavLink>
            </li>
            <li className="relative pt-6 md:pt-0">
              <div
                className="inline-flex"
                role="group"
                aria-label={intl.formatMessage({ id: 'aria.language' })}
              >
                <button
                  type="button"
                  lang={LOCALE.FR}
                  aria-label="Français (FR)"
                  aria-pressed={isLocaleActive(LOCALE.FR)}
                  onClick={() => setLocale && setLocale(LOCALE.FR)}
                  className={`block py-2 px-3 rounded-l focus:outline-none focus:ring-2 focus:ring-natagora/40 ${isLocaleActive(LOCALE.FR) ? 'text-natagora bg-gray-100' : 'text-gray-400 hover:bg-gray-200 hover:text-natagora'}`}
                >
                  {LOCALE.FR.toUpperCase()}
                </button>
                <button
                  type="button"
                  lang={LOCALE.NL}
                  aria-label="Nederlands (NL)"
                  aria-pressed={isLocaleActive(LOCALE.NL)}
                  onClick={() => setLocale && setLocale(LOCALE.NL)}
                  className={`block py-2 px-3 rounded-r focus:outline-none focus:ring-2 focus:ring-natagora/40 ${isLocaleActive(LOCALE.NL) ? 'text-natagora bg-gray-100' : 'text-gray-400 hover:bg-gray-200 hover:text-natagora'}`}
                >
                  {LOCALE.NL.toUpperCase()}
                </button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
