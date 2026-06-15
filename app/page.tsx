export default function Home() {

  const products = 125;
  const orders = 57;
  const customers = 342;

  return (

    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >

      <h1>MIKROTEK Dashboard</h1>

      <p>
        Welcome to the Next.js Admin Dashboard
      </p>

      <br />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px"
        }}
      >

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            textAlign: "center"
          }}
        >
          <h2>Products</h2>
          <h3>{products}</h3>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            textAlign: "center"
          }}
        >
          <h2>Orders</h2>
          <h3>{orders}</h3>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
            textAlign: "center"
          }}
        >
          <h2>Customers</h2>
          <h3>{customers}</h3>
        </div>

      </div>

      <br />
      <br />

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "12px"
        }}
      >

        <h2>Company Information</h2>

        <p>
          Company: MIKROTEK
        </p>

        <p>
          Industry: Wire Drawing Dies & Precision Engineering
        </p>

        <p>
          Location: Bangalore, India
        </p>

      </div>

    </div>

  );

}