import { LoginInputs } from "@shared/constants";

export type LoginFormValues = {
  [LoginInputs.email]: string;
  [LoginInputs.password]: string;
};