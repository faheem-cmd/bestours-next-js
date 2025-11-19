import "../../styles/main.css";
import { APIProvider } from "../api/APIProvider";
import { Toaster } from "react-hot-toast";

function MyApp({ Component, pageProps }) {
  return (
    <APIProvider>
      <Toaster position="top-center" />
      <Component {...pageProps} />
    </APIProvider>
  );
}

export default MyApp;
