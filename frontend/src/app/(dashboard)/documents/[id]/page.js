import DocumentDetails from "@/components/documents/DocumentDetails";

export const metadata = { title: "Document Details | DevMentor AI" };

export default async function DocumentPage({ params }) {
  const { id } = await params;

  return <DocumentDetails key={id} id={id} />;
}
