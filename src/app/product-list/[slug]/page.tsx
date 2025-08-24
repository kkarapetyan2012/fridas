type Props = {
  params: { id: string };
};

export default function ProductDetailsPage({ params }: Props) {
  return (
    <div>
      <h1 className="text-2xl font-bold">Product Details</h1>
      <p>Product ID: {params.id}</p>
    </div>
  );
}
