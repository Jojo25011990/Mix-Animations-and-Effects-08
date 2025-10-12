import { useRef, useEffect, useState } from "react";

const Title = ({ isMainHeading = true }) => {
	const secondHeading = "Css Art Headphones";
	const refSecondHeading = useRef(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.8 }
		);

		if (refSecondHeading.current)
			observer.observe(refSecondHeading.current);

		return () => observer.disconnect();
	}, []);

	return isMainHeading ? (
		<h1 className="title">Welcome</h1>
	) : (
		<h2
			ref={refSecondHeading}
			className={`second-title ${visible ? "animate" : ""}`}
		>
			{secondHeading.split("").map((letter, index) => (
				<span key={index} style={{ "--i": index + 1 }}>
					{letter}
				</span>
			))}
		</h2>
	);
};

export default Title;
