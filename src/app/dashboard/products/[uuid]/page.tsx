import { ProductType } from "@/lib/product-type/product";
import Image from "next/image";

async function getProduct(uuid: string): Promise<ProductType> {
  const baseUrl = "https://ishop.cheat.casa/api/v1";
  const res = await fetch(`${baseUrl}/products/${uuid}`, { cache: "no-store" });
  const json = await res.json();
  return json;
}

export default async function ProductDetailPage({ params }: 
  { params:Promise<{uuid: string}> }) {
    const {uuid} = await params;
    console.log("====> uuid", uuid)
  
  const product = await getProduct(uuid);
  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-2xl shadow">
      <Image
        src={product.thumbnail}
        alt={product.name}
        width={400}
        height={400}
        className="object-contain w-full"
      />
      <h1 className="text-3xl font-bold mt-4">{product.name}</h1>
      <p className="text-2xl text-cyan-700 font-bold mt-2">${product.priceOut}</p>
      <button className="mt-4 w-full bg-cyan-700 text-white py-2.5 rounded-lg hover:bg-cyan-800">
        Add to cart
      </button>
    </div>
  );
}