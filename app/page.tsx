import FeatureCard from "@/components/FeatureCard";
import HeroSection from "@/components/HeroSection";
import RequirementForm from "@/components/RequirementForm";

const features = [
  {
    number: "01",
    title: "结构化需求",
    description:
      "通过品类、黄金类型、风格、纹样、预算和克重等字段，帮助客户清晰表达定制需求。",
  },
  {
    number: "02",
    title: "AI 设计方案",
    description:
      "根据客户需求快速生成三个不同方向的黄金珠宝设计方案，减少前期等待和沟通。",
  },
  {
    number: "03",
    title: "效果图生成",
    description:
      "将设计方案转换为视觉效果图，让客户在进入建模和生产前快速确认设计方向。",
  },
  {
    number: "04",
    title: "快速修改",
    description:
      "根据客户反馈生成新的设计版本，同时保留历史方案，方便进行前后对比。",
  },
  {
    number: "05",
    title: "设计方案导出",
    description:
      "导出设计说明、效果图和客户确认版本，用于方案沟通，但不直接作为生产加工文件。",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950">
      <div className="text-stone-100">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <HeroSection />

          <section className="mt-20">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
                Core Workflow
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                从模糊需求到可视化设计
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {features.map((feature) => (
                <FeatureCard
                  key={feature.number}
                  number={feature.number}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </section>

          <section className="mt-20 rounded-3xl border border-stone-800 bg-stone-900/60 p-8 sm:p-10">
            <p className="text-sm font-semibold text-amber-400">
              当前 MVP 范围
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              先解决设计沟通，不直接替代生产建模
            </h2>

            <p className="mt-4 max-w-3xl leading-7 text-stone-400">
              当前版本主要用于客户需求整理、AI
              设计方案生成、视觉效果确认和修改记录。
              输出内容不直接作为黄金珠宝生产、加工或工程文件。
            </p>
          </section>
        </div>
      </div>

      <section
        id="requirement-form"
        className="bg-white text-stone-900"
      >
        <RequirementForm />
      </section>
    </main>
  );
}