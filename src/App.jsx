import Navigation from "./components/NavigationCom";
import ProductCard from "./components/productCard";
import ProfileList from "./components/Users/ProfileList";

const App = () => {
  return (
    <div>
      <Navigation />

      <ProfileList />
    </div>
  );
};

export default App;
