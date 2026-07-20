import type { DesignProposal } from "@/types/proposal";

interface DesignProposalCardProps {
  proposal: DesignProposal;
  isSelected: boolean;
  onSelect: (proposal: DesignProposal) => void;
}

const directionNames: Record<
  DesignProposal["direction"],
  string
> = {
  classic: "经典方向",
  modern: "现代方向",
  artistic: "艺术方向",
};

export default function DesignProposalCard({
  proposal,
  isSelected,
  onSelect,
}: DesignProposalCardProps) {
  return (
    <article
      className={`rounded-2xl border p-6 transition ${
        isSelected
          ? "border-amber-500 bg-amber-50 shadow-md"
          : "border-gray-200 bg-white hover:border-amber-300 hover:shadow-sm"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-amber-600">
            {directionNames[proposal.direction]}
          </p>

          <h3 className="mt-2 text-xl font-bold text-gray-900">
            {proposal.title}
          </h3>
        </div>

        {isSelected && (
          <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
            已选择
          </span>
        )}
      </div>

      <p className="mt-4 leading-7 text-gray-600">
        {proposal.summary}
      </p>

      <div className="mt-5">
        <h4 className="font-semibold text-gray-900">
          设计细节
        </h4>

        <ul className="mt-3 space-y-2 text-sm text-gray-600">
          {proposal.designDetails.map((detail) => (
            <li key={detail} className="flex gap-2">
              <span className="text-amber-500">•</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
        <div>
          <p className="text-xs text-gray-500">
            预计克重
          </p>

          <p className="mt-1 font-semibold text-gray-900">
            {proposal.estimatedWeight}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">
            预计预算
          </p>

          <p className="mt-1 font-semibold text-gray-900">
            {proposal.estimatedBudget}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(proposal)}
        className={`mt-6 w-full rounded-lg px-4 py-3 font-medium transition ${
          isSelected
            ? "bg-amber-500 text-white"
            : "bg-gray-900 text-white hover:bg-gray-700"
        }`}
      >
        {isSelected ? "已选择此方案" : "选择此方案"}
      </button>
    </article>
  );
}