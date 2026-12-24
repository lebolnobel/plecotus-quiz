import * as React from 'react';
import { useIntl } from 'react-intl';

type ProgressBarType = {
  index: number;
  totalQuestions: number;
};

const ProgressBar = (props: ProgressBarType): React.ReactNode => {
  const { index, totalQuestions } = props;

  const intl = useIntl();

  const current = index + 1;
  const width = (current / totalQuestions) * 100;

  return (
    <div
      className="h-[2px] w-[0%] bg-natagora transition-all motion-reduce:transition-none duration-200 fixed z-40 top-0 left-0"
      style={{ width: `${width}%` }}
      role="progressbar"
      aria-label={intl.formatMessage({ id: 'quiz.quiz' })}
      aria-valuemin={0}
      aria-valuemax={totalQuestions}
      aria-valuenow={current}
      aria-valuetext={intl.formatMessage(
        { id: 'quiz.progress' },
        { current, total: totalQuestions },
      )}
    ></div>
  );
};

export default ProgressBar;
