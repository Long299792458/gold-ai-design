import type { DesignProposal } from "@/types/proposal";
import type {
  DesignPreview,
  PreviewView,
} from "@/types/preview";

const previewViewNames: Record<PreviewView, string> = {
  front: "FRONT VIEW",
  side: "SIDE VIEW",
  detail: "DETAIL VIEW",
};

function createMockImage(
  proposalTitle: string,
  view: PreviewView,
): string {
  const artwork: Record<PreviewView, string> = {
    front: `
      <ellipse
        cx="600"
        cy="410"
        rx="215"
        ry="215"
        fill="none"
        stroke="url(#gold)"
        stroke-width="72"
      />

      <circle
        cx="600"
        cy="185"
        r="72"
        fill="url(#gold)"
        stroke="#fff4c2"
        stroke-width="12"
      />

      <circle
        cx="600"
        cy="185"
        r="30"
        fill="#fff8dc"
      />
    `,

    side: `
      <ellipse
        cx="600"
        cy="455"
        rx="265"
        ry="115"
        fill="none"
        stroke="url(#gold)"
        stroke-width="65"
        transform="rotate(-8 600 455)"
      />

      <path
        d="M420 390 Q600 175 780 390"
        fill="none"
        stroke="url(#gold)"
        stroke-width="52"
        stroke-linecap="round"
      />

      <circle
        cx="600"
        cy="230"
        r="58"
        fill="#fff8dc"
        stroke="#d89b24"
        stroke-width="20"
      />
    `,

    detail: `
      <circle
        cx="600"
        cy="410"
        r="220"
        fill="none"
        stroke="url(#gold)"
        stroke-width="54"
      />

      <circle
        cx="600"
        cy="410"
        r="145"
        fill="none"
        stroke="#e9b949"
        stroke-width="18"
        stroke-dasharray="18 22"
      />

      <path
        d="M600 260 L645 365 L755 410 L645 455 L600 560 L555 455 L445 410 L555 365 Z"
        fill="url(#gold)"
        stroke="#fff4c2"
        stroke-width="10"
      />

      <circle
        cx="600"
        cy="410"
        r="42"
        fill="#fff8dc"
      />
    `,
  };

  const svg = `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1200"
      height="900"
      viewBox="0 0 1200 900"
    >
      <defs>
        <linearGradient
          id="background"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stop-color="#fffdf5" />
          <stop offset="55%" stop-color="#f7ead0" />
          <stop offset="100%" stop-color="#e8c77d" />
        </linearGradient>

        <linearGradient
          id="gold"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stop-color="#fff4a8" />
          <stop offset="30%" stop-color="#f3c453" />
          <stop offset="65%" stop-color="#b97812" />
          <stop offset="100%" stop-color="#ffe291" />
        </linearGradient>

        <filter id="shadow">
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="18"
            flood-color="#7c4a03"
            flood-opacity="0.25"
          />
        </filter>
      </defs>

      <rect
        width="1200"
        height="900"
        fill="url(#background)"
      />

      <circle
        cx="970"
        cy="120"
        r="260"
        fill="#ffffff"
        opacity="0.28"
      />

      <circle
        cx="170"
        cy="760"
        r="230"
        fill="#ffffff"
        opacity="0.2"
      />

      <g filter="url(#shadow)">
        ${artwork[view]}
      </g>

      <text
        x="60"
        y="760"
        font-size="42"
        font-family="Arial, sans-serif"
        font-weight="700"
        fill="#3f2b12"
      >
        ${proposalTitle}
      </text>

      <text
        x="60"
        y="815"
        font-size="25"
        font-family="Arial, sans-serif"
        letter-spacing="6"
        fill="#8b5e20"
      >
        ${previewViewNames[view]}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    svg,
  )}`;
}

export function createMockPreviews(
  proposal: DesignProposal,
): DesignPreview[] {
  return [
    {
      id: `${proposal.id}-front`,
      view: "front",
      title: `${proposal.title} · 正面图`,
      description:
        "展示首饰的整体轮廓、主体比例和正面纹样布局。",
      imageUrl: createMockImage(
        proposal.title,
        "front",
      ),
    },
    {
      id: `${proposal.id}-side`,
      view: "side",
      title: `${proposal.title} · 侧面图`,
      description:
        "展示首饰的厚度、结构起伏以及侧面连接方式。",
      imageUrl: createMockImage(
        proposal.title,
        "side",
      ),
    },
    {
      id: `${proposal.id}-detail`,
      view: "detail",
      title: `${proposal.title} · 细节图`,
      description:
        "放大展示黄金质感、装饰纹样和局部工艺细节。",
      imageUrl: createMockImage(
        proposal.title,
        "detail",
      ),
    },
  ];
}