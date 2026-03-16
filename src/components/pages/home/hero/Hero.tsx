"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

// Импорт стилей Swiper
import "swiper/css";
import "swiper/css/effect-fade";

import img1 from "@/assets/images/WhatsApp_Image_2025-06-10_at_11.50.48_1_EiDwy1b.jpeg";
import img2 from "@/assets/images/IMG_3885_hcbNHy6.jpeg";
import img3 from "@/assets/images/DSC04530.jpeg";
import logo from "@/assets/images/logo_footer.3324f0fd3b18b3f3e69a.png";


import map from "@/assets/images/kg-07.png"

const images = [img1, img2, img3];

const Hero = () => {
	return (
		<section className="relative h-[650px] w-full overflow-hidden text-white">
			{/* Слайдер на фоне */}
			<div className="absolute inset-0 z-0">
				<Swiper
					modules={[Autoplay, EffectFade]}
					effect="fade"
					speed={1200}
					autoplay={{ delay: 5000, disableOnInteraction: false }}
					loop={true}
					className="h-full w-full">
					{images.map((img, index) => (
						<SwiperSlide key={index}>
							<div className="relative h-full w-full">
								<Image
									src={img}
									alt={`Slide ${index}`}
									fill
									className="object-cover"
									priority={index === 0}
								/>
								{/* Легкое общее затемнение */}
								<div className="absolute inset-0 bg-black/50"></div>
							</div>
						</SwiperSlide>
					))}
				</Swiper>
			</div>

			{/* Контент */}
			<div className="relative z-10 h-full container mx-auto px-6 flex  justify-between items-center">
				<div className="max-w-4xl ">
					{/* Заголовок с синим фоном как на скрине */}
					<h1 className="text-2xl md:text-3xl font-bold uppercase tracking-widest leading-[1.6] mb-3 ">
						Кыргыз Республикасынын
					</h1>

					<h1 className="text-2xl md:text-3xl font-bold uppercase tracking-widest leading-[1.6] mb-3 ">
						жергиликтүү өз алдынча
					</h1>

					<h1 className="text-2xl md:text-3xl font-bold uppercase tracking-widest leading-[1.6] mb-3 ">
						башкарууларынын союзу
					</h1>

					<div className="flex items-start gap-6">
						{/* Логотип на синем фоне */}
						<div className="  p-4 flex items-center justify-center min-w-[140px]">
							<Image
								src={logo}
								alt="logo"
								width={200}
								className="object-contain"
							/>
						</div>
					</div>
				</div>

				<Image width={700} src={map} alt="map" />
			</div>
		</section>
	);
};

export default Hero;
