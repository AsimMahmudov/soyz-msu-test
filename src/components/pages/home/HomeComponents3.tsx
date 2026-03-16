import Hero3 from "./hero3/Hero3";
import img from "@/assets/images/kg-07.png";
import Image from "next/image";

const HomeComponents3 = () => {
	return (
		<>
			<Hero3 />
			<div className="container flex justify-center items-center">
				<Image width={800} src={img} alt="" />
			</div>
		</>
	);
};

export default HomeComponents3;
