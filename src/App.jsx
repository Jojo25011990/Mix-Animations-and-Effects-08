import Title from "./components/Title";
import Message from "./components/Message";
import Button from "./components/Button";
import { useState } from "react";
import CssArtHeadphones from "./components/CssArtHeadphones";
import SimpleForm from "./components/SimpleForm";
import FormContent from "./components/FormContent";

const App = () => {
	const [isActive, setIsActive] = useState(false);

	console.log();

	return (
		<>
			{/* Section 01 */}
			<section className="w-full h-screen flex flex-col items-center justify-center bg-primary-dark">
				<Title />
				<Message className={`${isActive ? "play" : "paused"}`} />

				<div className="flex gap-5 mt-10">
					<Button text={"Pause"} onClick={() => setIsActive(false)} />
					<Button text={"Play"} onClick={() => setIsActive(true)} />
				</div>
			</section>
			{/* End of Section 01 */}

			{/* Section 02 */}
			<section className="w-full h-screen flex flex-col items-center justify-center bg-primary-dark gap-10">
				<Title isMainHeading={false} />
				<CssArtHeadphones />
			</section>
			{/* End of Section 02 */}

			{/* Section 03 */}
			<section className="w-full h-screen flex items-center justify-center bg-primary-dark gap-10 px-10">
				<div className="w-full max-w-[1110px] flex justify-between gap-5 form-wrapper">
					<FormContent />
					<SimpleForm />
				</div>
			</section>
			{/* End of Section 03 */}
		</>
	);
};

export default App;
