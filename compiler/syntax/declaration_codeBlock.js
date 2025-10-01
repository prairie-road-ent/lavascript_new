import {
	makeSyntax__token_static,
	updateSyntaxNodeResult__noOperation
} from './token_static.js'
import {
	_null__irrelevant_,
	_null__uninitialized_
} from '../general.js'
import {
	assignSyntaxGraph__layer_terminal,
	assignSyntaxGraph__layer_cyclic,
	assignSyntaxGraph__token_forward,
	assignSyntaxGraph__token_terminal
} from '../syntax-graph/assignSyntaxGraph.js'
import {
	_terminalLateralTokenMap_,
	getLateralTokenMap__forward
} from '../syntax-graph/getLateralTokenMap.js'

function makeSyntax__declaration_codeBlock({
	syntax_key,
	declaration_keyword,
	codeBlock_body
}) {
	return {
		__kind: 'Syntax_Declaration_CodeBlock',
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__declaration_codeBlock,
		layer_insertNewSyntaxNode:
			insertNewSyntaxNode__declaration_codeBlock,
		declaration_deriveLateralOptions:
			deriveLateralOptions__declaration_codeBlock,
		syntax_key,
		declaration_keyword,
		codeBlock_body
	}
}

function makeSyntaxNodeResult__declaration_codeBlock() {
	return {
		__kind: 'SyntaxNode_Declaration_CodeBlock',
		declaration_key:
			_null__uninitialized_,
		declaration_keyword:
			_null__uninitialized_,
		codeBlock_statements:
			_null__uninitialized_
	}
}

function insertNewSyntaxNode__declaration_codeBlock(
	moduleNodeResult,
	newCodeBlockDeclarationNode
) {
	moduleNodeResult
		.module_declarations[
			newCodeBlockDeclarationNode
				.declaration_key
		] = newCodeBlockDeclarationNode
}

function deriveLateralOptions__declaration_codeBlock({
	declarationSyntax,
	moduleSyntaxGraph,
	moduleLateralGraphOptionsResult
}) {
	moduleLateralGraphOptionsResult
		.push(
			assignSyntaxGraph__layer_cyclic({
				selfGraphResult: {},
				graph_syntax:
					declarationSyntax,
				layer_returnGraph: 
					moduleSyntaxGraph,
				layer_entryTokenGraph:
					getEntryTokenGraph__declaration_codeBlock({
						declarationSyntax
					})
			})
		)
}

function getEntryTokenGraph__declaration_codeBlock({
	declarationSyntax
}) {
	const keywordGraphResult =
		assignSyntaxGraph__token_forward({
			selfGraphResult: {},
			graph_syntax:
				declarationSyntax
					.declaration_keyword,
			graph_lateralGraphOptions: 
				getLateralGraphOptions__codeBlock_keyword({
					codeBlockBodySyntax:
						declarationSyntax
							.codeBlock_body
				}),
			graph_lateralTokenMap:
				_null__uninitialized_,
		})
	keywordGraphResult
		.graph_lateralTokenMap =
			getLateralTokenMap__forward({		
				selfLateralGraphOptions:
					keywordGraphResult
						.graph_lateralGraphOptions
			})
	return keywordGraphResult
}
 
function getLateralGraphOptions__codeBlock_keyword({
	codeBlockBodySyntax
}) {
	const codeBlockBodyGraphResult = {}
	return [
		assignSyntaxGraph__layer_terminal({
			selfGraphResult: 
				codeBlockBodyGraphResult,
			graph_syntax: 
				codeBlockBodySyntax,
			layer_entryTokenGraph:
				getEntryTokenGraph__codeBlock_body({
					codeBlockBodySyntax
				})
		})	
	]
}

function makeSyntax__codeBlock_body({
	syntax_key,
	body_statements
}) {
	return {
		__kind: 'Syntax_CodeBlock_Body',
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__codeBlock_body,
		layer_insertNewSyntaxNode:
			insertNewSyntaxNode__codeBlock_body,
		body_startDelimiter:
			makeSyntax__token_static({
				syntax_key: 'codeBlock_startDelimiter',
				static_asciiString: '{',
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__noOperation
			}),
		body_endDelimiter:
			makeSyntax__token_static({
				syntax_key: 'codeBlock_endDelimiter',
				static_asciiString: '}',
				token_updateSyntaxNodeResult:
					updateSyntaxNodeResult__noOperation
			}),
		syntax_key,		
		body_statements
	}
}

function makeSyntaxNodeResult__codeBlock_body() {
	return []
}

function insertNewSyntaxNode__codeBlock_body(
	codeBlockDeclarationNodeResult,
	newCodeBlockStatementsNode
) {
	codeBlockDeclarationNodeResult
		.codeBlock_statements =
			newCodeBlockStatementsNode
}

function getEntryTokenGraph__codeBlock_body({
	codeBlockBodySyntax
}) {
	const startDelimiterGraphResult =
		assignSyntaxGraph__token_forward({
			selfGraphResult: {},
			graph_syntax:
				codeBlockBodySyntax
					.body_startDelimiter,
			graph_lateralGraphOptions:
				_null__uninitialized_,
			graph_lateralTokenMap:
				_null__uninitialized_,
		})
	startDelimiterGraphResult
		.graph_lateralGraphOptions =
			getLateralGraphOptions__body_startDelimiter({		
				codeBlockBodySyntax,
				startDelimiterGraph:
					startDelimiterGraphResult
			})
	startDelimiterGraphResult
		.graph_lateralTokenMap =
			getLateralTokenMap__forward({
				selfLateralGraphOptions:
					startDelimiterGraphResult
						.graph_lateralGraphOptions
			})
	return startDelimiterGraphResult
}

function getLateralGraphOptions__body_startDelimiter({
	codeBlockBodySyntax,
	startDelimiterGraph
}) {
	const endDelimiterGraphResult = 
		assignSyntaxGraph__token_terminal({
			selfGraphResult: {},
			graph_syntax:
				codeBlockBodySyntax
					.body_endDelimiter
		})
	const startDelimiterLateralGraphOptionsResult = [
		endDelimiterGraphResult
	]
	codeBlockBodySyntax
		.body_statements
		.forEach((
			someStatementSyntax
		) => {
			someStatementSyntax
				.statement_deriveLateralOptions({					
					startDelimiterGraph,
					startDelimiterLateralGraphOptionsResult,
					selfSyntax:
						someStatementSyntax
				})
		})
	return startDelimiterLateralGraphOptionsResult
}

export {
	makeSyntax__declaration_codeBlock,
	makeSyntax__codeBlock_body
}
