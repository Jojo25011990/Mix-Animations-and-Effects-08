const Button = ({ text, onClick }) => {
	return (
		<button type="button" className="btn-pause-running" onClick={onClick}>
			{text}
			<span></span>
			<span></span>
			<span></span>
			<span></span>
		</button>
	);
};

export default Button;
