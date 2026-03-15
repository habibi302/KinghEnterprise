import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import { clearCart } from "../../lib/cartStorage";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderDraft = location.state?.orderDraft;
  const paypalClientId = import.meta.env.VITE_PAYPAL_CLIENT_ID || "sb";

  if (!orderDraft) {
    return <Navigate to="/checkout/cart" replace />;
  }

  async function createOrderRecord() {
    const formData = new FormData();

    formData.append("name", orderDraft.name);
    formData.append("cName", orderDraft.cName);
    formData.append("country", orderDraft.country);
    formData.append("address", orderDraft.address);
    formData.append("town", orderDraft.town);
    formData.append("state", orderDraft.state);
    formData.append("zipCode", orderDraft.zipCode);
    formData.append("phoneNumber", orderDraft.phoneNumber);
    formData.append("email", orderDraft.email);
    formData.append("message", orderDraft.message);
    formData.append("subTotal", orderDraft.subTotal);
    formData.append("total", orderDraft.total);

    if (orderDraft.image) {
      formData.append("image", orderDraft.image);
    }

    orderDraft.products.forEach((product) => {
      formData.append("productsTitle[]", product.title);
      formData.append("productsPrice[]", product.price);
      formData.append("productsSize[]", product.size);
      formData.append("productsQty[]", product.qty);
      formData.append("productsImgurl[]", product.imgurl);
    });

    const response = await api.post("/orders", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    return response.data;
  }

  return (
    <PayPalScriptProvider options={{ "client-id": paypalClientId, currency: "USD" }}>
      <PayPalButtons
        className="text-center pt-5"
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  value: location.state.total
                }
              }
            ]
          });
        }}
        onApprove={async (data, actions) => {
          const details = await actions.order.capture();
          const orderResponse = await createOrderRecord();
          clearCart();
          const name = details.payer.name.given_name;
          alert(`Transaction completed by ${name}`);
          navigate("/orderconfirmed", {
            state: {
              isOrderCompleted: true,
              orderId: orderResponse.order?._id,
              customerName: name
            }
          });
        }}
      />
    </PayPalScriptProvider>
  );
}
