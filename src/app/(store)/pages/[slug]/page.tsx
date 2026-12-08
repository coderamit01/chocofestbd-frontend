import { permanentRedirect } from "next/navigation";
import { Suspense } from "react";

type OldPagePathProps = {
  params: Promise<{ slug: string }>;
};

async function RedirectToPage({ params }: OldPagePathProps) {
  const { slug } = await params;
  permanentRedirect(`/${slug}`);
  return null;
}

export default function OldPagePath(props: OldPagePathProps) {
  return (
    <Suspense>
      <RedirectToPage {...props} />
    </Suspense>
  );
}
