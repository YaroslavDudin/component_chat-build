import { useEffect } from "react";
import "./App.css";
import RegisterAndLoginForm from "./components/register-login-form/RegisterAndLoginForm.jsx";
import Aside from "./components/main-page/aside/aside.jsx";
import Chat from "./components/chat/chat.jsx";

function App() {

	useEffect(() => {
		fetch("/api")
			.then((response) => response.json())
			.then((data) => console.log(data));
	}, []);
	return (
		<>
			<Aside></Aside>
			<Chat></Chat>
		{/*<RegisterAndLoginForm></RegisterAndLoginForm>*/}
		</>
	);
}

export default App;
