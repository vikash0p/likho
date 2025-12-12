export interface ValidationResult {
  valid: boolean;
  errors: string[];
  fieldErrors: {
    name?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
}

export interface UserInput {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

/* -----------------------------
   Helper Functions
----------------------------- */
const createResult = (): ValidationResult => ({
  valid: true,
  errors: [],
  fieldErrors: {},
});

const pushError = (
  result: ValidationResult,
  field: keyof ValidationResult["fieldErrors"],
  msg: string,
) => {
  result.valid = false;

  if (!result.fieldErrors[field]) result.fieldErrors[field] = [];
  result.fieldErrors[field]!.push(msg);
  result.errors.push(msg);
};

/* -----------------------------
   Validation Rules (Reusable)
----------------------------- */

const validateName = (name: string, result: ValidationResult) => {
  if (!name.trim()) {
    pushError(result, "name", "Name is required.");
    return;
  }
  if (name.length < 2) {
    pushError(result, "name", "Name must be at least 2 characters.");
  }
  const nameRegex = /^[\p{L}\p{M} .'’-]{2,}$/u;
  if (!nameRegex.test(name)) {
    pushError(
      result,
      "name",
      "Name contains invalid characters. Use letters only.",
    );
  }
};

const validateEmail = (email: string, result: ValidationResult) => {
  if (!email.trim()) {
    pushError(result, "email", "Email is required.");
    return;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    pushError(result, "email", "Invalid email address.");
  }
};

const validatePassword = (password: string, result: ValidationResult) => {
  if (!password) {
    pushError(result, "password", "Password is required.");
    return;
  }

  if (password.length < 8)
    pushError(result, "password", "At least 8 characters required.");
  if (password.length > 64)
    pushError(result, "password", "Must be under 64 characters.");
  if (/\s/.test(password))
    pushError(result, "password", "Password must not contain spaces.");
  if (!/[a-z]/.test(password))
    pushError(result, "password", "Include one lowercase letter.");
  if (!/[A-Z]/.test(password))
    pushError(result, "password", "Include one uppercase letter.");
  if (!/[0-9]/.test(password))
    pushError(result, "password", "Include one digit.");
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`]/.test(password)) {
    pushError(result, "password", "Include one special character.");
  }

  const commonWeak = ["password", "123456", "qwerty", "letmein", "12345678"];
  if (commonWeak.includes(password.toLowerCase())) {
    pushError(result, "password", "This password is too weak.");
  }
};

const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
  result: ValidationResult,
) => {
  if (!confirmPassword) {
    pushError(result, "confirmPassword", "Please confirm your password.");
    return;
  }
  if (password !== confirmPassword) {
    pushError(result, "confirmPassword", "Passwords do not match.");
  }
};

/* -----------------------------
   PUBLIC VALIDATORS
----------------------------- */

/** 🔵 Register Validator (name + email + password + confirmPassword) */
export const validateRegister = (data: UserInput): ValidationResult => {
  const result = createResult();

  validateName(data.name ?? "", result);
  validateEmail(data.email ?? "", result);
  validatePassword(data.password ?? "", result);
  validateConfirmPassword(
    data.password ?? "",
    data.confirmPassword ?? "",
    result,
  );

  return result;
};

/** 🟣 Login Validator (email + password only) */
export const validateLogin = (data: UserInput): ValidationResult => {
  const result = createResult();

  validateEmail(data.email ?? "", result);
  validatePassword(data.password ?? "", result);

  return result;
};
