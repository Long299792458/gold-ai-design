export default function HeroSection() {
  return (
    <section className="max-w-4xl">
      <div className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-300">
        AI Gold Design Project
      </div>

      <h1 className="mt-6 text-4xl font-bold leading-tight text-stone-100 sm:text-6xl">
        黄金产业
        <span className="text-amber-400"> AI 智能设计</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
        将客户的黄金珠宝定制需求快速转化为设计方案、视觉效果图和可持续修改的版本，
        降低客户、门店、设计师与工厂之间的沟通成本。
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <button
          type="button"
          className="rounded-xl bg-amber-400 px-6 py-3 font-semibold text-stone-950 transition hover:bg-amber-300"
        >
          开始设计
        </button>

        <button
          type="button"
          className="rounded-xl border border-stone-700 px-6 py-3 font-semibold text-stone-100 transition hover:border-stone-500 hover:bg-stone-900"
        >
          查看案例
        </button>
      </div>
    </section>
  );
}