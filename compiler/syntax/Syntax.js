import {
	deriveLateralOptions__module
} from './deriveLateralOptions.js'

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

function makeSyntax__set_cyclic({
	syntax_key,
	set_elements
}) {
	return {
		__kind: 'Syntax_Set_Cyclic',
		syntax_deriveLateralOptions: null, // TODO
		syntax_key,
		set_elements
	}
}

function makeSyntax__declaration_codeBlock({
	syntax_key,
	declaration_keyword,
	codeBlock_body
}) {
	return {
		__kind: 'Syntax_Base_Layer_Declaration_CodeBlock',
		syntax_deriveLateralOptions: null, // TODO
		syntax_key,
		declaration_keyword,
		codeBlock_body
	}
}

function makeSyntax__token_static({
	syntax_key,
	static_asciiString
}) {
	return {
		__kind: 'Syntax_Token_Static',
		syntax_deriveLateralOptions: null, // TODO
		syntax_key,
		static_ascii,
	}
}

export {
	makeSyntax__module,
	makeSyntax__set_cyclic,
	makeSyntax__declaration_codeBlock,
	makeSyntax__token_static
}
