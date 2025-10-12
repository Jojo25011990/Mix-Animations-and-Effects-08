import { useRef, useEffect, useState } from "react";

const FormContent = () => {
	const formHeading = "Simple Form";
	const formMessage =
		"Simple form here - custom animations, effects & validation all in one. Like this? Drop a like & follow❤️ Btw, the whole project is packed with custom animations & effects 🤣";

	const refFormMessage = useRef(null);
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

		if (refFormMessage.current) observer.observe(refFormMessage.current);

		return () => observer.disconnect();
	}, []);

	return (
		<div className="w-full max-w-[550px] text-white p-10">
			<h3 className={`mb-5 form-heading ${visible ? "animate" : ""}`}>
				{formHeading.split("").map((letter, index) => (
					<span
						className="inline-block text-6xl font-bold"
						key={index}
						style={{ "--i": index + 1 }}
					>
						{letter}
					</span>
				))}
			</h3>

			<p
				ref={refFormMessage}
				className={`space-x-1.5 form-message ${
					visible ? "animate" : ""
				}`}
			>
				{formMessage.split(" ").map((word, index) => (
					<span
						key={index}
						className="inline-block font-bold text-lg"
						style={{ "--i": index + 1 }}
					>
						{word}
					</span>
				))}
			</p>
		</div>
	);
};

export default FormContent;
