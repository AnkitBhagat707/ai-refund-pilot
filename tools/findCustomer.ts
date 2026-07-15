import customers from "@/data/customers.json";
import { Customer } from "@/types/customer";

export function findCustomer(customerId: string): Customer | null {
  const customer = customers.find(
    (customer) => customer.id === customerId
  );

  return (customer as Customer) ?? null;
}