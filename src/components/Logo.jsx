import styles from "./Logo.module.css";
import { Link } from "react-router-dom";
export default function () {
  return (
    <Link>
      <img src="/hero/Logo.svg" alt="Zentra logo" className="logo" />
    </Link>
  );
}
