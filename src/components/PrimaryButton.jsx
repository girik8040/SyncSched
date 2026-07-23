import "./components.css";

export default function PrimaryButton({
  children,
  type = "button",
  onClick,
  disabled = false,
  variant = "primary",
  fullWidth = false,
}) {
  const classes = [
    "button",
    `button-${variant}`,
    fullWidth ? "button-full" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classes}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="sheen" aria-hidden="true" />
      {children}
    </button>
  );
}
