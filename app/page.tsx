"use client";

export default function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Test iPhone</h1>

      <button
        onClick={() => alert("FUNCIONA")}
        style={{
          fontSize: "24px",
          padding: "30px",
          background: "red",
          color: "white",
        }}
      >
        TEST
      </button>
    </div>
  );
}
