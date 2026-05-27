import { ProductCardComponent } from "@/components/products/ProductCardComponent";
import { ProductType } from "@/lib/product-type/product";
//import { get } from "http";
import Link from "next/link";
import { Suspense } from "react";
// import { use } from "react";

//async function
// async function getProducts(){
//   try {
//     //calling fetching data from /api/product/route.ts
//     const res = await
//      fetch('http://localhost:3000/api/products',{
//       cache: 'no-store'
//      });
//      const products = await res?.json();
//      console.log(`====> Product data: ${products?.content}`)
//      return products; //data from api which display as object

//   } catch (err) {
//     console.error('Fetch error:', err)
//     throw new Error('Failed to fetch data from api')
//   }
// }

// async function getProducts() {
//    console.log('API URL:', process.env.BASE_ISHOP_API_URL)
//   try {
//     const res = await fetch(`${process.env.BASE_ISHOP_API_URL}/products`, {
//       cache: 'no-store'
//     });
async function getProducts() {
  const baseUrl =
    process.env.BASE_ISHOP_API_URL ?? "https://ishop.cheat.casa/api/v1";
  console.log("API URL:", baseUrl);
  try {
    const res = await fetch(`${baseUrl}/products`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("API error:", res.status, res.statusText);
      throw new Error(`API error: ${res.status}`);
    }

    const products = await res.json();
    console.log("Products:", products);
    // return products.data;
    return products.data ?? products.content ?? products ?? [];
  } catch (err) {
    console.error("Fetch error:", err);
    //throw new Error("Failed to fetch data from api");
    return [];  
  }
}

//loading suspense component
function LoadingSuspenseComponent() {
  return (
    <div className="flex space-x-2 justify-center items-center bg-white h-screen dark:invert">
      <span className="sr-only">Loading...</span>
      <div className="h-8 w-8 bg-black rounded-full animate-bounce [animation-delay:-0.3s]" />
      <div className="h-8 w-8 bg-black rounded-full animate-bounce [animation-delay:-0.15s]" />
      <div className="h-8 w-8 bg-black rounded-full animate-bounce" />
    </div>
  );
}

export default function ProductPageRoute() {
  return (
    <div>
      <div className="flex flex-wrap gap-5">
        {/* navbar for create and edit */}
        <Link href="/dashboard/create">Create</Link>
        <Link href="/dashboard/edit">Edit</Link>
      </div>
      {/* adding suspend */}
      <Suspense fallback={<LoadingSuspenseComponent />}>
        <ProductRenderingProcess />
      </Suspense>
    </div>
  );
}

async function ProductRenderingProcess() {
  const products = await getProducts();

  return (
    // <div>
    //   {/* navbar for create and edit */}
    //   <Link href="{'/dashboard/create'}">Create</Link>
    // </div>

    <div>
      <div className="flex gap-5">
        {products?.map(({ uuid, thumbnail, priceOut, name }: ProductType) => (
          <ProductCardComponent
            uuid={uuid}
            key={uuid}
            thumbnail={thumbnail}
            priceOut={priceOut}
            name={name}
          />
        ))}
      </div>
    </div>

    // display data here
  );
}
