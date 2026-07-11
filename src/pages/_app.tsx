import "../../styles/main.css";
import { APIProvider } from "../api/APIProvider";
import { Toaster } from "react-hot-toast";
import Head from "next/head";

function MyApp({ Component, pageProps }) {
  return (
    <APIProvider>
      <Head>
        <link rel="icon" href="/favicon.ico?v=2" />
        <link rel="shortcut icon" href="/favicon.ico?v=2" />
        <link rel="apple-touch-icon" href="/favicon.png?v=2" />
      </Head>
      <Toaster position="top-center" />
      <Component {...pageProps} />
    </APIProvider>
  );
}

export default MyApp;
