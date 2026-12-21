import BookSessionClient from "./BookSessionClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export default async function BookSessionPage({ params }: PageProps) {
  const { id } = await params;

  return <BookSessionClient mentorId={id} />;
}
