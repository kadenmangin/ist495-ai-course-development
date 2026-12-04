"""Streamlit UI for the four-pillar pipeline.

This is just a front-end. All the orchestration lives in main.run_pipeline() —
the app only collects input, calls it, and displays the result.

Run:  streamlit run app.py
"""

# Streamlit turns this script into a web page. Streamlit re-runs the whole file from top to bottom each time the user clicks something.
import streamlit as st

# AgentError is what the pipeline raises for expected problems (missing key, API error); run_pipeline does the real work.
from agents.base import AgentError
from main import run_pipeline

# Browser tab title and icon.
st.set_page_config(page_title="Four-Pillar Agents", page_icon="🧭")

st.title("🧭 Four-Pillar Agents")
# Short explanation shown under the title.
st.caption(
    "One request in. A coordinator routes it to the Creativity, Clarity, and/or "
    "Coaching agents, then merges their answers into one."
)

# Text box for the user's request. It returns whatever is currently typed.
request = st.text_area(
    "Your request",
    height=140,
    placeholder="e.g. Help me name my side project and tighten the one-line pitch.",
)

# st.button returns True only on the run in which it was clicked.
if st.button("Run", type="primary"):
    # Ignore empty or whitespace-only input.
    if not request.strip():
        st.warning("Type a request first.")
    else:
        # Show an error message instead of crashing if the pipeline raises AgentError.
        try:
            # A live "Working..." box; the pipeline's progress messages are written into it as they arrive.
            with st.status("Working…", expanded=True) as status:
                result = run_pipeline(
                    request.strip(), progress=lambda msg: status.write(msg)
                )
                status.update(label="Done", state="complete", expanded=False)
        except AgentError as e:
            st.error(str(e))
        else:
            # Runs only when the try block finished without an error: show the result.
            st.write("**Routed to:** " + ", ".join(result.routed))

            st.subheader("Answer")
            st.markdown(result.answer)

            # Only meaningful when more than one agent ran and their outputs
            # were merged — lets you see what each pillar contributed.
            if len(result.outputs) > 1:
                with st.expander("Individual agent outputs"):
                    for name, text in result.outputs.items():
                        st.markdown(f"**{name}**")
                        st.markdown(text)
                        st.divider()
