import { userProfileData, productData } from "../data.js";

import UserProfileCard from "./UserProfileCard.jsx";

import ProductInfoCard from "./ProductInfoCard.jsx";

function App() {
  return (
    <>
      <UserProfileCard user={userProfileData} />
      <ProductInfoCard product={productData} />
    </>
  );
}

export default App;
