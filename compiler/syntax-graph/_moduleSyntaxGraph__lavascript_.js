import { _moduleSyntax__lavascript_ } from '../syntax/_moduleSyntax__lavascript_.js'

function getSyntaxGraph__module({
	moduleSyntax
}) {
	const moduleSyntaxGraphResult = {}
	moduleSyntax
		.syntax_deriveLateralOptions({
			selfSyntax:
				moduleSyntax,
			selfGraphResult:
				moduleSyntaxGraphResult
			// TODO 
		})
	return moduleSyntaxGraphResult
}

const _moduleSyntaxGraph__lavascript_ =
	getSyntaxGraph__module({
		moduleSyntax:
			_moduleSyntax__lavascript_
	})
	
export {
	_moduleSyntaxGraph__lavascript_
}
