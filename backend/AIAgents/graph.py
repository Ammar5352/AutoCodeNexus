from langgraph.graph import StateGraph,START,END
from .models import State
from .agents import ClonerAgent,FileScannerAgent,IndexingAgent,RetrievalAgent,AnalyzerAgent


graph_builder = StateGraph(State)




graph_builder.add_node("ClonerAgent",ClonerAgent)
graph_builder.add_node("FileScannerAgent",FileScannerAgent)
graph_builder.add_node("IndexingAgent",IndexingAgent)
graph_builder.add_node("RetrievalAgent",RetrievalAgent)
graph_builder.add_node("AnalyzerAgent",AnalyzerAgent)
graph_builder.add_edge(START,"ClonerAgent")
graph_builder.add_edge("ClonerAgent",'FileScannerAgent')
graph_builder.add_edge("FileScannerAgent",'IndexingAgent')
graph_builder.add_edge("IndexingAgent",'RetrievalAgent')
graph_builder.add_edge("RetrievalAgent",'AnalyzerAgent')
graph_builder.add_edge("AnalyzerAgent",END)
graph = graph_builder.compile()