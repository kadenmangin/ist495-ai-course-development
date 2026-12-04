"""Practice chatbot, version 1: the smallest possible LangGraph chatbot.

One node sends the whole chat history to the model and returns its reply. Run it with: python simple_chatbot.py
(needs ANTHROPIC_API_KEY in a .env file). Type "exit" to quit. practice_chatbot/main.py extends this idea with routing.
"""


from dotenv import load_dotenv
load_dotenv()  # reads ANTHROPIC_API_KEY out of your .env file

# LangGraph provides the graph (nodes and edges); langchain provides one simple way to call the model.
from typing import Annotated
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langchain.chat_models import init_chat_model
from typing_extensions import TypedDict


# 1. Load the LLM. This is the "brain" every node can call.

llm = init_chat_model("anthropic:claude-sonnet-5")


# 2. Define the graph's state. Every node reads from this and returns
#    updates to it — LangGraph merges the update back in automatically.
#    `add_messages` tells LangGraph "append to this list" rather than
#    "replace it" whenever a node returns a new `messages` value.

class State(TypedDict):
    """The shared data of the graph: the list of chat messages."""
    messages: Annotated[list, add_messages]


# The builder collects the nodes and edges; compile() turns them into a runnable graph.
graph_builder = StateGraph(State)


# 3. Define the one node this graph has: the chatbot itself.
#    A node is just a function: (state) -> partial state update.

def chatbot(state: State):
    """Graph node: send the whole conversation to the model and return its reply as a new message."""
    return {"messages": [llm.invoke(state["messages"])]}


# Register the node under the name "chatbot" so edges can refer to it.
graph_builder.add_node("chatbot", chatbot)

# Every graph needs a START and an END. This one is a straight line:
# START -> chatbot -> END.

graph_builder.add_edge(START, "chatbot")
graph_builder.add_edge("chatbot", END)

# compile() checks the graph and returns the runnable version.
graph = graph_builder.compile()


# 4. Run it in a simple loop.

def run_chatbot():
    """Chat loop in the terminal: read a message, run the graph, print the reply. Typing "exit" stops."""
    while True:
        user_input = input("Enter a message: ")
        if user_input.lower() == "exit":
            print("Bye")
            break

        # This simple version sends only the newest message each time, so the bot does not remember earlier turns.
        state = graph.invoke({"messages": [{"role": "user", "content": user_input}]})
        print(state["messages"][-1].content)


if __name__ == "__main__":
    run_chatbot()
