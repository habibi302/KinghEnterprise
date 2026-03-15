import React, { useMemo, useState } from "react";
import { Country, State } from "country-state-city";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";

const defaultStates = State.getStatesOfCountry("US");

function validate(values) {
  const errors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const phonePattern =
    /(\+|00)(297|93|244|1264|358|355|376|971|54|374|1684|1268|61|43|994|257|32|229|226|880|359|973|1242|387|590|375|501|1441|591|55|1246|673|975|267|236|1|61|41|56|86|225|237|243|242|682|57|269|238|506|53|5999|61|1345|357|420|49|253|1767|45|1809|1829|1849|213|593|20|291|212|34|372|251|358|679|500|33|298|691|241|44|995|44|233|350|224|590|220|245|240|30|1473|299|502|594|1671|592|852|504|385|509|36|62|44|91|246|353|98|964|354|972|39|1876|44|962|81|76|77|254|996|855|686|1869|82|383|965|856|961|231|218|1758|423|94|266|370|352|371|853|590|212|377|373|261|960|52|692|389|223|356|95|382|976|1670|258|222|1664|596|230|265|60|262|264|687|227|672|234|505|683|31|47|977|674|64|968|92|507|64|51|63|680|675|48|1787|1939|850|351|595|970|689|974|262|40|7|250|966|249|221|65|500|4779|677|232|503|378|252|508|381|211|239|597|421|386|46|268|1721|248|963|1649|235|228|66|992|690|993|670|676|1868|216|90|688|886|255|256|380|598|1|998|3906698|379|1784|58|1284|1340|84|678|681|685|967|27|260|263)(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\d{4,20}$/;

  if (!values.firstName) {
    errors.firstName = "First name is required.";
  }

  if (!values.lastName) {
    errors.lastName = "Last name is required.";
  }

  if (!values.streetAddress) {
    errors.streetAddress = "Street address is required.";
  }

  if (!values.town) {
    errors.town = "Town is required.";
  }

  if (!values.zipCode) {
    errors.zipCode = "ZIP code is required.";
  }

  if (!values.phoneNumber || !phonePattern.test(values.phoneNumber)) {
    errors.phoneNumber = "Enter a valid phone number with country code.";
  }

  if (!values.email) {
    errors.email = "Email is required.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "This is not a valid email format.";
  }

  return errors;
}

function Order() {
  const location = useLocation();
  const navigate = useNavigate();
  const products = useMemo(() => location.state?.products || [], [location.state?.products]);
  const orderTotal = location.state?.subTotal || 0;
  const [formValues, setFormValues] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    streetAddress: "",
    town: "",
    zipCode: "",
    phoneNumber: "+",
    email: "",
    message: "",
    countryIsoCode: "US",
    stateName: defaultStates[0]?.name || "",
    image: null
  });
  const [formErrors, setFormErrors] = useState({});

  const countries = Country.getAllCountries();
  const states = State.getStatesOfCountry(formValues.countryIsoCode);
  const selectedCountry = Country.getCountryByCode(formValues.countryIsoCode);

  function updateField(fieldName, value) {
    setFormValues((currentValues) => ({
      ...currentValues,
      [fieldName]: value
    }));
  }

  function handleCountryChange(event) {
    const nextCountryIsoCode = event.target.value;
    const nextStates = State.getStatesOfCountry(nextCountryIsoCode);

    setFormValues((currentValues) => ({
      ...currentValues,
      countryIsoCode: nextCountryIsoCode,
      stateName: nextStates[0]?.name || ""
    }));
  }

  function handleProceedToPayment(event) {
    event.preventDefault();

    const errors = validate(formValues);
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    navigate("/checkout", {
      state: {
        total: orderTotal,
        orderDraft: {
          name: `${formValues.firstName} ${formValues.lastName}`.trim(),
          cName: formValues.companyName,
          country: selectedCountry?.name || "",
          address: formValues.streetAddress,
          town: formValues.town,
          state: formValues.stateName,
          zipCode: formValues.zipCode,
          phoneNumber: formValues.phoneNumber,
          email: formValues.email,
          message: formValues.message,
          image: formValues.image,
          subTotal: String(orderTotal),
          total: String(orderTotal),
          products
        }
      }
    });
  }

  if (!products.length) {
    return (
      <>
        <Header showSearchBar={false} />
        <div className="container py-5">
          <h3 className="text-center text-warning">Your cart is empty.</h3>
        </div>
      </>
    );
  }

  return (
    <>
      <Header showSearchBar={false} />
      <div className="container">
        <h1 className="text-warning text-center mb-5 mt-5">CHECKOUT</h1>
        <div className="pt-2">
          <label className="form-label" htmlFor="formFile">Insert an Image</label>
          <input
            className="form-control input-sm"
            onChange={(event) => updateField("image", event.target.files[0])}
            type="file"
            id="formFile"
          />
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="row">
              <h1>Billing details</h1>
              <div className="col-md-6">
                <label className="form-label" htmlFor="fnamebox">First Name</label>
                <input
                  className="form-control"
                  value={formValues.firstName}
                  onChange={(event) => updateField("firstName", event.target.value)}
                  type="text"
                  id="fnamebox"
                />
                <p style={{ color: "red" }}>{formErrors.firstName}</p>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="lnamebox">Last Name</label>
                <input
                  className="form-control"
                  value={formValues.lastName}
                  onChange={(event) => updateField("lastName", event.target.value)}
                  type="text"
                  id="lnamebox"
                />
                <p style={{ color: "red" }}>{formErrors.lastName}</p>
              </div>

              <div className="mt-3">
                <label className="form-label" htmlFor="companynamebox">Company name (optional)</label>
                <input
                  className="form-control"
                  value={formValues.companyName}
                  onChange={(event) => updateField("companyName", event.target.value)}
                  type="text"
                  id="companynamebox"
                />
              </div>

              <div className="mt-3">
                <label className="form-label" htmlFor="countrybox">Country / Region *</label>
                <select
                  className="form-select form-select-sm textarea"
                  onChange={handleCountryChange}
                  id="countrybox"
                  value={formValues.countryIsoCode}
                >
                  {countries.map((country) => (
                    <option key={country.isoCode} value={country.isoCode}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-3">
                <label className="form-label" htmlFor="streetbox">Street address *</label>
                <input
                  className="form-control"
                  type="text"
                  value={formValues.streetAddress}
                  onChange={(event) => updateField("streetAddress", event.target.value)}
                  id="streetbox"
                  placeholder="House number and street name"
                />
                <p style={{ color: "red" }}>{formErrors.streetAddress}</p>
              </div>

              <div className="mt-3">
                <label className="form-label" htmlFor="towncitybox">Town / City *</label>
                <input
                  className="form-control"
                  value={formValues.town}
                  onChange={(event) => updateField("town", event.target.value)}
                  type="text"
                  id="towncitybox"
                />
                <p style={{ color: "red" }}>{formErrors.town}</p>
              </div>

              <div className="mt-3">
                <label className="form-label" htmlFor="statebox">State *</label>
                <select
                  className="form-select form-select-sm textarea"
                  onChange={(event) => updateField("stateName", event.target.value)}
                  id="statebox"
                  value={formValues.stateName}
                >
                  {states.map((state) => (
                    <option key={state.isoCode} value={state.name}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-3">
                <label className="form-label" htmlFor="zipcodebox">ZIP Code *</label>
                <input
                  className="form-control"
                  value={formValues.zipCode}
                  onChange={(event) => updateField("zipCode", event.target.value)}
                  type="text"
                  id="zipcodebox"
                />
                <p style={{ color: "red" }}>{formErrors.zipCode}</p>
              </div>

              <div className="mt-3">
                <label className="form-label" htmlFor="phonenumberbox">Phone *</label>
                <input
                  className="form-control"
                  value={formValues.phoneNumber}
                  onChange={(event) => updateField("phoneNumber", event.target.value)}
                  type="text"
                  id="phonenumberbox"
                />
                <p style={{ color: "red" }}>{formErrors.phoneNumber}</p>
              </div>

              <div className="mt-3">
                <label className="form-label" htmlFor="emailbox">Email address *</label>
                <input
                  className="form-control"
                  value={formValues.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  type="text"
                  id="emailbox"
                />
                <p style={{ color: "red" }}>{formErrors.email}</p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <h1>Additional information</h1>
            <label className="form-label" htmlFor="notebox">Message</label>
            <textarea
              className="form-control"
              value={formValues.message}
              onChange={(event) => updateField("message", event.target.value)}
              id="notebox"
              cols="10"
              rows="5"
              placeholder="Notes about your order, e.g. special notes for delivery."
            ></textarea>
          </div>
        </div>

        <div className="cntainer">
          <h3 className="text-center text-warning">Checkout</h3>
          <table className="table tab">
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={`${product.title}-${index}`}>
                  <td>{product.title} - {product.size} x {product.qty}</td>
                  <td>${Number(product.qty) * Number(product.price)}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Subtotal</th>
                <th colSpan="2">${orderTotal}</th>
              </tr>
              <tr>
                <th scope="row">Total</th>
                <th colSpan="2">${orderTotal}</th>
              </tr>
            </tbody>
          </table>
        </div>
        <br />
        <p>
          Pay via PayPal; you can pay with your credit card if you do not have a PayPal account.
        </p>
        <div className="text-start">
          <button className="btn bg-warning text-white" onClick={handleProceedToPayment}>
            PROCEED TO PAYPAL
          </button>
        </div>
        <br />
        <br />
        <br />
      </div>
      <div className="copyright-text-style2">
        <p>2021 NAJGRAPHICS LLC. COPYRIGHT ALL RIGHTS RESERVED. THEME: SHOP ELITE BY THEMESAGA</p>
      </div>
    </>
  );
}

export default Order;

