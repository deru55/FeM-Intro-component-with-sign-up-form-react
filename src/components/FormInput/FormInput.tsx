import errorIcon from "../../assets/images/icon-error.svg";

const FormInput = ({ type = "text", name, value, placeholder, onChange, error, ariaLabel }) => {
  return (
    <div className={`form__field ${error ? "form-field--error" : ""}`}>
      <input
        type={type}
        name={name}
        className="form__input"
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        aria-label={ariaLabel}
        aria-invalid="false"
        aria-describedby={`${name}-error`}
      />

      <img src={errorIcon} alt="" className="form__error-icon" />

      <p id={`${name}-error`} className="form__error_msg" data-error-msg></p>
    </div>
  );
};

export default FormInput;
