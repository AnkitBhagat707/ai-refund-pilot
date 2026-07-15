import { graph } from "./graph";

export async function runWorkflow(
  userMessage: string
) {
  return await graph.invoke({
    customerId: "",
    orderId: "",
    userMessage,

    customer: null,
    order: null,

    reasoning: [],

    decision: "",

    finalResponse: "",
  });
}