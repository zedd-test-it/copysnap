import dynamic from "next/dynamic";
import { Sparkles } from "lucide-react";
import { Loader2 } from "lucide-react";

const GenerateForm = dynamic(
  () => import("@/components/input-form/generate-form").then((m) => ({ default: m.GenerateForm })),
  {
    loading: () => (
      <div className="flex min-h-[200px] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[var(--brand-violet)]" />
      </div>
    ),
  },
);

export default function GeneratePage() {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-1">
        <h1 className="flex items-center gap-2 text-lg font-bold">
          <Sparkles className="h-5 w-5 text-[var(--brand-violet)]" />
          카피 생성
        </h1>
        <p className="text-sm text-muted-foreground">
          주제를 입력하고 옵션을 선택하면 AI가 맞춤 카피를 만들어드려요
        </p>
      </section>

      <GenerateForm />
    </div>
  );
}
