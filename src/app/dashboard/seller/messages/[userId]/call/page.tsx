import Link from "next/link";

export default async function SellerVideoCall({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;

  return (
    <div>
      <Link
        href={`/dashboard/seller/messages/${userId}`}
        className="mb-4 inline-flex text-sm text-muted-foreground hover:text-foreground"
      >
        &larr; Back to chat
      </Link>
      <div className="rounded-xl border bg-card p-12 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted text-3xl">
          📹
        </div>
        <h2 className="text-xl font-bold">Video Calls Coming Soon</h2>
        <p className="mt-2 text-muted-foreground max-w-md mx-auto">
          Schedule face-to-face video calls with buyers to discuss property
          details, negotiate terms, and build trust — all within the platform.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href={`/dashboard/seller/messages/${userId}`}
            className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Continue in Chat
          </Link>
        </div>
      </div>
    </div>
  );
}
