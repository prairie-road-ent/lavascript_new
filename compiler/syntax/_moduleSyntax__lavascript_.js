import { _null__uninitialized_ } from '../general.js'
import { makeSyntax__module } from "./module.js"
import { makeSyntax__token_static } from "./token_static.js"
import { makeSyntax__statement_dataDeclaration } from "./statement_dataDeclaration.js"
import { makeSyntax__expression_literal } from "./expression_literal.js"
import { 
	makeSyntax__token_literal_string_doubleQuote,
	makeSyntax__token_literal_string_singleQuote
} from "./token_literal_string.js"
import { 
	makeSyntax__declaration_codeBlock,
	makeSyntax__codeBlock_body
} from "./declaration_codeBlock.js"
import { 
	makeSyntax__expression_functionCall_index,
	makeSyntax__functionCallArguments_index,
	makeSyntax__functionCallArguments_index_inherited,
	deriveLateralGraphOptions__functionCall_index
} from "./expression_functionCall.js"
import {
	assignSyntaxGraph__layer_forward,
	assignSyntaxGraph__layer_terminal,
	assignSyntaxGraph__token_terminal,
	assignSyntaxGraph__token_forward
} from "../syntax-graph/assignSyntaxGraph.js"

const _moduleSyntax__lavascript_ = 
	makeSyntax__module({
		syntax_key: "lavascript_module",
		module_declarations: [
			makeSyntax__declaration_codeBlock({
				syntax_key: "declaration_startBlock",
				declaration_keyword:
					makeSyntax__token_static({
						syntax_key: "keyword_start",
						static_asciiString: "start",
						token_updateSyntaxNodeResult:
							updateSyntaxNodeResult__keyword_start
					}),
				codeBlock_body: 
					makeSyntax__codeBlock_body({
						syntax_key: "startBlock_body",
						body_statements: [
							makeSyntax__statement_dataDeclaration({
								syntax_key: "startBlock_dataDeclaration",
								layer_insertNewSyntaxNode:
									insertNewSyntaxNode__startBlock_dataDeclaration,
								data_expressions: [
									makeSyntax__expression_literal({
										syntax_key: "startBlock_dataDeclaration_literal_string_doubleQuote",
										layer_insertNewSyntaxNode:
											insertNewSyntaxNode__dataDeclaration_dataValue,
										expression_deriveLateralGraphOptions:
											deriveLateralGraphOptions__data_expression_literal,
										literal_value:
											makeSyntax__token_literal_string_doubleQuote({
												syntax_key: "data_literal_string_doubleQuote",
												token_updateSyntaxNodeResult:
													updateSyntaxNodeResult__literal_string
											})			
									}),
									makeSyntax__expression_literal({
										syntax_key: "startBlock_dataDeclaration_literal_string_singleQuote",
										layer_insertNewSyntaxNode:
											insertNewSyntaxNode__dataDeclaration_dataValue,
										expression_deriveLateralGraphOptions:
											deriveLateralGraphOptions__data_expression_literal,
										literal_value:
											makeSyntax__token_literal_string_singleQuote({
												syntax_key: "data_literal_string_singleQuote",
												token_updateSyntaxNodeResult:
													updateSyntaxNodeResult__literal_string
											})			
									}),
									makeSyntax__expression_functionCall_index({
										syntax_key: "data_functionCall_index",
										layer_insertNewSyntaxNode:
											insertNewSyntaxNode__dataDeclaration_dataValue,
										expression_deriveLateralGraphOptions:
											deriveLateralGraphOptions__functionCall_index,
										call_arguments:
											makeSyntax__functionCallArguments_index({
												syntax_key: "data_functionCall_index_arguments",
												layer_insertNewSyntaxNode:
													insertNewSyntaxNode__functionCall_arguments,
												arguments_expressions: [
													makeSyntax__expression_literal({
														syntax_key: "functionCall_literal_string_doubleQuote",
														layer_insertNewSyntaxNode:
															insertNewSyntaxNode__functionCall_argumentExpression,
														expression_deriveLateralGraphOptions:
															deriveLateralGraphOptions__functionCall_expression_literal,
														literal_value:
															makeSyntax__token_literal_string_doubleQuote({
																syntax_key: "expression_literal_string_doubleQuote",
																token_updateSyntaxNodeResult:
																	updateSyntaxNodeResult__literal_string
															})			
													}),
													makeSyntax__expression_functionCall_index({
														syntax_key: 'functionCall_functionCall_index',
														expression_deriveLateralGraphOptions:
															deriveLateralGraphOptions__functionCall_expression_functionCall,
														layer_insertNewSyntaxNode:
															insertNewSyntaxNode__functionCall_argumentExpression,
														call_arguments: 
															makeSyntax__functionCallArguments_index_inherited()
													})
												]												
											})
									})
								]
							})
						]
					})
			})
		]
	})

