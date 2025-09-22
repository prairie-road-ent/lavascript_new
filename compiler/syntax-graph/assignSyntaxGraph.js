
function assignSyntaxGraph__module({
	selfGraphResult,
  graph_syntax,
  graph_lateralGraphOptions,
  graph_lateralTokenMap,
}) {
	return Object.assign(
		selfGraphResult,
		{			
			__kind: "SyntaxGraph_Module",
			graph_syntax,
			graph_lateralGraphOptions,
			graph_lateralTokenMap
		}
	)
}

function assignSyntaxGraph__layer({
	selfGraphResult,
  graph_syntax,
  graph_lateralGraphOptions,
  graph_lateralTokenMap,
  layer_entryTokenGraph,
  layer_returnGraph,
}) {
	return Object.assign(
		selfGraphResult,
		{			
			__kind: "SyntaxGraph_Child_Layer",
			child_getTerminalTokenMapActionCode: null, // TODO
			graph_syntax,
			graph_lateralGraphOptions,
			graph_lateralTokenMap,
			layer_entryTokenGraph,
			layer_returnGraph,
			child_leadingTokenGraph: 
				layer_entryTokenGraph,
		}
	)
}

function assignSyntaxGraph__token({
	selfGraphResult,
  graph_syntax,
  graph_lateralGraphOptions,
  graph_lateralTokenMap,
}) {
  return Object.assign(
  	selfGraphResult,
  	{
  		__kind: "SyntaxGraph_Child_Token",
  		child_getTerminalTokenMapActionCode: null, // TODO
  		graph_syntax,
  		graph_lateralGraphOptions,
  		graph_lateralTokenMap,
  		child_leadingTokenGraph: 
  			selfGraphResult
  	}
  )	
}

export {
	assignSyntaxGraph__module,
	assignSyntaxGraph__layer,
	assignSyntaxGraph__token
}
