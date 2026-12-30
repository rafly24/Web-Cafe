import styles from "./Button.module.css";
interface Proptypes {
  type?: "button" | "submit" | "reset";
  children: string;
  onClick?: () => void;
  className?: string;
  color?: "primary" | "secondary";
}
const Button = (props: Proptypes) => {
  const { type = "button", children, color = "primary", className } = props;
  return (
    <button
      className={`${styles.button} ${styles[`button-${color}`]} ${className}`}
      type={type}
      {...props} //spread operator untuk jaga jika ada props yang belum didefinisikan
    >
      {" "}
      {children}
    </button>
  );
};
export default Button;
