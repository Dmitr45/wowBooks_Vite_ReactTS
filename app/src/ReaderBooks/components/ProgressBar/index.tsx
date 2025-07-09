export function ProgressBar(props: { progress: number }) {
  return (
    <div
      style={{
        width: `${props.progress}%`,
        height: "100%",
        background: "linear-gradient(270deg, #93DBFF 0%, #00AAFF 100%)",
        borderTopLeftRadius: "10px",
        borderTopRightRadius: props.progress === 100 ? "10px" : "none",
      }}
    ></div>
  );
}
