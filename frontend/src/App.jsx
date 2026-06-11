import { useState } from "react";

function App() {
  const [data, setData] = useState("");

  const getTime = async () => {
    const response = await fetch("http://192.168.233.131:5000");
    const text = await response.text();
    setData(text);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Multi Service App</h1>

        <div style={styles.status}>
          PostgreSQL Status: 🟢 Online
        </div>

        <button style={styles.button} onClick={getTime}>
          Get Database Time
        </button>

        {data && (
          <div style={styles.result}>
            <h3>Database Time</h3>
            <p>{data}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a"
  },

  card: {
    background: "#1e293b",
    padding: "40px",
    borderRadius: "16px",
    width: "600px",
    textAlign: "center",
    boxShadow: "0 0 20px rgba(0,0,0,0.4)"
  },

  title: {
    color: "white",
    marginBottom: "20px"
  },

  status: {
    color: "#4ade80",
    marginBottom: "25px",
    fontSize: "18px"
  },

  button: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px"
  },

  result: {
    marginTop: "30px",
    color: "white"
  }
};

export default App;
