import { PageContainer } from "@/components/ui/page-container";

export default function CheckoutLoading() {
  return (
    <PageContainer className="space-y-6 py-10">
      <div className="h-4 w-24 rounded-full bg-[var(--color-line)]" />
      <div className="h-12 w-72 rounded-full bg-[var(--color-line)]/70" />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.88fr]">
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-44 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)]"
            />
          ))}
        </div>
        <div className="space-y-4">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-40 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)]"
            />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
