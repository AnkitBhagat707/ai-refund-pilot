import customers from "@/data/customers.json";
import { Customer } from "@/types/customer";

export function findCustomerByEmail(
  email: string
): Customer | undefined {
  return customers.find(
    (customer) =>
      customer.email.toLowerCase() === email.toLowerCase()
  ) as Customer | undefined;
}

export function findCustomerById(
  customerId: string
): Customer | undefined {
  return customers.find(
    (customer) => customer.id === customerId
  ) as Customer | undefined;
}