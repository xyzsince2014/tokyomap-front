import {BiHome} from 'react-icons/bi';

export interface ResetViewButtonProps {
  onClick: () => void;
}

const ResetViewButton: React.FC<ResetViewButtonProps> = ({onClick}) => (
  <button
    type="button"
    className="p-reset-view"
    aria-label="Return to initial view"
    title="Return to initial view"
    onClick={onClick}
  >
    <BiHome className="p-reset-view__icon" aria-hidden="true" />
  </button>
);

export default ResetViewButton;
