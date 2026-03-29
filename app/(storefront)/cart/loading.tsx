import { PageContainer } from "@/components/ui/page-container";

export default function CartLoading() {
  return (
    <PageContainer className="space-y-6 py-10">
      <div className="h-4 w-20 rounded-full bg-[var(--color-line)]" />
      <div className="h-12 w-64 rounded-full bg-[var(--color-line)]/70" />
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-32 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)]"
            />
          ))}
        </div>
        <div className="h-80 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)]" />
      </div>
    </PageContainer>
  );
}
