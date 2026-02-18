type Props = {
  name: string;
  image: string;
};

const ProductCard = ({ name, image }: Props) => {
  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h4>{name}</h4>
    </div>
  );
};

export default ProductCard;
