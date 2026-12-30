import Link from "next/link";
import { TriangleAlert } from "@/components/icons";
import Button, { buttonStyles } from "@/components/ui/Button";
import EmptyState from "./EmptyState";

export default function ErrorState({ title, error, onRetry }) {
  return (
    <div role="alert">
      <EmptyState icon={TriangleAlert} title={title} description={error.message}>
        {error.status === 401 ? (
          <Link href="/login" className={`mt-5 ${buttonStyles()}`}>
            Log in
          </Link>
        ) : (
          <Button className="mt-5" onClick={onRetry}>
            Try again
          </Button>
        )}
      </EmptyState>
    </div>
  );
}
