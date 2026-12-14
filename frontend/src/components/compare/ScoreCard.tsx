type ScoreCardProp = {
  model: string;
  accuracy: number;
  completeness: number;
  clarity: number;
  conciseness: number;
  reason: string;
};

const ScoreCard = ({
  model,
  accuracy,
  completeness,
  clarity,
  conciseness,
  reason,
}: ScoreCardProp) => {
  const qualityScore = Math.round(
    ((accuracy + completeness + clarity + conciseness) / 4) * 10,
  );

  return (
    <div className="rounded-xl bg-sky-50 p-4 ring-1 ring-violet-300">
      <p className="text-sm font-semibold text-violet-600">{model}</p>

      <div className="mt-1 flex items-center justify-between text-xl font-bold">
        <p>Quality score</p>
        <p>{qualityScore}/100</p>
      </div>

      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between">
          <p>Accuracy:</p>
          <p className="text-sm">{accuracy * 10}/100</p>
        </div>

        <div className="flex items-center justify-between">
          <p>Clarity:</p>
          <p className="text-sm">{clarity * 10}/100</p>
        </div>

        <div className="flex items-center justify-between">
          <p>Completeness:</p>
          <p className="text-sm">{completeness * 10}/100</p>
        </div>

        <div className="flex items-center justify-between">
          <p>Conciseness:</p>
          <p className="text-sm">{conciseness * 10}/100</p>
        </div>

        <div>
          <p className="font-bold">Reason:</p>
          <p className="text-sm text-slate-600">{reason}</p>
        </div>
      </div>
    </div>
  );
};

export default ScoreCard;
