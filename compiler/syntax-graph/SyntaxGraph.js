
function makeSyntaxGraph__module({
	selfGraphResult,
  graph_syntax,
  graph_lateralOptions,
  graph_lateralTokenMap,
}) {
	return Object.assign(
		selfGraphResult,
		{			
			__kind: "SyntaxGraph_Module",
			graph_syntax,
			graph_lateralOptions,
			graph_lateralTokenMap
		}
	)
}

function makeSyntaxGraph__layer({
  graph_syntax,
  graph_lateralOptions,
  graph_lateralTokenMap,
  layer_entryToken,
  layer_return,
}) {
	return Object.assign(
		selfGraphResult,
		{			
			__kind: "SyntaxGraph_Child_Layer",
			child_getTerminalTokenMapActionCode: null, // TODO
			graph_syntax,
			graph_lateralOptions,
			graph_lateralTokenMap,
			layer_entryToken,
			layer_return,
			child_leadingToken: 
				layer_entryToken,
		}
	)
}

function makeSyntaxGraph__token({
	selfGraphResult,
  graph_syntax,
  graph_lateralOptions,
  graph_lateralTokenMap,
}) {
  return Object.assign(
  	selfGraphResult,
  	{
  		__kind: "SyntaxGraph_Child_Token",
  		child_getTerminalTokenMapActionCode: null, // TODO
  		graph_syntax,
  		graph_lateralOptions,
  		graph_lateralTokenMap,
  		child_leadingToken: 
  			selfGraphResult
  	}
  )	
}

export {
	makeSyntaxGraph__module,
	makeSyntaxGraph__layer,
	makeSyntaxGraph__token
}
