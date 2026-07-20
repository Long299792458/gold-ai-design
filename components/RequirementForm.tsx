"use client";

import { useState, type FormEvent } from "react";

import DesignProposalCard from "@/components/DesignProposalCard";
import DesignPreviewCard from "@/components/DesignPreviewCard";
import DesignRevision from "@/components/DesignRevision";

import { createMockPreviews } from "@/lib/createMockPreviews";
import type {
  DesignStyle,
  GoldDesignRequirement,
  GoldType,
  ProductType,
} from "@/types/design";

import type { DesignProposal } from "@/types/proposal";
import type { DesignPreview } from "@/types/preview";
const productTypeNames: Record<ProductType, string> = {
  ring: "戒指",
  necklace: "项链",
  bracelet: "手链",
  earring: "耳环",
  pendant: "吊坠",
};

const goldTypeNames: Record<GoldType, string> = {
  "24k": "24K 黄金",
  "18k": "18K 黄金",
  "14k": "14K 黄金",
  "white-gold": "白金",
  "rose-gold": "玫瑰金",
};

const designStyleNames: Record<DesignStyle, string> = {
  minimal: "简约",
  vintage: "复古",
  luxury: "奢华",
  modern: "现代",
  traditional: "传统",
};

function createMockProposals(
  requirement: GoldDesignRequirement,
): DesignProposal[] {
  const productName =
    productTypeNames[requirement.productType];

  const goldName =
    goldTypeNames[requirement.goldType];

  const styleName =
    designStyleNames[requirement.designStyle];

  const customerDescription =
    requirement.description.trim() ||
    "适合日常佩戴，并兼顾美观和舒适度";

  return [
    {
      id: "proposal-classic",
      title: `${styleName}${productName}·经典平衡款`,
      direction: "classic",
      summary: `以经典黄金珠宝比例为基础，使用${goldName}打造一款兼顾耐看、舒适和实用性的${productName}。`,
      designDetails: [
        `主体材质使用${goldName}`,
        `整体采用${styleName}风格`,
        "结构稳定，适合长期和日常佩戴",
        `结合客户需求：${customerDescription}`,
      ],
      estimatedWeight: "8–12 克",
      estimatedBudget: "¥4,000–¥7,000",
    },
    {
      id: "proposal-modern",
      title: `${styleName}${productName}·现代几何款`,
      direction: "modern",
      summary: `通过简洁的几何轮廓和现代线条重新表达传统黄金首饰，使${productName}更具有年轻感和辨识度。`,
      designDetails: [
        "采用流线型或几何切面设计",
        `使用${goldName}呈现清晰金属质感`,
        "减少复杂装饰，突出轮廓和结构",
        `结合客户需求：${customerDescription}`,
      ],
      estimatedWeight: "6–10 克",
      estimatedBudget: "¥3,500–¥6,500",
    },
    {
      id: "proposal-artistic",
      title: `${styleName}${productName}·艺术主题款`,
      direction: "artistic",
      summary: `在${styleName}风格基础上加入具有象征意义的纹样和层次，让这款${productName}更接近个性化收藏作品。`,
      designDetails: [
        "加入自然、文化或抽象主题纹样",
        `主体材质使用${goldName}`,
        "通过局部高低差增强视觉层次",
        `结合客户需求：${customerDescription}`,
      ],
      estimatedWeight: "10–15 克",
      estimatedBudget: "¥5,500–¥9,000",
    },
  ];
}

export default function RequirementForm() {
  const [formData, setFormData] =
    useState<GoldDesignRequirement>({
      productType: "ring",
      goldType: "24k",
      designStyle: "minimal",
      description: "",
    });

  const [submittedData, setSubmittedData] =
    useState<GoldDesignRequirement | null>(null);

  const [generatedProposals, setGeneratedProposals] =
    useState<DesignProposal[]>([]);

  const [selectedProposal, setSelectedProposal] =
    useState<DesignProposal | null>(null);
  const [generatedPreviews, setGeneratedPreviews] =
  useState<DesignPreview[]>([]);

  const [isGeneratingPreview, setIsGeneratingPreview] =
  useState(false);
  const [latestRevision, setLatestRevision] = useState("");
  const [isRegenerating, setIsRegenerating] = useState(false);
  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const submittedRequirement = {
      ...formData,
    };

    setSubmittedData(submittedRequirement);

    setGeneratedProposals(
      createMockProposals(submittedRequirement),
    );

    setSelectedProposal(null);
    setGeneratedPreviews([]);
    setLatestRevision("");
    setIsRegenerating(false);
  }

  function handleSelectProposal(proposal: DesignProposal) {
    setSelectedProposal(proposal);
    setGeneratedPreviews([]);
    setLatestRevision("");
    setIsRegenerating(false);
  }

