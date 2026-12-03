import  parks  from "@/data/parks.json"
import { notFound } from "next/navigation";

type ParkDetailProps = {
  params: Promise<{id: string}>
}

export default async function ParkDetailPage({
	params,
}: ParkDetailProps) {
  const { id } = await params;
  const park = parks.find((parkItem)=> parkItem.id === id)
  if (!park) {
    notFound();
  }
  return (
		<main>
			<h1>{park.name}</h1>
			<p>{park.district}區</p>
		</main>
	);
}
