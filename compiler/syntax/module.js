import {
	assignSyntaxGraph__module
} from '../syntax-graph/SyntaxGraph.js'
import {
	_null__uninitialized_
} from '../general.js'

function makeSyntax__module({
	syntax_key,
	module_declarations
}) {
	return {
		__kind: 'Syntax_Base_Module',
		syntax_deriveLateralOptions:
			deriveLateralOptions__module,
		syntax_key,
		module_declarations
	}
}

function deriveLateralOptions__module({
	selfGraphResult,
	selfSyntax,
	// TODO
}) {
	assignSyntaxGraph__module({
		selfGraphResult,
		graph_syntax: 
			selfSyntax,
		graph_lateralGraphOptions:
			_null__uninitialized_,
		graph_lateralTokenMap:
			_null__uninitialized_
	})
	const moduleLateralGraphOptionsResult = []
	// selfSyntax
	// 	.module_declarations
	// 	.syntax_deriveLateralOptions({
	// 		// TODO 
	// 	})
	selfGraphResult
		.graph_lateralGraphOptions =
			moduleLateralGraphOptionsResult
	selfGraphResult
		.graph_lateralTokenMap = null
			// TODO 
}

function makeSyntax__module_declarations({
	syntax_key,
	set_elements
}) {
	return {
		__kind: 'Syntax_Module_Declarations',
		syntax_deriveLateralOptions:
			deriveLateralOptions__module_declarations,
		syntax_key,
		set_elements
	}
}

function deriveLateralOptions__module_declarations({
	selfSyntax
}) {
	selfSyntax
		.set_elements
		.forEach((
			someElementSyntax
		) => {
			someElementSyntax
				.syntax_deriveLateralOptions({
					selfSyntax: someElementSyntax
					// TODO
				})
		})
	// TODO
}

export {
	makeSyntax__module,
	makeSyntax__module_declarations
}
