import { PageContainer } from "@/components/ui/page-container";

export default function AccountLoading() {
  return (
    <PageContainer className="space-y-6 py-10">
      <div className="h-4 w-24 rounded-full bg-[var(--color-line)]" />
      <div className="h-12 w-60 rounded-full bg-[var(--color-line)]/70" />
      <div className="h-40 rounded-[var(--radius-lg)] border border-[var(--color-line)] bg-[var(--color-surface)]" />
      <div className="grid gap-4 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-48 rounded-[var(--radius-md)] border border-[var(--color-line)] bg-[var(--color-surface)]"
          />
        ))}
      </div>
    </PageContainer>
  );
}
