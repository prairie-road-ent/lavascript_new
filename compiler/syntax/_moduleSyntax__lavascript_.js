import { 
	makeSyntax__module, 
	makeSyntax__set_cyclic, 
	makeSyntax__declaration_codeBlock,
	makeSyntax__token_static
} from './Syntax.js'

const _moduleSyntax__lavascript_ = 
	makeSyntax__module({
		syntax_key: 'lavascript_module',
		module_declarations: 
			makeSyntax__set_cyclic({
				syntax_key: 'module_declarations',
				set_elements: [
					makeSyntax__declaration_codeBlock({
						syntax_key: 'declaration_startBlock',
						declaration_keyword:
							makeSyntax__token_static({
								syntax_key: 'keyword_start',
								static_asciiString: 'start',
								// TODO
							}),
						codeBlock_body:
							makeSyntax__list_implicit_body({
								syntax_key: 'startBlock_body',
								list_startDelimiter: 
									makeSyntax__token_static({
										syntax_key: 'delimiter_TODO',
										static_asciiString: '{',
										// TODO
									}), 
								list_endDelimiter:
									makeSyntax__token_static({
										syntax_key: 'delimiter_TODO',
										static_asciiString: '}',
										// TODO
									}),
								list_items: [
									// TODO
								]
							})
					})
				]
			})
	})

export {
	_moduleSyntax__lavascript_
}
