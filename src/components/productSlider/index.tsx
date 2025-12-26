import { Container } from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "./style.css";
import "./../MainSlider/style.css";
import ProductCardElement from "./utility";
import { ProductsResponsive } from "../../services/responsive";
import { useDispatch, connect } from "react-redux";
import { useEffect, MouseEvent } from "react";
import { loadProducts } from "../../redux/reducers/cart-actios";
import { Product } from "../../types";
import { Dispatch } from "redux";

interface ProductCardProps {
  slides: Product[];
  loadProducts: (products: Product[]) => void;
}

function ProductCard(props: ProductCardProps) {
  let slidess = props.slides;
  let loadProducts = props.loadProducts;
  const dispatch = useDispatch();

  const handleToWish = (e: MouseEvent<HTMLElement>, data: Product) => {
    e.preventDefault();
    let btn = e.currentTarget;
    dispatch({ type: "ADD_TO_WISH", payload: { product: data, button: btn } });
    data.isAddedToWishlist = true;
   /* if(data.isAddedToWishlist === true) {
      btn.setAttribute("disabled", "true");
      btn.style.color = "red";
    }*/
  }

  useEffect(() => {
    loadProducts(slidess);
    const wishedProducts = slidess.filter((element: Product) => element.isAddedToWishlist === true);
    console.log(wishedProducts);
  }, [loadProducts, slidess]);

  return (
    <div className="productSlider mb-5 mt-5">
      <Container>
        <h5 className="text-left mb-4 ms-4">FEATURED PRODUCTS</h5>
        <Carousel responsive={ProductsResponsive}>
          {slidess.map((slide: Product) => (
            <ProductCardElement key={slide.id} slidePro={slide} clickWish={handleToWish} />
          ))}
        </Carousel>
      </Container>
    </div>
  );
}

const mapDispatchtoProps = (dispatch: Dispatch) => {
  return {
    loadProducts: (products: Product[]) => dispatch(loadProducts(products)),
  };
};

export default connect(null, mapDispatchtoProps)(ProductCard);
