import { useState } from "react";

import FormInput from "../FormInput/FormInput";

import "./signupForm.css";

type FormFields = "firstName" | "lastName" | "email" | "password";

const SignupForm = () => {
  const inputInitialValues: Record<FormFields, string> = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  };
  const inputInitialErrors: Record<FormFields, string> = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  };

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [inputValues, setInputValues] = useState(inputInitialValues);
  const [inputsError, setInputsError] = useState(inputInitialErrors);

  const validateInput = (inputName: FormFields, inputValue: string): string => {
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const labels = {
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      password: "Password",
    };

    if (inputValue.trim() === "") {
      return `${labels[inputName]} cannot be empty`;
    } else if (inputName === "email" && !EMAIL_REGEX.test(inputValue)) {
      return "Looks like this is not an email";
    } else {
      return "";
    }

    /* switch (inputName) {
      case "firstName":
      case "lastName":
      case "password":
        return inputValue.trim() === "";
      case "email":
        return !EMAIL_REGEX.test(inputValue);
      default:
        return false;
    } */
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const inputName = e.currentTarget.name as FormFields;
    const newValue = e.currentTarget.value;

    setInputValues((prev) => ({
      ...prev,
      [inputName]: newValue,
    }));

    if (isSubmitted) {
      setInputsError((prev) => ({
        ...prev,
        [inputName]: validateInput(inputName, newValue),
      }));
    }
  };

  const handleFormSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setIsSubmitted(true);

    const newErrors = (Object.keys(inputValues) as FormFields[]).reduce(
      (acc, inputName) => {
        acc[inputName] = validateInput(inputName, inputValues[inputName]);
        return acc;
      },
      {} as Record<FormFields, string>,
    );
    const hasAnyError = Object.values(newErrors).some((hasErrorMsg) => hasErrorMsg);

    if (hasAnyError) {
      setInputsError(newErrors);
    } else {
      setIsSubmitted(false);
      setInputValues(inputInitialValues);
      setInputsError(inputInitialErrors);
    }
  };

  return (
    <form action="" className="form" onSubmit={handleFormSubmit} noValidate>
      <FormInput
        name="firstName"
        value={inputValues.firstName}
        placeholder="First Name"
        onChange={handleInputChange}
        errorMsg={inputsError.firstName}
        ariaLabel="First Name"
      />

      <FormInput
        name="lastName"
        value={inputValues.lastName}
        placeholder="Last Name"
        onChange={handleInputChange}
        errorMsg={inputsError.lastName}
        ariaLabel="Last Name"
      />

      <FormInput
        type="email"
        name="email"
        value={inputValues.email}
        placeholder="Email Address"
        onChange={handleInputChange}
        errorMsg={inputsError.email}
        ariaLabel="Email Address"
      />

      <FormInput
        type="password"
        name="password"
        value={inputValues.password}
        placeholder="Password"
        onChange={handleInputChange}
        errorMsg={inputsError.password}
        ariaLabel="Password"
      />

      <button type="submit" className="form__submit-btn">
        Claim your free trial
      </button>

      <p className="form__terms">
        By clicking the button you are agreeing to our{" "}
        <a href="#" className="form__terms-link">
          Terms and Services
        </a>
      </p>
    </form>
  );
};

export default SignupForm;
/**
 * TODO: Placeholders
 * */
