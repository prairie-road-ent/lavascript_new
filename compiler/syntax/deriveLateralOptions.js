import {
	makeSyntaxGraph__module
} from '../syntax-graph/SyntaxGraph.js'

function deriverLateralOptions__module({
	selfGraphResult,
	selfSyntax,
	// TODO
}) {
	const moduleSyntaxGraphResult = 
		makeSyntaxGraph__module({
			selfGraphResult,
			graph_syntax: selfSyntax
					// TODO 
		})
	return moduleSyntaxGraphResult
}

export {
	deriveLateralOptions__module
}
