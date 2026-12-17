import { NotFoundMessage } from "@/components/store/not-found/not-found-message";
import { PageContainer } from "@/components/store/ui/page-container";

export default function StoreNotFoundPage() {
  return (
    <PageContainer page>
      <NotFoundMessage />
    </PageContainer>
  );
}
