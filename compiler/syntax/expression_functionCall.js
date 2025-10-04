import { 
	_null__uninitialized_,
	_null__irrelevant_  
} from "../general.js"
import { getLateralTokenMap__forward } from "../syntax-graph/getLateralTokenMap.js"
import { makeSyntax__token_dataFunctionName } from "./token_dataFunctionName.js"
import {
	makeSyntax__token_static,
	updateSyntaxNodeResult__noOperation
} from "./token_static.js"
import {
	assignSyntaxGraph__layer_forward,
 	assignSyntaxGraph__layer_terminal,
	assignSyntaxGraph__token_forward,
 	assignSyntaxGraph__token_terminal
} from "../syntax-graph/assignSyntaxGraph.js"

function makeSyntax__expression_functionCall_index({
	syntax_key,
	call_arguments,
	layer_insertNewSyntaxNode
}) {
	return {
		__kind: "Syntax_Expression_FunctionCall_Index",
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__functionCall_index,
		expression_deriveLateralGraphOptions:
			deriveLateralGraphOptions__functionCall_index,
		call_name:
			makeSyntax__token_dataFunctionName({
				syntax_key: "functionCall_index_name",
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__functionCall_name
			}),
		syntax_key,
		call_arguments,
		layer_insertNewSyntaxNode
	}
}

function makeSyntaxNodeResult__functionCall_index() {
	return {
		__kind: "SyntaxNode_FunctionCall_Index",
		functionCall_name:
			_null__uninitialized_,
		functionCall_arguments:
			_null__uninitialized_
	}
}

function updateSyntaxNodeResult__functionCall_name(
	parseState
) {
	parseState
		.currentSyntaxNodeResult
		.functionCall_name =
			String
				.fromCharCode(
					...parseState
							.tokenAsciiCodes
				)			
}

function deriveLateralGraphOptions__functionCall_index({
	precedingLateralGraphOptionsResult,
	selfSyntax
}) {
	const startDelimiterLateralGraphOptionsResult = []
	const argumentsEndDelimiterGraph =
		assignSyntaxGraph__token_terminal({
			selfGraphResult: {},
			graph_syntax:
				selfSyntax
					.call_arguments
					.arguments_endDelimiter
		})
	const argumentsItemDelimiterGraphResult =
			assignSyntaxGraph__token_forward({
				selfGraphResult: {},
				graph_syntax:
					selfSyntax
						.call_arguments
						.arguments_itemDelimiter,
				graph_lateralGraphOptions:
					_null__uninitialized_,
				graph_lateralTokenMap:
					_null__uninitialized_
			})
	const argumentExpressionLateralGraphOptions = [
		argumentsEndDelimiterGraph,
		argumentsItemDelimiterGraphResult
	]
	const argumentsStartDelimiterGraphResult =
		assignSyntaxGraph__token_forward({
			selfGraphResult: {},
			graph_syntax:
				selfSyntax
					.call_arguments
					.arguments_startDelimiter,
			graph_lateralGraphOptions:
				_null__uninitialized_,
			graph_lateralTokenMap:
				_null__uninitialized_
		})
	const functionCallNameGraphResult =
		assignSyntaxGraph__token_forward({
			selfGraphResult: {},
			graph_syntax:
				selfSyntax
					.call_name,
			graph_lateralGraphOptions: [
				assignSyntaxGraph__layer_terminal({
					selfGraphResult: {},
					graph_syntax:
						selfSyntax
							.call_arguments,
					layer_entryTokenGraph:
						argumentsStartDelimiterGraphResult
				})
			],
			graph_lateralTokenMap: 
				_null__uninitialized_
		})
	const functionCallGraphResult =
		assignSyntaxGraph__layer_terminal({
			selfGraphResult: {},
			graph_syntax:
				selfSyntax,
			layer_entryTokenGraph:
				functionCallNameGraphResult
		})
	selfSyntax
		.call_arguments
		.arguments_expressions
		.forEach((
			someCallArgumentExpressionSyntax
		) => {
			someCallArgumentExpressionSyntax
				.expression_deriveLateralGraphOptions({
					precedingLateralGraphOptionsResult:
						startDelimiterLateralGraphOptionsResult,
					selfLateralGraphOptionsResult:
						argumentExpressionLateralGraphOptions,		
					selfSyntax:
						someCallArgumentExpressionSyntax,
					inheritedFunctionCallGraph:
						functionCallGraphResult						
				})
		})
	startDelimiterLateralGraphOptionsResult
		.push(
			argumentsEndDelimiterGraph
		)
	argumentsItemDelimiterGraphResult
		.graph_lateralGraphOptions =
			startDelimiterLateralGraphOptionsResult
	argumentsItemDelimiterGraphResult
		.graph_lateralTokenMap =
			getLateralTokenMap__forward({
				selfLateralGraphOptions:
					argumentsItemDelimiterGraphResult
						.graph_lateralGraphOptions
			})
	// have to delay compute for terminal ascii computation in getLateralTokenMap
	startDelimiterLateralGraphOptionsResult
		.slice(
			0, 
			startDelimiterLateralGraphOptionsResult
				.length 
			- 1
		)
		.forEach((
			someArgumentExpressionGraphResult
		) => {
			// TODO can compute once and assign to all elements
			someArgumentExpressionGraphResult
				.graph_lateralTokenMap =
					getLateralTokenMap__forward({
						selfLateralGraphOptions:
							someArgumentExpressionGraphResult
								.graph_lateralGraphOptions
					})
		})
	argumentsStartDelimiterGraphResult
		.graph_lateralGraphOptions =
			argumentsItemDelimiterGraphResult
				.graph_lateralGraphOptions
	argumentsStartDelimiterGraphResult
		.graph_lateralTokenMap =
			argumentsItemDelimiterGraphResult
				.graph_lateralTokenMap		
	functionCallNameGraphResult
		.graph_lateralTokenMap =
			getLateralTokenMap__forward({
				selfLateralGraphOptions:
					functionCallNameGraphResult
						.graph_lateralGraphOptions
			})
	precedingLateralGraphOptionsResult
		.push(
			functionCallGraphResult
		)
}

