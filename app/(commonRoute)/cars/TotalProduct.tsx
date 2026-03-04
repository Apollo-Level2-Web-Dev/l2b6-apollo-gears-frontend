import { fetchCars } from "@/lib/fetchCars";

export default async function TotalProduct() {
  const cars = await fetchCars();
  return <div>TotalProduct: {cars?.data?.length || 0}</div>;
}
