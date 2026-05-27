"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, use } from "react";
import { ProductType } from "@/lib/product-type/product";
import Image from "next/image";

async function getProduct(uuid: string): Promise<ProductType> {
  const baseUrl = "https://ishop.cheat.casa/api/v1";
  const res = await fetch(`${baseUrl}/products/${uuid}`, { cache: "no-store" });
  const json = await res.json();
  return json.data ?? json;
}

export default function ProductModal({ params }: { params: Promise<{ uuid: string }> }) {
  const { uuid } = use(params);  // 👈 unwrap params with use()
  const router = useRouter();
  const [product, setProduct] = useState<ProductType | null>(null);

  useEffect(() => {
    getProduct(uuid).then(setProduct);
  }, [uuid]);

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center"
      onClick={() => router.back()}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => router.back()}
          className="absolute top-3 right-4 text-gray-400 hover:text-black text-2xl"
        >
          ✕
        </button>

        {!product ? (
          <div className="text-center py-10">Loading...</div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <Image
              src={product.thumbnail}
              alt={product.name}
              width={250}
              height={250}
              className="object-contain"
            />
            <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
            <div className="text-yellow-400 text-lg">
              ★★★★★ <span className="text-gray-500 text-sm ml-1">5.0</span>
            </div>
            <p className="text-3xl font-bold text-cyan-700">${product.priceOut}</p>
            <button className="w-full bg-cyan-700 text-white py-2.5 rounded-lg hover:bg-cyan-800">
              Add to cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}