function makeSyntax__functionCallArguments_index({
	syntax_key,
	arguments_expressions,
	layer_insertNewSyntaxNode
}) {
	return {
		__kind: "Syntax_List_FunctionCallArguments_Index",
		arguments_startDelimiter:
			makeSyntax__token_static({
				syntax_key: "arguments_startDelimiter",
				static_asciiString: "(",
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__noOperation
			}),
		arguments_endDelimiter:
			makeSyntax__token_static({
				syntax_key: "arguments_endDelimiter",
				static_asciiString: ")",
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__noOperation
			}),		
		arguments_itemDelimiter:
			makeSyntax__token_static({
				syntax_key: "arguments_itemDelimiter",
				static_asciiString: ",",
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__noOperation
			}),		
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__functionCallArguments,
		syntax_key,
		arguments_expressions,
		layer_insertNewSyntaxNode
	}
}

function makeSyntaxNodeResult__functionCallArguments() {
	return []
}

function makeSyntax__expression_functionCall_inherited({
	syntax_key
}) {
	return {
		__kind: "Syntax_List_FunctionCall_Index_Inherited",
		expression_deriveLateralGraphOptions:
			deriveLateralGraphOptions__functionCall_expression_functionCall,
		layer_insertNewSyntaxNode:
			insertNewSyntaxNode__functionCall_argumentExpression,		
		syntax_key,
	}
}


function deriveLateralGraphOptions__functionCall_expression_functionCall({
	precedingLateralGraphOptionsResult,
	selfLateralGraphOptionsResult,
	selfSyntax,
	inheritedFunctionCallGraph
}) {
	precedingLateralGraphOptionsResult
		.push(
			assignSyntaxGraph__layer_forward({
				selfGraphResult: {},
				graph_syntax: {
					...inheritedFunctionCallGraph
							.graph_syntax,
					syntax_key:
						selfSyntax
							.syntax_key,
					layer_insertNewSyntaxNode:
						selfSyntax
							.layer_insertNewSyntaxNode,
					expression_deriveLateralGraphOptions:
						_null__irrelevant_	
				},
				graph_lateralGraphOptions:
					selfLateralGraphOptionsResult,
				graph_lateralTokenMap:
					_null__uninitialized_,
				layer_entryTokenGraph:
					inheritedFunctionCallGraph
						.layer_entryTokenGraph
			})
		)
}

function insertNewSyntaxNode__functionCall_argumentExpression(
	functionCallArgumentsResult,
	newExpressionNode
) {
	functionCallArgumentsResult
		.push(
			newExpressionNode
		)
}

export {
	makeSyntax__expression_functionCall_index,
	makeSyntax__functionCallArguments_index,
	makeSyntax__expression_functionCall_inherited,
	insertNewSyntaxNode__functionCall_argumentExpression
}
