import {
	_null__irrelevant_
} from '../general.js'
import {
	_asciiCodes__validSource_
} from '../ascii.js'
import {
	_TokenMapAction__newToken_,
	_TokenMapAction__startLayer_
} from './TokenMapAction.js'
import {
	_terminalLateralTokenMap_
} from './getLateralTokenMap.js'

function assignSyntaxGraph__module({
	selfGraphResult,
  graph_syntax,
  graph_lateralGraphOptions,
  graph_lateralTokenMap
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

function assignSyntaxGraph__layer_forward({
	selfGraphResult,
  graph_syntax,
  graph_lateralGraphOptions,
  graph_lateralTokenMap,
  layer_entryTokenGraph,
  layer_returnGraph
}) {
	return Object.assign(
		selfGraphResult,
		{			
			__kind: "SyntaxGraph_Child_Layer_Forward",
			child_getTerminalTokenMapActionCode:
				_TokenMapAction__startLayer_
					.startLayer_getTokenMapActionCode,
			child_getTerminalAsciiCodes:
				getTerminalAsciiCodes__forward,
			graph_syntax,
			graph_lateralGraphOptions,
			graph_lateralTokenMap,
			layer_entryTokenGraph,
			layer_returnGraph:
				selfGraphResult,
			child_leadingTokenGraph: 
				layer_entryTokenGraph
		}
	)
}

function assignSyntaxGraph__layer_terminal({
	selfGraphResult,
  graph_syntax,
  layer_entryTokenGraph
}) {
	return Object.assign(
		selfGraphResult,
		{			
			__kind: "SyntaxGraph_Child_Layer_Terminal",			
			child_getTerminalAsciiCodes:
				getTerminalAsciiCodes__terminal,
			child_getTerminalTokenMapActionCode:
				_TokenMapAction__startLayer_
					.startLayer_getTokenMapActionCode,			
			graph_lateralTokenMap:
				_terminalLateralTokenMap_,
			graph_syntax,
			layer_entryTokenGraph,
			graph_lateralGraphOptions: [],
			layer_returnGraph:
				selfGraphResult,
			child_leadingTokenGraph: 
				layer_entryTokenGraph
		}
	)
}

function assignSyntaxGraph__layer_cyclic({
	selfGraphResult,
  graph_syntax,
  layer_entryTokenGraph,
  layer_returnGraph
}) {
	return Object.assign(
		selfGraphResult,
		{			
			__kind: "SyntaxGraph_Child_Layer_Cyclic",
			graph_lateralGraphOptions:
				_null__irrelevant_,
			graph_lateralTokenMap:
				_null__irrelevant_,
			child_getTerminalAsciiCodes:
				getTerminalAsciiCodes__terminal, // TODO ??? correct ???
			child_getTerminalTokenMapActionCode:
				_TokenMapAction__startLayer_
					.startLayer_getTokenMapActionCode,
			graph_syntax,
			layer_entryTokenGraph,
			layer_returnGraph,
			child_leadingTokenGraph: 
				layer_entryTokenGraph
		}
	)
}

function assignSyntaxGraph__token_forward({
	selfGraphResult,
  graph_syntax,
  graph_lateralGraphOptions,
  graph_lateralTokenMap
}) {
  return Object.assign(
  	selfGraphResult,
  	{
  		__kind: "SyntaxGraph_Child_Token_Forward",
  		child_getTerminalAsciiCodes:
  		  getTerminalAsciiCodes__forward,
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

function assignSyntaxGraph__token_terminal({
	selfGraphResult,
  graph_syntax
}) {
  return Object.assign(
  	selfGraphResult,
  	{
  		__kind: "SyntaxGraph_Child_Token_Terminal",
  		graph_lateralGraphOptions: [],
  		graph_lateralTokenMap:
  			_terminalLateralTokenMap_,
  		child_getTerminalAsciiCodes:
  			getTerminalAsciiCodes__terminal,
  		child_getTerminalTokenMapActionCode:
  			_TokenMapAction__newToken_
      		.newToken_getTokenMapActionCode,
  		graph_syntax,
  		child_leadingTokenGraph: 
  			selfGraphResult
  	}
  )	
}

function getTerminalAsciiCodes__forward({
	selfGraph
}) {
	return selfGraph
		.graph_lateralGraphOptions
		.reduce((
			terminalAsciiCodesResult,
			someFollowingGraph
		) => {
			someFollowingGraph
				.child_leadingTokenGraph
			  .graph_syntax
			  .token_pushInitialAsciiCodes({
			  	terminalAsciiCodesResult,
			    selfSyntax: 
			    	someFollowingGraph
			     		.child_leadingTokenGraph
			        .graph_syntax
			  })
			return terminalAsciiCodesResult
		}, [])
}

function getTerminalAsciiCodes__terminal() {
	return _asciiCodes__validSource_
}

export {
	assignSyntaxGraph__module,
	assignSyntaxGraph__layer_forward,
	assignSyntaxGraph__layer_terminal,
	assignSyntaxGraph__layer_cyclic,
	assignSyntaxGraph__token_forward,
	assignSyntaxGraph__token_terminal
}
