import { useEffect, useState } from "react";
import axios from "axios";

const Flipkart = () => {
  const [product, setProduct] = useState({
    title: null,
    price: 0,
    image: null,
    rating: {
      rate: 0,
    },
  });
  function LoadData() {
    var http = new XMLHttpRequest();
    http.open("get", "product.json", true);
    http.send();
    http.onreadystatechange = function () {
      if (http.readyState === 4) {
        console.log(http.responseText);
      }
    };
  }

  function loadDataWithFetch() {
    fetch("product.json")
      .then(function (response) {
        return response.json();
      })
      .then(function (product) {
        console.log("fetch products: ", product);
        setProduct(product);
      });
  }
  function fetchWithAxios() {
    axios
      .get("product.json")
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        console.log("Request End");
      });
  }

  useEffect(() => {
    // LoadData();
    // loadDataWithFetch();
    fetchWithAxios();
  }, []);
  return <div>Flipkart</div>;
};

export default Flipkart;
