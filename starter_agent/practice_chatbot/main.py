"""Practice chatbot, version 2: a LangGraph graph that sorts each message and hands it to one of two agents.

A classifier node asks the model whether your message is "emotional" or "logical". A router node turns that label into a
choice, and either a "therapist" agent (empathetic) or a "logical" agent (facts only) writes the reply. The conversation
history is kept between turns. Run it with: python main.py (needs ANTHROPIC_API_KEY in a .env file). Type "exit" to quit.
"""


# Read ANTHROPIC_API_KEY (and other settings) from the .env file into the environment before the model is created.
from dotenv import load_dotenv
load_dotenv()

# LangGraph builds the flow chart of nodes; langchain gives one way to call the model; pydantic describes the structured answer.
from typing import Literal
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langchain.chat_models import init_chat_model
from pydantic import BaseModel, Field
from typing_extensions import Annotated, TypedDict


# 1. Load the LLM.

llm = init_chat_model("anthropic:claude-sonnet-5")


# 2. State. Same `messages` list as before, plus `message_type`, which the
#    classifier node fills in and the router node reads back out.

class State(TypedDict):
    """The shared data that flows through the graph: the chat history and the classifier's label for the latest message."""
    messages: Annotated[list, add_messages]
    message_type: str | None



# 3. The structured-output type. Instead of asking the LLM for free text,
#    we ask it to fill in this exact shape — one field, constrained to
#    exactly two allowed values ("emotional" or "logical"). LangChain
#    handles getting the model to comply with this schema.

class MessageClassifier(BaseModel):
    # "..." means the field is required. The description is shown to the model to explain what to fill in.
    message_type: Literal["emotional", "logical"] = Field(
        ...,
        description="Classify if the message requires an emotional (therapist) "
                    "or logical response.",
    )


# The builder collects nodes and edges; compile() at the end turns it into a runnable graph.
graph_builder = StateGraph(State)


# 4. Nodes.

def classify_message(state: State):
    """Graph node: ask the model to label the latest user message "emotional" or "logical" and store the label in the state."""
    # The most recent message is the one to classify.
    last_message = state["messages"][-1]
    # Wrap the model so its answer must fit the MessageClassifier shape instead of free text.
    classifier_llm = llm.with_structured_output(MessageClassifier)

    result = classifier_llm.invoke(
        [
            {
                "role": "system",
                "content": """Classify the user message as either:
- 'emotional': if it asks for emotional support, therapy, deals with feelings,
  or personal problems
- 'logical': if it asks for facts, information, logical analysis, or
  practical solutions""",
            },
            {"role": "user", "content": last_message.content},
        ]
    )
    # Only the label is returned; LangGraph merges it into the state.
    return {"message_type": result.message_type}


def router(state: State):
    """Graph node: turn the label into the name of the next node ("therapist" or "logical"). Defaults to "logical" if there is no label."""
    message_type = state.get("message_type", "logical")
    if message_type == "emotional":
        return {"next": "therapist"}
    return {"next": "logical"}


def therapist_agent(state: State):
    """Graph node: reply with empathy. Returns the reply as a new assistant message to add to the history."""
    last_message = state["messages"][-1]
    messages = [
        {
            "role": "system",
            "content": """You are a compassionate therapist. Focus on the emotional
aspects of the user's message. Show empathy, validate their feelings, and help
them process their emotions. Ask thoughtful questions to help them explore
their feelings more deeply. Avoid giving logical solutions unless explicitly
asked.""",
        },
        {"role": "user", "content": last_message.content},
    ]
    # Send the therapist instructions plus the user's message, and wrap the reply in the message format the state expects.
    reply = llm.invoke(messages)
    return {"messages": [{"role": "assistant", "content": reply.content}]}


def logical_agent(state: State):
    """Graph node: reply with facts only. Returns the reply as a new assistant message to add to the history."""
    last_message = state["messages"][-1]
    messages = [
        {
            "role": "system",
            "content": """You are a purely logical system. Focus only on facts and
information. Provide clear, concise answers based on logic and evidence. Do
not address emotions or provide emotional support. Be direct and to the
point.""",
        },
        {"role": "user", "content": last_message.content},
    ]
    reply = llm.invoke(messages)
    return {"messages": [{"role": "assistant", "content": reply.content}]}


# 5. Register nodes and edges.

# Each node name is a string used by the edges below; the function is what runs when the graph reaches that node.
graph_builder.add_node("classifier", classify_message)
graph_builder.add_node("router", router)
graph_builder.add_node("therapist", therapist_agent)
graph_builder.add_node("logical", logical_agent)

# Flow: start -> classifier -> router -> (therapist or logical) -> end.
graph_builder.add_edge(START, "classifier")
graph_builder.add_edge("classifier", "router")

# Conditional edge: `router`'s return value (`state["next"]`, set above) picks
# which node runs next. This is the "hand-off decision" a plain function
# reading shared state, not a separate coordinating agent.

graph_builder.add_conditional_edges(
    "router",
    lambda state: state.get("next"),
    {"therapist": "therapist", "logical": "logical"},
)

graph_builder.add_edge("therapist", END)
graph_builder.add_edge("logical", END)

# compile() checks the graph and returns the runnable version.
graph = graph_builder.compile()


# 6. Run it in a loop, keeping the running message history in `state`.

def run_chatbot():
    """Chat loop in the terminal: read a message, run the graph, print the reply. Typing "exit" stops."""
    # The state carries the whole conversation, so the model remembers earlier turns.
    state = {"messages": [], "message_type": None}

    while True:
        user_input = input("Message: ")
        if user_input.lower() == "exit":
            print("Bye")
            break

        # Add the new user message to the history before running the graph.
        state["messages"] = state.get("messages", []) + [
            {"role": "user", "content": user_input}
        ]
        # The graph returns the updated state, including the new assistant reply at the end of the message list.
        state = graph.invoke(state)

        # Print the most recent message, which is the assistant's reply.
        if state.get("messages") and len(state["messages"]) > 0:
            last_message = state["messages"][-1]
            print(f"Assistant: {last_message.content}")


if __name__ == "__main__":
    run_chatbot()
