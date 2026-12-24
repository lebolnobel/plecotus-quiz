import * as React from 'react';
import useRestoreFocus from '../../../../hooks/useRestoreFocus';
import { GoImage, GoX } from 'react-icons/go';
import { FormattedMessage, useIntl } from 'react-intl';

type ZoomImageType = {
  isOpen: boolean;
  url: string;
  onClose: () => void;
};

const ZoomImage = (props: ZoomImageType): React.ReactNode => {
  const { url, isOpen, onClose } = props;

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
      if (isOpen && event.key === 'Tab') {
        event.preventDefault();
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
          aria-labelledby="zoom-image-title"
          aria-describedby="zoom-image-description"
          className="relative mx-2 my-2 md:mx-12 md:py-0 w-full max-w-screen-lg"
        >
          <div className="relative flex flex-col max-h-[90svh] overflow-hidden bg-white rounded-lg shadow">
            <button
              type="button"
              aria-label={intl.formatMessage({ id: 'aria.close' })}
              onClick={onClose}
              className="absolute top-3 end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center focus:outline-none focus:ring-2 focus:ring-natagora/40"
              autoFocus
            >
              <GoX size="24" />
            </button>

            <div className="p-4">
              <div className="flex flex-row items-center text-left">
                <div className="text-2xl pr-4">
                  <GoImage size="64" />
                </div>
                <div>
                  <h3
                    id="zoom-image-title"
                    className="flex-auto text-2xl font-medium text-slate-900 uppercase"
                  >
                    <FormattedMessage id="image.play" />
                  </h3>

                  <p
                    id="zoom-image-description"
                    className="text-sm text-gray-400"
                  >
                    <FormattedMessage id="image.playDetail" />
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 overflow-y-auto rounded-lg">
              <img
                src={url}
                alt={intl.formatMessage({ id: 'image.playDetail' })}
                title={intl.formatMessage({ id: 'image.playDetail' })}
                className={`mx-auto rounded-lg w-full h-auto object-contain transition-all motion-reduce:transition-none`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZoomImage;
