export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;
  const data  = await fetch(`http://localhost:5000/api/v1/cars/${id}`);
  const car = await data.json();
  console.log(car);
  return <div>car details page {car.data.make} {car.data.model}</div>;
}

// React Client Component
// React server component 
// react server component Payload