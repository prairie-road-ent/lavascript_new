import {
	makeSyntax__list_implicit_body
} from './list_implicit_body.js'
import {
	makeSyntax__token_static
} from './token_static.js'

function makeSyntax__declaration_codeBlock({
	syntax_key,
	declaration_keyword,
	codeBlock_body
}) {
	return {
		__kind: 'Syntax_Base_Layer_Declaration_CodeBlock',
		syntax_deriveLateralOptions:
			deriveLateralOptions__declaration_codeBlock,
		syntax_key,
		declaration_keyword,
		codeBlock_body
	}
}

function deriveLateralOptions__declaration_codeBlock({
	// TODO
}) {

}

function makeSyntax__codeBlock_body({
	syntax_key,
	list_items
}) {
	return makeSyntax__list_implicit_body({
		list_startDelimiter:
			makeSyntax__token_static({
				syntax_key: 'codeBlock_startDelimiter',
				static_asciiString: '{'
			}),
		list_endDelimiter:
			makeSyntax__token_static({
				syntax_key: 'codeBlock_endDelimiter',
				static_asciiString: '}'
			}),
		syntax_key,
		list_items
	})
}

export {
	makeSyntax__declaration_codeBlock,
	makeSyntax__codeBlock_body
}
