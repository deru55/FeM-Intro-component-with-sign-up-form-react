import errorIcon from "../../assets/images/icon-error.svg";

import "./formInput.css";

interface FormInputProps {
  type?: string;
  name: string;
  value: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errorMsg: string;
  ariaLabel: string;
}

const FormInput = ({ type = "text", name, value, placeholder, onChange, errorMsg, ariaLabel }: FormInputProps) => {
  const hasError = Boolean(errorMsg);

  return (
    <div className={`form__field ${hasError ? "form__field--error" : ""}`}>
      <input
        type={type}
        name={name}
        className="form__input"
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        aria-label={ariaLabel}
        aria-invalid={hasError}
        aria-describedby={`${name}-error`}
      />

      <img src={errorIcon} alt="" className="form__error-icon" />

      <p id={`${name}-error`} className="form__error_msg" data-error-msg>
        {errorMsg}
      </p>
    </div>
  );
};

export default FormInput;
