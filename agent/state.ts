import { Annotation } from "@langchain/langgraph";

import type { Customer } from "@/types/customer";
import type { Order } from "@/types/order";

export const AgentState = Annotation.Root({
  customerId: Annotation<string>(),

  orderId: Annotation<string>(),

  userMessage: Annotation<string>(),

  customer: Annotation<Customer | null>(),

  order: Annotation<Order | null>(),

  reasoning: Annotation<string[]>({
    reducer: (current, update) => current.concat(update),
    default: () => [],
  }),

  decision: Annotation<string>(),

  finalResponse: Annotation<string>(),
});

export type AgentStateType = typeof AgentState.State;