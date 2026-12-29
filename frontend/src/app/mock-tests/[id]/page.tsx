import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getMockTestById } from "@/lib/api";
import { MockTestRunner } from "@/components/MockTestRunner";

export default async function MockTestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const test = await getMockTestById(id);
  if (!test) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <Link
        href="/mock-tests"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6b7280] hover:text-[#25a6eb] transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Mock Tests
      </Link>

      <MockTestRunner test={test} />
    </div>
  );
}
