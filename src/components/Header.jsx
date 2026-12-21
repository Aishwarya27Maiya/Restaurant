import "./Header.css";

const Header = () => {
  const handleViewMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="header">
      <div className="header-content">
        <h2>Order your favorite food here</h2>
        <p>Choose from a menu of fresh salads, rolls, pasta, desserts and more, made with quality ingredients. Add your favourites to the cart and get them delivered hot to your door.</p>
        <button type="button" onClick={handleViewMenu}>
          View Menu
        </button>
      </div>
    </div>
  );
};

export default Header;
