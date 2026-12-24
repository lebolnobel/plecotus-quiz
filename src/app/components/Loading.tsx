import * as React from 'react';
import { FormattedMessage } from 'react-intl';

const Loading = (): React.ReactNode => {
  return (
    <div className="flex justify-center items-center h-screen" role="status">
      <div
        className="rounded-full h-20 w-20 bg-natagora animate-ping motion-reduce:animate-none"
        aria-hidden="true"
      ></div>
      <span className="sr-only">
        <FormattedMessage id="aria.loading" />
      </span>
    </div>
  );
};

export default Loading;
