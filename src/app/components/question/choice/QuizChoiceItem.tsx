import * as React from 'react';
import { useQuizContext } from '../../../../hooks/useQuizContext';
import { ABBR } from '../../../../utils/constants';
import { GoDotFill } from 'react-icons/go';
import type { SpeciesType } from '../../../../utils/species';

type QuizAnswerType = {
  id: string;
  index: number;
  value: string;
  species: SpeciesType;
  onSelectAnswer: (value: string) => void;
};

const QuizChoiceItem = (props: QuizAnswerType): React.ReactNode => {
  const { id, value, species, onSelectAnswer } = props;

  const { display } = useQuizContext();

  const onChange = () => {
    onSelectAnswer(id);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); // Avoid scrolling the page on Space
      onSelectAnswer(id);
    }
  };

  const isSelected = value === id;
  const labelId = `answer-${id}`;

  return (
    <div
      role="radio"
      aria-checked={isSelected}
      aria-labelledby={labelId}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onClick={onChange}
      className={`mb-3 focus:outline-none focus:ring-2 focus:ring-natagora/40 cursor-pointer rounded-md border border-slate-300 border-primary border-opacity-[0.5] transition-colors motion-reduce:transition-none ${
        isSelected
          ? 'bg-natagora/10 ring-2 ring-natagora/40'
          : 'hover:bg-accent hover:shadow hover:bg-primary hover:text-accent hover:bg-slate-100'
      }`}
    >
      <div className="block p-3 px-5">
        <span
          aria-hidden="true"
          className={`inline-block size-3.5 -mt-1 align-middle rounded-full border ${
            isSelected
              ? 'border-4 border-natagora'
              : 'border-slate-400 bg-white'
          }`}
        ></span>
        <span id={labelId} className="ps-3 font-normal text-base">
          {display === ABBR ? (
            id
          ) : (
            <>
              <span className="italic">{species.name}</span>
              <br />
              <span className="inline-flex text-slate-400 text-sm">
                {species.displayName}
                <GoDotFill size="4" className="mx-2 mt-2" />
                {id}
              </span>
            </>
          )}
        </span>
      </div>
    </div>
  );
};

export default QuizChoiceItem;
