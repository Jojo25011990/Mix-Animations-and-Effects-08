const Message = ({ className = "" }) => {
	const myName = "web.animations.and.effects";

	return (
		<p className={`my-name ${className}`}>
			{myName.split("").map((letter, index) => (
				<span key={index} style={{ "--i": index + 1 }}>
					{letter}
				</span>
			))}
		</p>
	);
};

export default Message;
