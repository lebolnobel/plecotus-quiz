import * as React from 'react';
import { FormattedMessage } from 'react-intl';
import { useQuizContext } from '../../../../hooks/useQuizContext';
import { addLeadingZero } from '../../../../utils/helpers';

type CurrentScoreType = {
  index: number;
};

const CurrentScore = (props: CurrentScoreType): React.ReactNode => {
  const { index } = props;

  const { totalQuestions } = useQuizContext();
  const questionNb = index + 1;

  return (
    <div>
      <span aria-hidden="true">
        <span className="text-4xl font-medium text-natagora">
          {addLeadingZero(questionNb)}
        </span>
        <span className="text-base text-slate-400">/{totalQuestions}</span>
      </span>
      <span className="sr-only">
        <FormattedMessage
          id="quiz.progress"
          values={{ current: questionNb, total: totalQuestions }}
        />
      </span>
    </div>
  );
};

export default CurrentScore;
