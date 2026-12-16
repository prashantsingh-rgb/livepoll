// Poll.jsx — takes the list of options and renders one bar per option.
// It also works out the "widest" bar so lengths are relative to the leader.

import OptionBar from "./OptionBar.jsx";

export default function Poll({ options, onVote }) {
  // Find the highest vote count. We use it to scale every bar's width.
  // Math.max(..., 1) avoids dividing by zero when all counts are 0.
  const maxVotes = Math.max(...options.map((o) => o.votes), 1);

  return (
    <div className="poll">
      {options.map((option) => (
        <OptionBar
          key={option.id}
          option={option}
          maxVotes={maxVotes}
          onVote={onVote}
        />
      ))}
    </div>
  );
}
