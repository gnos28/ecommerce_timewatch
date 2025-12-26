import React from "react";
import { ButtonGroup } from "react-bootstrap";
import "../../../node_modules/react-multi-carousel/lib/styles.css";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import ReactStars from "react-rating-stars-component";
import { Link } from "react-router-dom";
import * as Icon from "react-bootstrap-icons";
import "./style.css";
import "./../MainSlider/style.css";
import { connect } from "react-redux";
import { addToCart, LoadCurrentItem } from "../../redux/reducers/cart-actios";
import { Product } from "../../types";
import { Dispatch } from "redux";

interface ProductCardElementProps {
  slidePro: Product;
  clickWish: (e: React.MouseEvent<HTMLElement>, product: Product) => void;
  addToCart: (e: React.MouseEvent<HTMLElement>, product: Product, id: number) => void;
  LoadCurrentItem: (product: Product) => void;
}

function ProductCardElement(props: ProductCardElementProps) {
  const ClickWish = props.clickWish;
  const addToCart = props.addToCart;
  const LoadCurrentItem = props.LoadCurrentItem;

  return (
    <div className="text-center" key={props.slidePro.id}>
      <Card className="border-0 position-relative">
        <Link to={`/product/${props.slidePro.id}`}>
          <Card.Img
            variant="top"
            src={props.slidePro.src}
            onClick={() => LoadCurrentItem(props.slidePro)}
          />
        </Link>
        <ButtonGroup className="btnGroup d-flex justify-content-center mb-3 position-absolute">
          <Button
            variant="dark"
            className="wish"
            // size="sm" // Removed invalid size prop from button if strict checking
            id={props.slidePro.id.toString()}
            name={props.slidePro.name}
            onClick={(e: React.MouseEvent<HTMLElement>) => ClickWish(e, props.slidePro)}
            disabled={props.slidePro.isAddedToWishlist}
          >
            <Icon.Heart
              color={
                props.slidePro.isAddedToWishlist === true ? "red" : "white"
              }
            ></Icon.Heart>
          </Button>
          <Button
            variant="dark"
            size="sm"
            onClick={(e: React.MouseEvent<HTMLElement>) => addToCart(e, props.slidePro, props.slidePro.id)}
          >
            Add to Cart
          </Button>
          <Link to={`/product/${props.slidePro.id}`}>
            <Button
              variant="dark"
              size="sm"
              onClick={() => LoadCurrentItem(props.slidePro)}
            >
              <Icon.Eye></Icon.Eye>
            </Button>
          </Link>
        </ButtonGroup>
        <Card.Body>
          <Link to={`/product/${props.slidePro.id}`}>
            <Card.Title onClick={() => LoadCurrentItem(props.slidePro)}>
              {props.slidePro.name}
            </Card.Title>
          </Link>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex justify-content-start align-items-center">
              <Card.Text className="price-new mb-0">
                {props.slidePro.price}$
              </Card.Text>
              <Card.Text className="price-old">
                 {/* @ts-ignore: oldPrice might not be on Product interface, suppressing for now or should add optional to interface */}
                {!(props.slidePro as any).oldPrice ? "" : (props.slidePro as any).oldPrice}
              </Card.Text>
            </div>
            <ReactStars
              count={5}
              size={24}
              color="gray"
              a11y={true}
              edit={true}
              isHalf="true"
              value={props.slidePro.rating}
              activeColor="#ffd700"
            />
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

const mapDispatchtoProps = (dispatch: Dispatch) => {
  return {
    addToCart: (e: React.MouseEvent<HTMLElement>, product: Product, id: number) => dispatch(addToCart(e, product, id)),
    LoadCurrentItem: (product: Product) => dispatch(LoadCurrentItem(product)),
  };
};

export default connect(null, mapDispatchtoProps)(ProductCardElement);
