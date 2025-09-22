import {
	assignSyntaxGraph__module
} from '../syntax-graph/assignSyntaxGraph.js'
import {
	_null__uninitialized_
} from '../general.js'

function makeSyntax__module({
	syntax_key,
	module_declarations
}) {
	return {
		__kind: 'Syntax_Base_Module',
		syntax_key,
		module_declarations
	}
}

function getSyntaxGraph__module({
	moduleSyntax
}) {
	const moduleSyntaxGraphResult =
		assignSyntaxGraph__module({
			selfGraphResult: {},
			graph_syntax: 
				moduleSyntax,
			graph_lateralGraphOptions:
				_null__uninitialized_,
			graph_lateralTokenMap:
				_null__uninitialized_
		})
	moduleSyntaxGraphResult
		.graph_lateralGraphOptions =
			getLateralGraphOptions__module({
				moduleSyntax,
				moduleSyntaxGraphResult
			})
	moduleSyntaxGraphResult
		.graph_lateralTokenMap =
			getLateralTokenMap__module({
				moduleLateralGraphOptions:
					moduleSyntaxGraphResult
						.graph_lateralGraphOptions
			})
	return moduleSyntaxGraphResult
}

function getLateralGraphOptions__module({
	moduleSyntax,
	moduleSyntaxGraphResult
}) {
	const moduleLateralGraphOptionsResult = []
	moduleSyntax
		.module_declarations
		.forEach((
			someDeclarationSyntax
		) => {
			someDeclarationSyntax
				.declaration_deriveLateralOptions({
					moduleLateralGraphOptionsResult,
					declarationSyntax:
						someDeclarationSyntax,
					moduleSyntaxGraph:
						moduleSyntaxGraphResult						
				})	
		})
	return moduleLateralGraphOptionsResult
}

function getLateralTokenMap__module({
	// TODO
}) {
	return null // TODO
}

export {
	makeSyntax__module,
	getSyntaxGraph__module
}
