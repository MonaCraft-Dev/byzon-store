import axios from "axios";
import { useEffect, useState } from "react";
import { DataContextState } from "./data-context";

const DataContext = ({ children }) => {
  const [Data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get("https://dummyjson.com/products", { signal: controller.signal })
      .then((res) => setData(res.data.products))
      .catch((error) => {
        if (!axios.isCancel(error)) {
          setError(error);
          console.error("Unable to load products:", error);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const category = (Data, product) => {
    const Apicate = Data.map((item) => {
      return item[product];
    });
    return ["All", ...new Set(Apicate)];
  };
  const categoryonlyData = category(Data, "category");
  return (
    <DataContextState.Provider
      value={{ Data, categoryonlyData, loading, error }}
    >
      {children}
    </DataContextState.Provider>
  );
};

export default DataContext;
