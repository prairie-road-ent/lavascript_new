import {
	makeSyntax__token_static,
	updateSyntaxNodeResult__noOperation
} from "./token_static.js"
import {
	makeSyntax__token_dataFunctionName
} from "./token_dataFunctionName.js"
import {
	_null__uninitialized_
} from '../general.js'
import {
	assignSyntaxGraph__layer_cyclic,
	assignSyntaxGraph__token_forward
} from '../syntax-graph/assignSyntaxGraph.js'

function makeSyntax__statement_dataDeclaration({
	syntax_key,
	layer_insertNewSyntaxNode,
	data_expressions
}) {
	return {
		__kind: 'Syntax_Statement_DataDeclaration',
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__statement_dataDeclaration,
		statement_deriveLateralOptions:
			deriveLateralOptions__statement_dataDeclaration,
		syntax_key,
		data_keyword:
			makeSyntax__token_static({
				syntax_key: 'data_keyword',
				static_asciiString: 'data',
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__noOperation
			}),
		data_name:
			makeSyntax__token_dataFunctionName({
				syntax_key: 'data_name',
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__data_name
			}),
		data_assignmentDelimiter:
			makeSyntax__token_static({
				syntax_key: 'data_assignmentDelimiter',
				static_asciiString: '=',
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__noOperation
			}),
		layer_insertNewSyntaxNode,
		data_expressions
	}
}

function makeSyntaxNodeResult__statement_dataDeclaration() {
	return {
		__kind: 'SyntaxNode_Statement_DataDeclaration',
		data_name:
			_null__uninitialized_,
		data_value:
			_null__uninitialized_
	}
}

function updateSyntaxNodeResult__data_name(
	parseState
) {
	parseState
		.currentSyntaxNodeResult
		.data_name =
			String
				.fromCharCode(
					...parseState
						 	.tokenAsciiCodes
				)
}

function deriveLateralOptions__statement_dataDeclaration({
	selfSyntax,
	startDelimiterGraph,
	startDelimiterLateralGraphOptionsResult
}) {
	startDelimiterLateralGraphOptionsResult
		.push(
			assignSyntaxGraph__layer_cyclic({
				selfGraphResult: {},
				graph_syntax:
					selfSyntax,
				layer_returnGraph:
					startDelimiterGraph,
				layer_entryTokenGraph:
					getEntryTokenGraph__statement_dataDeclaration({
						dataDeclarationSyntax:
							selfSyntax
					})
			})
		)
}

function getEntryTokenGraph__statement_dataDeclaration({
	dataDeclarationSyntax
}) {
	const dataKeywordGraphResult =
		assignSyntaxGraph__token_forward({
			selfGraphResult: {},
			graph_syntax:
				dataDeclarationSyntax
					.data_keyword,
			graph_lateralGraphOptions:
				null, // TODO
			graph_lateralTokenMap:
				null, // TODO
		})
	return dataKeywordGraphResult
}

export {
	makeSyntax__statement_dataDeclaration
}
