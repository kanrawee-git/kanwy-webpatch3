import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import Image from "next/image";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({
  name,
  description,
  price,
  inStock,
  image,
  category,
  tag,
}) {
  return (
    <div
      className={`h-full group flex flex-col justify-between overflow-hidden rounded-xl border-2 border-solid
     border-emerald-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10
     ${!inStock ? "opacity-60 grayscale-50" : ""}`}
    >
      {/*ทำให้ card จางลงและกดไม่ได้*/}
      <div>
        <Image
          src={image}
          alt={name}
          width={400}
          height={300}
          className="h-48 w-full object-cover"
        />
        <div className="px-6 py-3">
          <h3 className="mb-2 text-base font-bold text-emerald-950">
            {name}
            <span className="ml-2 rounded-xl bg-emerald-200 px-3 py-1 text-center text-sm font-medium text-emerald-950">
              {category}
            </span>
          </h3>
          <p className="text-base text-stone-600">{description}</p>
        </div>
        <div className="px-6 pb-2">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
            {tag}
          </span>
        </div>
      </div>
      <div className="px-6 pt-1 pb-4">
        <div className="mb-3 flex items-center justify-between"><LikeButton /><QuantityPicker /></div>
        <div className="flex items-center justify-between border-t border-stone-100 pt-1">
          <span className="text-lg font-bold text-emerald-800">
            {price} บาท
          </span>
          {inStock ? (
            <Button>สั่งเลย</Button>
          ) : (
            <span className="rounded-full bg-stone-100 px-3 py-1 text-lg font-medium text-stone-500">
              หมดชั่วคราว
            </span>
          )}
        </div>
      </div>

    </div>
  );
}
