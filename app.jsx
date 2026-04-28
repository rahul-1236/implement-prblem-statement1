import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  // API fetch function
  const fetchData = async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>API Data</h1>

      {data.slice(0, 5).map((item) => (
        <div key={item.id} style={{ marginBottom: "15px" }}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default App;