function updateSyntaxNodeResult__keyword_start(
	parseState
) {
	parseState
		.currentSyntaxNodeResult
		.declaration_keyword =
			parseState
				.currentGraph
				.graph_syntax
				.static_asciiString
	parseState
		.currentSyntaxNodeResult
		.declaration_key =
			`codeBlock_${parseState.currentSyntaxNodeResult.declaration_keyword}`	
}

function insertNewSyntaxNode__startBlock_dataDeclaration(
	startBlockStatementsNodeResult,
	newDataDeclarationNode
) {
	startBlockStatementsNodeResult
		.push(
			newDataDeclarationNode
		)
}

function insertNewSyntaxNode__dataDeclaration_dataValue(
	dataDeclarationNodeResult,
	newExpressionNode
)  {
	dataDeclarationNodeResult
		.data_value =
			newExpressionNode
}

function updateSyntaxNodeResult__literal_string(
	parseState
) {
	parseState
		.currentSyntaxNodeResult
		.literal_kind =
			"string"
	parseState
		.currentSyntaxNodeResult
		.literal_value =
			String
				.fromCharCode(
					...parseState
							.tokenAsciiCodes
				)
}

function deriveLateralGraphOptions__data_expression_literal({
	precedingLateralGraphOptionsResult,
	selfSyntax
}) {
	precedingLateralGraphOptionsResult
		.push(
			assignSyntaxGraph__layer_terminal({
				selfGraphResult: {},
				graph_syntax:
					selfSyntax,
				layer_entryTokenGraph:
					assignSyntaxGraph__token_terminal({
						selfGraphResult: {},
						graph_syntax:
							selfSyntax
								.literal_value
					})
			})
		)
}

function insertNewSyntaxNode__functionCall_arguments(
	functionCallNodeResult,
	newFunctionCallArguments
) {
	functionCallNodeResult
		.functionCall_arguments =
			newFunctionCallArguments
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

function deriveLateralGraphOptions__functionCall_expression_literal({
	precedingLateralGraphOptionsResult,
	selfLateralGraphOptionsResult,
	selfSyntax
}) {
	precedingLateralGraphOptionsResult
		.push(
			assignSyntaxGraph__layer_forward({
				selfGraphResult: {},
				graph_syntax:
					selfSyntax,
				graph_lateralGraphOptions:
					selfLateralGraphOptionsResult,
				graph_lateralTokenMap:
					_null__uninitialized_,
				layer_entryTokenGraph:
					assignSyntaxGraph__token_terminal({
						selfGraphResult: {},
						graph_syntax:
							selfSyntax
								.literal_value
					})
			})
		)
}

function deriveLateralGraphOptions__functionCall_expression_functionCall({
	precedingLateralGraphOptionsResult,
	selfLateralGraphOptionsResult,
	selfSyntax,
	inheritedFunctionCallNameGraph
}) {
	precedingLateralGraphOptionsResult
		.push(
			assignSyntaxGraph__layer_forward({
				selfGraphResult: {},
				graph_syntax:
					selfSyntax,
				graph_lateralGraphOptions:
					selfLateralGraphOptionsResult,
				graph_lateralTokenMap:
					_null__uninitialized_,
				layer_entryTokenGraph:
					inheritedFunctionCallNameGraph
			})
		)
}

export {
	_moduleSyntax__lavascript_
}
