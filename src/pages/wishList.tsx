import { Container, Table, Row } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, MouseEvent } from "react";
import ProductTrElement from "../components/productSlider/tableUtility";
import { RootState, WishItem } from "../types";

function WishListPage() {
  // const wishh = useRecoilState(wishList);

  const productsInWish = useSelector((state: RootState) => state.rw.wish);
  const dispatch = useDispatch();

  useEffect(() => {
    if (productsInWish.length === 0) {
      let wishShow = document.querySelector(".wishShow") as HTMLElement;
      let table = document.querySelector("Table") as HTMLElement;
      if (table) table.style.display = "none";
      if (wishShow) wishShow.innerHTML += "No Products in wish list";
    }
  }, [productsInWish]);

  const DeleteFromWish = (e: MouseEvent<HTMLElement>, data: WishItem) => {
    e.preventDefault();
    dispatch({ type: "DELETE_FROM_WISH", payload: data.id });
  };

  return (
    <div className="productSlider mb-5 mt-5">
      <Container>
        <h5 className="text-left mb-4">Wish Products</h5>
        <div className="col-12 wishShow">
          <Table bordered hover responsive="sm">
            <thead>
              <tr>
                <th>Product Img</th>
                <th>Name</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {productsInWish.map((slide) => (
                <ProductTrElement
                  product={slide}
                  isWish={true}
                  isCart={false}
                  deleteFromWish={DeleteFromWish}
                />
              ))}
            </tbody>
          </Table>
        </div>
      </Container>
    </div>
  );
}

export default WishListPage;
