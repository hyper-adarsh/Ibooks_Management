import React, { useEffect, useState } from "react";
import axios from "axios";

function ImageList() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    axios.get("https://localhost:5001/api/Image")
      .then((res) => setImages(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>All Images</h2>
      {images.map((img) => (
        <img
          key={img.id}
          src={`data:image/jpeg;base64,${img.imageBase64}`}
          alt="uploaded"
          width="200"
          style={{ margin: "10px" }}
        />
      ))}
    </div>
  );
}
export default ImageList;
