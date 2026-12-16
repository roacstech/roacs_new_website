import { redirect } from "next/navigation";

export default async function ProjectDetailRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/case-studies/${slug}`);
}
