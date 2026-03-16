"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
	const pathname = usePathname();

	// Функция для проверки активного пути
	const isActive = (path: any) => pathname === path;

	return (
		<header className="bg-[#ffffff] fixed top-0 left-0 w-full z-50 border border-b-[#424242] py-3">
			<div className="container flex justify-center gap-6 items-center">
				<Link
					href="/"
					className={`transition-colors ${
						isActive("/") ? "text-blue-500 font-bold" : "text-gray-600"
					}`}>
					Вариант 1
				</Link>

				<Link
					href="/two"
					className={`transition-colors ${
						isActive("/two") ? "text-blue-500 font-bold" : "text-gray-600"
					}`}>
					Вариант 2
				</Link>

				<Link
					href="/three"
					className={`transition-colors ${
						isActive("/three") ? "text-blue-500 font-bold" : "text-gray-600"
					}`}>
					Вариант 3
				</Link>
			</div>
		</header>
	);
};

export default Header;
