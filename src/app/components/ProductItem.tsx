import Image from "next/image";
import Link from "next/link";

type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
};

type ProductItemProps = {
  isFavorite: boolean;
  isProductList: boolean;
  toggleFavorite: (id: number) => void;
  toggleFull: () => void;
  isFull: boolean;
  prod: Product;
};

export default function ProductItemPage({
  isFavorite,
  isProductList,
  toggleFavorite,
  toggleFull,
  isFull,
  prod,
}: ProductItemProps) {
  return (
    <li className="home-page-product-item">
      <div
        className={`home-page-product-item-wrraper ${
          isProductList ? "rounded-none" : "rounded-[24px]"
        } ${
          isFull
            ? "shadow-lg mt-0 rounded-none fixed top-0 left-0 w-screen h-screen p-4 bg-gray-500/80 border-none z-[3]"
            : ""
        }`}
      >
        {!isProductList && (
          <button
            type="button"
            aria-label="Toggle fullscreen"
            className="img-action"
            onClick={toggleFull}
          >
            <Image
              src="/icons/circle.svg"
              alt="circle"
              width={24}
              height={24}
              priority
            />
          </button>
        )}

        {isProductList && (
          <button
            type="button"
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            className="img-action"
            onClick={() => toggleFavorite(prod.id)}
          >
            <Image
              src={
                isFavorite
                  ? "/icons/heart-filled.svg"
                  : "/icons/heart-unfilled.svg"
              }
              alt="favorite"
              width={18}
              height={18}
              priority
            />
          </button>
        )}

        <Link
          href={`/product-list/${prod.id}`}
          className="home-page-product-link"
        >
          <Image
            src={prod.image}
            alt={prod.name}
            className="home-page-product-img"
            width={500}
            height={200}
          />
          {isProductList ? (
            <div className="prod-desc">
              <p className="prod-title font-geometria font-medium">
                {prod.name}
              </p>
              <p className="prod-price font-geometria font-medium">
                <span className="new-price">{prod.price}R</span>{" "}
                <span className="old-price">{prod.oldPrice}R</span>
              </p>
            </div>
          ) : (
            <p className="home-page-product-title font-geometria font-medium">
              {prod.name}
            </p>
          )}
        </Link>
      </div>
    </li>
  );
}
