import * as React from 'react';
import Counter from './Counter';
import { useIntl } from 'react-intl';
import { FaInfoCircle } from 'react-icons/fa';
import { species } from '../../../utils/species';
import { GoDotFill } from 'react-icons/go';
import { NavLink } from 'react-router-dom';

type SpeciesCounterProps = {
  speciesId: string;
  count: number;
  onChange: (count: number) => void;
};

const SpeciesCounter = (props: SpeciesCounterProps): React.ReactNode => {
  const { speciesId, count, onChange } = props;
  const intl = useIntl();

  const labelId = `counting-${speciesId}`;

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="rounded-md border border-slate-300 border-primary border-opacity-[0.5] p-4 transition-colors motion-reduce:transition-none"
    >
      <div className="flex items-center gap-4">
        {species[speciesId].image && (
          <div className="relative hidden h-24 w-24 shrink-0 md:block">
            <img
              src={species[speciesId].image}
              alt={intl.formatMessage({ id: `species.${speciesId}` })}
              className="h-full w-full rounded-md object-cover"
              loading="lazy"
            />
            <NavLink
              to={`/species/${speciesId}`}
              title={intl.formatMessage({ id: 'counting.speciesInfo' })}
              aria-label={`${intl.formatMessage({ id: 'counting.speciesInfo' })} (${species[speciesId].name})`}
              className="absolute bottom-1 right-1 rounded-full text-gray-200 bg-white/20 hover:bg-white/30 p-1 transition-colors motion-reduce:transition-none focus:outline-none focus:ring-2 focus:ring-natagora/40"
            >
              <FaInfoCircle className="h-4 w-4" />
            </NavLink>
          </div>
        )}

        <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
          <div className="flex-1 truncate">
            <span id={labelId} className="italic">
              {species[speciesId].name}
            </span>
            <br />
            <span className="flex min-w-0 items-center text-slate-400 text-sm">
              <span className="shrink-0">{speciesId}</span>
              <GoDotFill size="8" className="mx-2" />
              <span className="min-w-0 truncate">
                {species[speciesId].displayName}
              </span>
            </span>
          </div>
        </div>

        <Counter count={count} onChange={onChange} />
      </div>
    </div>
  );
};

export default SpeciesCounter;
