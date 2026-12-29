import { useState, useEffect } from "react";


function useFetch(url) {

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function FetchData() {
            try {
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error("Request failed");
                }

                const result = await response.json();
                setData(result);
            }
            catch (error) {
                setError(error.message);

            }
            finally {
                setLoading(false);
            }
        }
        FetchData();
    },[url]);

    return {data, loading, error};
}

export default useFetch;