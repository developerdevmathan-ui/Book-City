import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/hello`)
      .then((response) => {
        setMessage(response.data.message);
      });
  }, []);

  return <h1>{message}</h1>;
}

export default App;