async function handleGeneratePreviews() {
  if (!selectedProposal) {
    return;
  }

  setIsGeneratingPreview(true);
  setGeneratedPreviews([]);

  await new Promise((resolve) => {
    window.setTimeout(resolve, 800);
  });

  setGeneratedPreviews(
    createMockPreviews(selectedProposal),
  );

  setIsGeneratingPreview(false);
}
function handleRegenerate(revision: string) {
  if (!selectedProposal) {
    return;
  }

  setIsRegenerating(true);

  window.setTimeout(() => {
    const regeneratedPreviews = createMockPreviews(
      selectedProposal,
    ).map((preview) => ({
      ...preview,
      id: `${preview.id}-${Date.now()}`,
      title: `${preview.title}（修改版）`,
      description: `${preview.description} 修改要求：${revision}`,
    }));

    setGeneratedPreviews(regeneratedPreviews);
    setLatestRevision(revision);
    setIsRegenerating(false);
  }, 800);
}
  return (
    <main className="mx-auto min-h-screen max-w-6xl bg-white px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          黄金首饰设计需求
        </h1>

        <p className="mb-8 text-gray-600">
          填写你的设计偏好，我们将根据需求生成三个设计方案。
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 shadow-sm"
        >
          <div>
            <label
              htmlFor="productType"
              className="mb-2 block font-medium text-gray-900"
            >
              产品类型
            </label>

            <select
              id="productType"
              value={formData.productType}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  productType:
                    event.target.value as ProductType,
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            >
              <option value="ring">戒指</option>
              <option value="necklace">项链</option>
              <option value="bracelet">手链</option>
              <option value="earring">耳环</option>
              <option value="pendant">吊坠</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="goldType"
              className="mb-2 block font-medium text-gray-900"
            >
              黄金类型
            </label>

            <select
              id="goldType"
              value={formData.goldType}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  goldType:
                    event.target.value as GoldType,
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            >
              <option value="24k">24K 黄金</option>
              <option value="18k">18K 黄金</option>
              <option value="14k">14K 黄金</option>
              <option value="white-gold">白金</option>
              <option value="rose-gold">
                玫瑰金
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="designStyle"
              className="mb-2 block font-medium text-gray-900"
            >
              设计风格
            </label>

            <select
              id="designStyle"
              value={formData.designStyle}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  designStyle:
                    event.target.value as DesignStyle,
                })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            >
              <option value="minimal">简约</option>
              <option value="vintage">复古</option>
              <option value="luxury">奢华</option>
              <option value="modern">现代</option>
              <option value="traditional">传统</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block font-medium text-gray-900"
            >
              需求描述
            </label>

            <textarea
              id="description"
              value={formData.description}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  description: event.target.value,
                })
              }
              placeholder="例如：希望设计一款适合日常佩戴的简约黄金戒指"
              rows={5}
              className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-black px-4 py-3 font-medium text-white transition hover:bg-gray-800"
          >
            生成三个设计方案
          </button>
        </form>
      </div>

      {submittedData && (
        <section className="mx-auto mt-8 max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-gray-900">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            需求提交成功
          </h2>

          <div className="space-y-2 text-gray-700">
            <p>
              <strong className="text-gray-900">
                产品类型：
              </strong>
              {
                productTypeNames[
                  submittedData.productType
                ]
              }
            </p>

            <p>
              <strong className="text-gray-900">
                黄金类型：
              </strong>
              {
                goldTypeNames[
                  submittedData.goldType
                ]
              }
            </p>

            <p>
              <strong className="text-gray-900">
                设计风格：
              </strong>
              {
                designStyleNames[
                  submittedData.designStyle
                ]
              }
            </p>

            <p>
              <strong className="text-gray-900">
                需求描述：
              </strong>
              {submittedData.description ||
                "暂未填写"}
            </p>
          </div>
        </section>
      )}

      {generatedProposals.length > 0 && (
        <section className="mt-14">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
              AI Design Proposals
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              为你生成的三个设计方向
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              当前为本地模拟方案，用于验证产品流程。请选择一个最符合你需求的方向。
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {generatedProposals.map((proposal) => (
              <DesignProposalCard
                key={proposal.id}
                proposal={proposal}
                isSelected={
                  selectedProposal?.id === proposal.id
                }
                onSelect={handleSelectProposal}
              />
            ))}
          </div>
        </section>
      )}

      {selectedProposal && (
  <section className="mx-auto mt-10 max-w-2xl rounded-2xl border border-green-200 bg-green-50 p-6 text-gray-900">
    <p className="text-sm font-semibold text-green-700">
      方案选择成功
    </p>

    <h2 className="mt-2 text-xl font-bold">
      {selectedProposal.title}
    </h2>

    <p className="mt-3 leading-7 text-gray-700">
      你已经选择此设计方向。点击下方按钮，生成正面图、侧面图和细节图。
    </p>

    <button
      type="button"
      onClick={handleGeneratePreviews}
      disabled={isGeneratingPreview}
      className="mt-6 w-full rounded-xl bg-amber-500 px-5 py-3 font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-amber-300"
    >
      {isGeneratingPreview
        ? "正在生成视觉效果图..."
        : "生成视觉效果图"}
    </button>
  </section>
)}

{generatedPreviews.length > 0 && (
  <section className="mt-16">
    <div className="mb-8 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
        Visual Design Preview
      </p>

      <h2 className="mt-3 text-3xl font-bold text-gray-900">
        {selectedProposal?.title}视觉效果图
      </h2>

      <p className="mx-auto mt-3 max-w-2xl text-gray-600">
        当前图片为本地模拟效果图，用于验证从需求填写、方案选择到视觉生成的完整产品流程。
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {generatedPreviews.map((preview) => (
        <DesignPreviewCard
          key={preview.id}
          preview={preview}
        />
      ))}
    </div>
  </section>
)}

{generatedPreviews.length > 0 && selectedProposal && (
  <div className="mx-auto mt-8 max-w-2xl">
    <DesignRevision
      onRegenerate={handleRegenerate}
      isGenerating={isRegenerating}
    />

    {latestRevision && (
      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-sm font-semibold text-amber-800">
          本次修改内容
        </p>

        <p className="mt-1 text-sm leading-6 text-stone-700">
          {latestRevision}
        </p>
      </div>
    )}
  </div>
)}

    </main>
  );
}