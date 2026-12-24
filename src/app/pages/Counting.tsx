import * as React from 'react';
import { FormattedMessage } from 'react-intl';
import { species } from '../../utils/species';
import { RiResetLeftLine } from 'react-icons/ri';
import SpeciesCounter from '../components/counting/SpeciesCard';
import ResetConfirmModal from '../components/counting/ResetConfirmModal';
import useLocalStorage from '../../hooks/useLocalStorage';

type SpeciesCounts = Record<string, number>;

const createEmptyCounts = (): SpeciesCounts =>
  Object.keys(species).reduce<SpeciesCounts>((counts, speciesId) => {
    counts[speciesId] = 0;
    return counts;
  }, {});

const Counting = (): React.ReactNode => {
  const [isResetModalOpen, setIsResetModalOpen] = React.useState(false);

  const [counts, setCounts] = useLocalStorage(
    'plecotus-species-counts',
    createEmptyCounts(),
  );

  const speciesIds = Object.keys(species);
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  const updateCount = (speciesId: string, count: number) => {
    setCounts({
      ...counts,
      [speciesId]: count,
    });
  };

  const resetCounts = () => {
    setCounts(createEmptyCounts());
    setIsResetModalOpen(false);
  };

  return (
    <section className="mx-auto block">
      <h2 className="text-slate-500 uppercase">
        <FormattedMessage id="counting.title" />
      </h2>

      <div className="pt-10 mb-8">
        <h3 className="flex-auto text-2xl font-medium text-slate-900 uppercase">
          <FormattedMessage id="counting.total" />
        </h3>
        <p className="text-5xl font-semibold text-slate-900">{total}</p>
      </div>

      <div className="grid grid-cols-1 gap-2 md:gap-4">
        {speciesIds.map((speciesId) => (
          <SpeciesCounter
            key={speciesId}
            speciesId={speciesId}
            count={counts[speciesId] ?? 0}
            onChange={(count) => updateCount(speciesId, count)}
          />
        ))}
      </div>

      <div className="mt-8 mb-4 text-center">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setIsResetModalOpen(true)}
          className="px-6 py-2 font-semibold rounded-md border border-slate-200 hover:bg-slate-100 hover:shadow inline-flex relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
        >
          <FormattedMessage id="counting.reset" />
          <RiResetLeftLine className="ml-2 mt-1 inline" />
        </button>
      </div>

      <ResetConfirmModal
        isOpen={isResetModalOpen}
        onConfirm={resetCounts}
        onClose={() => setIsResetModalOpen(false)}
      />
    </section>
  );
};

export default Counting;
