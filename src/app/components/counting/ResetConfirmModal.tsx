import * as React from 'react';
import useRestoreFocus from '../../../hooks/useRestoreFocus';
import { GoX } from 'react-icons/go';
import { RiResetLeftLine } from 'react-icons/ri';
import { FormattedMessage, useIntl } from 'react-intl';

type ResetConfirmModalType = {
  isOpen: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

const ResetConfirmModal = (props: ResetConfirmModalType): React.ReactNode => {
  const { isOpen, onConfirm, onClose } = props;

  const ref = React.useRef<HTMLDivElement | null>(null);

  const intl = useIntl();

  React.useEffect(() => {
    const handleBackdropClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event?.target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isOpen && event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }

      // Focus trap
      if (isOpen && event.key === 'Tab') {
        const buttons = ref.current?.querySelectorAll('button');
        const first = buttons?.[0];
        const last = buttons?.[buttons.length - 1];
        const target = event.shiftKey ? first : last;
        if (document.activeElement === target) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    isOpen && document.addEventListener('mousedown', handleBackdropClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleBackdropClick);
    };
  }, [isOpen, onClose]);

  // Give the focus back to the element which opened the modal
  useRestoreFocus(isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40 text-base">
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-confirm-title"
          aria-describedby="reset-confirm-description"
          className="relative mx-2 my-2 md:mx-12 md:py-0 max-h-[90svh] w-full max-w-lg overflow-auto"
        >
          <div className="relative bg-white rounded-lg shadow">
            <button
              type="button"
              aria-label={intl.formatMessage({ id: 'aria.close' })}
              onClick={onClose}
              className="absolute top-3 end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center focus:outline-none focus:ring-2 focus:ring-natagora/40"
            >
              <GoX size="24" />
            </button>

            <div className="p-4">
              <div className="flex flex-row items-center text-left">
                <div className="text-2xl pr-4">
                  <RiResetLeftLine size="24" />
                </div>
                <h3
                  id="reset-confirm-title"
                  className="flex-auto text-2xl font-medium text-slate-900 uppercase"
                >
                  <FormattedMessage id="counting.resetConfirm" />
                </h3>
              </div>

              <div className="pt-6">
                <p id="reset-confirm-description">
                  <FormattedMessage id="counting.resetConfirmText" />
                </p>
              </div>

              <div className="pt-6 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  autoFocus
                  onClick={onClose}
                  className="px-6 py-2 font-semibold rounded-md border border-slate-200 hover:bg-slate-100 hover:shadow inline-flex relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
                >
                  <FormattedMessage id="counting.cancel" />
                </button>

                <button
                  type="button"
                  onClick={onConfirm}
                  className="px-6 py-2 font-semibold rounded-md bg-natagora text-white hover:bg-natagora/90 hover:shadow inline-flex relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
                >
                  <FormattedMessage id="counting.reset" />
                  <RiResetLeftLine className="ml-2 mt-1 inline" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetConfirmModal;
