import MentorProfileClient from "./MentorProfileClient";

type PageProps = {
  params: Promise<{id: string;}>;
};

export const instant = false;

export default async function MentorProfilePage({ params }: PageProps) {
  const { id } = await params;

  return <MentorProfileClient id={id} />;
}

