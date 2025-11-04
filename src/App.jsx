import { useState } from "react";

const images = [
  "https://picsum.photos/id/1015/600/400",
  "https://picsum.photos/id/1025/600/400",
  "https://picsum.photos/id/1035/600/400",
  "https://picsum.photos/id/1045/600/400",
];

function App() {
  const [current, setCurrent] = useState(0);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>React Image Viewer</h1>

      <div style={styles.viewer}>
        <button style={styles.button} onClick={handlePrev}>◀</button>

        <img
          src={images[current]}
          alt={`Image ${current + 1}`}
          style={styles.mainImage}
        />

        <button style={styles.button} onClick={handleNext}>▶</button>
      </div>

      <div style={styles.thumbnails}>
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Thumb ${index + 1}`}
            style={{
              ...styles.thumb,
              border: index === current ? "2px solid #007bff" : "2px solid transparent",
            }}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },
  heading: {
    marginBottom: "20px",
  },
  viewer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },
  mainImage: {
    width: "600px",
    height: "400px",
    objectFit: "cover",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
  },
  button: {
    padding: "10px 20px",
    fontSize: "20px",
    cursor: "pointer",
    borderRadius: "8px",
    background: "#007bff",
    color: "#fff",
    border: "none",
  },
  thumbnails: {
    display: "flex",
    justifyContent: "center",
    marginTop: "20px",
    gap: "10px",
  },
  thumb: {
    width: "100px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default App;
