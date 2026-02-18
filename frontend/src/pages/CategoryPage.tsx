import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function CategoryPage() {
  const { name } = useParams();
  const navigate = useNavigate();

  const categoryData = products.find(
    (cat) => cat.category.replace(/ /g, "-") === name
  );

  useEffect(() => {
    if (!categoryData) {
      navigate("/"); // redirect to home if invalid category
    }
  }, [categoryData, navigate]);

  if (!categoryData) return null;

  return (
    <div className="category-page">
      <h1>{categoryData.category}</h1>
      <p className="category-description">{categoryData.description}</p>

      <div className="grid">
        {categoryData.items.map((item) => (
          <ProductCard
  key={item.id}
  name={item.name}
  image={item.image}
/>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
