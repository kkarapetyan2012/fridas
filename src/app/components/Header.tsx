import Image from "next/image";
import Link from "next/link";
import Input from "./Input";

export default function Header() {
  return (
    <header>
      <div className="mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-bold text-pink-600">
          <Image
            src="/images/logo.svg" 
            alt="Frida's"
            width={81}
            height={29}
            priority
          />
        </Link>

        <nav className="flex gap-6 text-gray-700">
          <Link href="/" className="hover:text-pink-600">
            Home
          </Link>
          <Link href="/product-list" className="hover:text-pink-600">
            Product list
          </Link>
          <Link href="/blog" className="hover:text-pink-600">
            Blog
          </Link>
          <Link href="/contact" className="hover:text-pink-600">
            Contact
          </Link>
        </nav>
      </div>
      <Input />
    </header>
  );
}
