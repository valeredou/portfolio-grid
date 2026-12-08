import Experience from "@/components/Experience";

export default async function Page({ params }) {
  const { lng } = await params;
  return <Experience lng={lng} />;
}
