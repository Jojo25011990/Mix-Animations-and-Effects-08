import { useState } from "react";

const SimpleForm = () => {
	const [nameError, setNameError] = useState(false);
	const [emailError, setEmailError] = useState(false);
	const [messageError, setMessageError] = useState(false);

	const [nameSuccess, setNameSuccess] = useState(false);
	const [emailSuccess, setEmailSuccess] = useState(false);
	const [messageSuccess, setMessageSuccess] = useState(false);

	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");

	const handleInputName = (e) => setName(e.target.value);
	const handleInpuEmail = (e) => setEmail(e.target.value);
	const handleInpuMessage = (e) => setMessage(e.target.value);

	const handleSubmit = (e) => {
		e.preventDefault();

		const trimEmailValue = email.trim().toLowerCase();
		const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

		const isValidEmail = emailRegex.test(trimEmailValue);

		const delayTime = (isError = true) => (isError ? 2000 : 750);

		if (name === "") {
			setNameError(true);

			setTimeout(() => {
				setNameError(false);
			}, delayTime());
		} else {
			setNameError(false);
			setNameSuccess(true);

			setTimeout(() => {
				setNameSuccess(false);
			}, delayTime(false));
		}

		if (!isValidEmail || trimEmailValue === "") {
			setEmailError(true);

			setTimeout(() => {
				setEmailError(false);
			}, delayTime());
		} else {
			setEmailError(false);
			setEmailSuccess(true);

			setTimeout(() => {
				setEmailSuccess(false);
			}, delayTime(false));
		}

		if (message === "") {
			setMessageError(true);

			setTimeout(() => {
				setMessageError(false);
			}, delayTime());
		} else {
			setMessageError(false);
			setMessageSuccess(true);

			setTimeout(() => {
				setMessageSuccess(false);
			}, delayTime(false));
		}

		if (name !== "" && isValidEmail && message !== "") {
			console.log(
				"Here could be a cool animation or effect, but this is enough for this mix project 🤣✌️"
			);
		}
	};

	return (
		<form
			className="w-full max-w-[500px] flex flex-col gap-10 p-10 text-white"
			noValidate
			autoComplete="off"
			onSubmit={handleSubmit}
		>
			<div className="w-full">
				<label htmlFor="name" className="sr-only">
					Name
				</label>
				<input
					type="text"
					id="name"
					placeholder="name"
					className={`w-full border-0 outline-0 py-2.5 pl-2.5 uppercase text-lg font-bold border-b-2 transition-colors duration-300 ${
						nameError
							? "border-b-red-primary"
							: nameSuccess
							? "border-b-green-700"
							: "border-b-white"
					} `}
					value={name}
					onChange={handleInputName}
				/>
				<p
					className={`text-red-primary uppercase text-xs pl-2.5 mt-1.5 error-message ${
						nameError ? "opacity-100 active" : "opacity-0"
					}`}
				>
					<span style={{ "--i": 1 }}>Please</span>{" "}
					<span style={{ "--i": 2 }}>enter</span>{" "}
					<span style={{ "--i": 3 }}>your</span>{" "}
					<span style={{ "--i": 4 }}>name.</span>
				</p>
			</div>
			<div className="w-full">
				<label htmlFor="email" className="sr-only">
					Email
				</label>
				<input
					type="email"
					id="email"
					placeholder="Email"
					className={`w-full border-0 outline-0 py-2.5 pl-2.5 uppercase text-lg font-bold border-b-2 transition-colors duration-300 ${
						emailError
							? "border-b-red-primary"
							: emailSuccess
							? "border-b-green-700"
							: "border-b-white"
					}`}
					value={email}
					onChange={handleInpuEmail}
				/>

				<p
					className={`text-red-primary uppercase text-xs pl-2.5 mt-1.5 error-message ${
						emailError ? "opacity-100 active" : "opacity-0"
					}`}
				>
					<span style={{ "--i": 1 }}>Please</span>{" "}
					<span style={{ "--i": 2 }}>check</span>{" "}
					<span style={{ "--i": 3 }}>your</span>{" "}
					<span style={{ "--i": 4 }}>email.</span>
				</p>
			</div>
			<div className="w-full">
				<label htmlFor="message" className="sr-only">
					Message
				</label>
				<textarea
					id="message"
					placeholder="Message"
					className={`w-full h-full max-h-[100px] border-0 outline-0 py-2.5 pl-2.5 mb-0 uppercase text-lg font-bold border-b-2 transition-colors duration-300 ${
						messageError
							? "border-b-red-primary"
							: messageSuccess
							? "border-b-green-700"
							: "border-b-white"
					}`}
					value={message}
					onChange={handleInpuMessage}
				></textarea>
				<p
					className={`text-red-primary uppercase text-xs pl-2.5 mt-1.5 error-message ${
						messageError ? "opacity-100 active" : "opacity-0"
					}`}
				>
					<span style={{ "--i": 1 }}>Please</span>{" "}
					<span style={{ "--i": 2 }}>enter</span>{" "}
					<span style={{ "--i": 3 }}>a</span>{" "}
					<span style={{ "--i": 4 }}>message.</span>
				</p>
			</div>

			<div className="w-full max-w-[176px] border-b-2 transition-colors duration-300 send-message-box">
				<input
					type="submit"
					value="Send Message"
					className="text-2xl uppercase font-bold text-left cursor-pointer pb-2.5"
				/>
			</div>
		</form>
	);
};

export default SimpleForm;
