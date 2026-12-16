// OptionBar.jsx — a single clickable row: the label, a colored bar, and the count.
// The bar's width is a percentage of the leading option, so the biggest one is full width.

export default function OptionBar({ option, maxVotes, onVote }) {
  // Turn this option's votes into a width between 0% and 100%.
  const widthPercent = (option.votes / maxVotes) * 100;

  return (
    // The whole row is a button so the entire bar is clickable (and keyboard friendly).
    <button className="option" onClick={() => onVote(option.id)}>
      <span className="option-label">{option.label}</span>

      {/* The track is the grey background; the fill is the colored part that grows. */}
      <span className="bar-track">
        <span className="bar-fill" style={{ width: `${widthPercent}%` }} />
      </span>

      <span className="option-count">{option.votes}</span>
    </button>
  );
}
