import React from "react";
import img from "@/assets/images/kg-07.png";
import Hero2 from "./hero2/Hero2";
import Image from "next/image";

const HomeComponents2 = () => {
	return (
		<>
			<div className="container flex justify-center items-center">
				<Image width={800} src={img} alt="" />
			</div>
			<Hero2 />
		</>
	);
};

export default HomeComponents2;
