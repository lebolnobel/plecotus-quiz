import * as React from 'react';
import CounterButton from './CounterButton';
import { useIntl } from 'react-intl';
import { FaMinus, FaPlus } from 'react-icons/fa';

type CounterType = {
  count: number;
  onChange: (value: number) => void;
};

const Counter = (props: CounterType): React.ReactNode => {
  const { count, onChange } = props;

  const intl = useIntl();

  const [isEditing, setIsEditing] = React.useState(false);
  const [inputValue, setInputValue] = React.useState(String(count));

  const countRef = React.useRef<HTMLButtonElement | null>(null);
  // Set when the edition is left with the keyboard (Enter / Escape): the input
  // is removed from the DOM, the focus must go back to the count
  const restoreFocus = React.useRef(false);

  React.useEffect(() => {
    if (!isEditing && restoreFocus.current) {
      restoreFocus.current = false;
      countRef.current?.focus();
    }
  }, [isEditing]);

  const save = () => {
    const newValue = Math.max(0, parseInt(inputValue) || 0);

    onChange(newValue);

    setIsEditing(false);
    setInputValue(String(newValue));
  };

  const handleBlur = () => {
    // Already handled by the keyboard (the input is removed from the DOM)
    if (restoreFocus.current) return;
    save();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); // Avoid scrolling the page on Space
      restoreFocus.current = true;
      save();
    } else if (event.key === 'Escape') {
      restoreFocus.current = true;
      setIsEditing(false);
      setInputValue(String(count));
    }
  };

  const handleChange = () => {
    setIsEditing(true);
    setInputValue(String(count));
  };

  const handleMore = () => onChange(count + 1);
  const handleLess = () => onChange(Math.max(0, count - 1));

  return (
    <div className="flex items-center justify-end gap-0.5 sm:gap-1">
      <CounterButton
        onClick={handleLess}
        aria={intl.formatMessage({ id: 'counting.decrease' })}
        disabled={count <= 0}
      >
        <FaMinus className="text-natagora" />
      </CounterButton>

      {isEditing ? (
        <input
          type="number"
          min="0"
          step="1"
          name="count"
          value={inputValue}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setInputValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          aria-label={intl.formatMessage({ id: 'counting.countForSpecies' })}
          className="w-11 h-11 text-center font-medium bg-gray-100 border rounded focus:outline-none focus:ring-2 focus:ring-natagora/40"
          autoFocus
        />
      ) : (
        <button
          ref={countRef}
          type="button"
          onClick={handleChange}
          aria-label={`${intl.formatMessage({ id: 'counting.editCount' })} (${count})`}
          className="w-11 h-11 text-center font-medium hover:bg-gray-100 rounded transition-colors motion-reduce:transition-none focus:outline-none focus:ring-2 focus:ring-natagora/40"
        >
          {count}
        </button>
      )}

      <CounterButton
        aria={intl.formatMessage({ id: 'counting.increase' })}
        onClick={handleMore}
      >
        <FaPlus className="text-natagora" />
      </CounterButton>
    </div>
  );
};

export default Counter;
