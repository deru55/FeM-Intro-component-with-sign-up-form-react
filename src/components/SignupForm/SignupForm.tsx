import { useState } from "react";

import FormInput from "../FormInput/FormInput";

type FormFields = "firstName" | "lastName" | "email" | "password";

const SignupForm = () => {
  const inputInitialValues: Record<FormFields, string> = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  };
  const inputInitialErrors: Record<FormFields, boolean> = {
    firstName: false,
    lastName: false,
    email: false,
    password: false,
  };

  const [inputValues, setInputValues] = useState(inputInitialValues);
  const [inputsHasError, setInputsHasError] = useState(inputInitialErrors);

  const validateInputs = (inputName: FormFields, inputValue: string): boolean => {
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    switch (inputName) {
      case "firstName":
      case "lastName":
      case "password":
        return inputValue.trim() === "";
      case "email":
        return !EMAIL_REGEX.test(inputValue);
      default:
        return false;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const inputName = e.currentTarget.name as FormFields;
    const newValue = e.currentTarget.value;

    setInputValues((prev) => ({
      ...prev,
      [inputName]: newValue,
    }));

    if (inputsHasError[inputName]) {
      setInputsHasError((prev) => ({
        ...prev,
        [inputName]: validateInputs(inputName, newValue),
      }));
    }
  };

  const handleFormSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const newErrors = (Object.keys(inputValues) as FormFields[]).reduce(
      (acc, inputName) => {
        acc[inputName] = validateInputs(inputName, inputValues[inputName]);
        return acc;
      },
      {} as Record<FormFields, boolean>,
    );
    const hasAnyError = Object.values(newErrors).some((hasError) => hasError);

    if (hasAnyError) {
      setInputsHasError(newErrors);
    } else {
      setInputValues(inputInitialValues);
      setInputsHasError(inputInitialErrors);
    }
  };

  return (
    <form action="" className="form" onSubmit={handleFormSubmit} noValidate>
      <FormInput
        name="firstName"
        value={inputValues.firstName}
        placeholder="First Name"
        onChange={handleInputChange}
        error={inputsHasError.firstName}
        ariaLabel="First Name"
      />

      <FormInput
        name="lastName"
        value={inputValues.lastName}
        placeholder="Last Name"
        onChange={handleInputChange}
        error={inputsHasError.lastName}
        ariaLabel="Last Name"
      />

      <FormInput
        type="email"
        name="email"
        value={inputValues.email}
        placeholder="Email Address"
        onChange={handleInputChange}
        error={inputsHasError.email}
        ariaLabel="Email Address"
      />

      <FormInput
        type="password"
        name="password"
        value={inputValues.password}
        placeholder="Password"
        onChange={handleInputChange}
        error={inputsHasError.password}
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
