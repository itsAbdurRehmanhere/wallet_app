import SplashLoader from "./SplashLoader";

const PageLoader = ({ message = "Loading your transactions..." }) => {
  return <SplashLoader message={message} />;
};
export default PageLoader;