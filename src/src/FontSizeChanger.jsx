import { useState } from "react";

function FontSizeChanger() {
  const [fontSize, setFontSize] = useState(16);

  const handleIncrease = () => {
    setFontSize(fontSize + 2);
  };

  const handleDecrease = () => {
    setFontSize(fontSize - 2);
  };

  const handleReset = () => {
    setFontSize(16);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Ứng dụng tăng / giảm cỡ chữ</h2>

      {/* Hiển thị cỡ chữ hiện tại */}
      <p>Cỡ chữ hiện tại: {fontSize}px</p>

      {/* Đoạn văn bản */}
      <p style={{ fontSize: fontSize + "px" }}>
        Chào mừng bạn đến với React!
      </p>

      {/* Các nút */}
      <div>
        <button onClick={handleIncrease}>Zoom In</button>
        <button onClick={handleDecrease} style={{ margin: "0 10px" }}>
          Zoom Out
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default FontSizeChanger;
