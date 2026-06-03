import { LoginInputs } from "@entities/login";

export type LoginFormValues = {
  [LoginInputs.email]: string;
  [LoginInputs.password]: string;
};