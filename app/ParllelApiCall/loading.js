
const Loading = () => {
  return (
    <div className="skeleton-wrapper">
      {[1, 2, 3, 4, 5].map((item) => (
        <div className="skeleton-card" key={item}>
          <div className="skeleton-title"></div>
          <div className="skeleton-line"></div>
          <div className="skeleton-line"></div>
          <div className="skeleton-line" style={{ width: "60%" }}></div>
        </div>
      ))}
    </div>
  );
};

export default Loading;
