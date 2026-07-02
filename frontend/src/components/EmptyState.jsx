function EmptyState({
  title,
  message,
  icon = "📭",
}) {
  return (
    <div
      className="card shadow-sm border-0 text-center p-5"
      style={{ maxWidth: "600px", margin: "50px auto" }}
    >
      <h1 style={{ fontSize: "4rem" }}>{icon}</h1>

      <h3 className="mt-3">{title}</h3>

      <p className="text-muted mt-2">
        {message}
      </p>
    </div>
  );
}

export default EmptyState;