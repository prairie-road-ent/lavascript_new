import {
	_TokenMapAction__newToken_,
	_TokenMapAction__startLayer_
} from './TokenMapAction.js'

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
			child_getTerminalTokenMapActionCode:
				_TokenMapAction__startLayer_
					.startLayer_getTokenMapActionCode,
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
  		child_getTerminalTokenMapActionCode:
  			_TokenMapAction__newToken_
      		.newToken_getTokenMapActionCode,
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
