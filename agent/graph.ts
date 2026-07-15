import { START, END, StateGraph } from "@langchain/langgraph";

import { AgentState } from "./state";
import { llm } from "@/lib/llm";
import { SYSTEM_PROMPT } from "./prompts";

import { extractOrderId } from "./extractOrder";
import { findOrder } from "@/tools/findOrder";
import { findCustomer } from "@/tools/findCustomer";
import { checkRefundPolicy } from "@/tools/checkRefundPolicy";

const agentNode = async (state: typeof AgentState.State) => {
  const orderId = extractOrderId(state.userMessage);

  if (!orderId) {
    return {
      reasoning: [
        "No order ID found in the customer's message."
      ],
      finalResponse:
        "Please provide your Order ID (for example: ORD-1001) so I can verify your refund request.",
    };
  }

  const order = findOrder(orderId);

  if (!order) {
    return {
      reasoning: [
        `Order ${orderId} was not found.`
      ],
      finalResponse:
        `I couldn't find order ${orderId}. Please check your Order ID and try again.`,
    };
  }

  const customer = findCustomer(order.customerId);

  if (!customer) {
    return {
      reasoning: [
        "Customer record not found."
      ],
      finalResponse:
        "We couldn't find the customer associated with this order.",
    };
  }

  const policyResult = checkRefundPolicy(
    customer,
    order
  );

  const response = await llm.invoke([
    {
      role: "system",
      content: SYSTEM_PROMPT,
    },
    {
      role: "user",
      content: `
Customer:
${customer.name}

Order:
${order.id}

Refund Decision:
${policyResult.approved ? "Approved" : "Rejected"}

Reason:
${policyResult.reason}

Now explain this decision professionally to the customer.
`,
    },
  ]);

  return {
    customer,
    order,

    decision: policyResult.approved
      ? "APPROVED"
      : "REJECTED",

    reasoning: [
      `Order ${order.id} found.`,
      `Customer ${customer.name} found.`,
      policyResult.reason,
    ],

    finalResponse: response.content.toString(),
  };
};

export const graph = new StateGraph(AgentState)
  .addNode("agent", agentNode)
  .addEdge(START, "agent")
  .addEdge("agent", END)
  .compile();