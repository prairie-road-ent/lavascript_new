import {
	makeSyntax__module, 
	makeSyntax__module_declarations
} from './module.js'
import { 
	makeSyntax__declaration_codeBlock,
	makeSyntax__codeBlock_body,
} from './declaration_codeBlock.js'
import {
	makeSyntax__token_static
} from './token_static.js'

const _moduleSyntax__lavascript_ = 
	makeSyntax__module({
		syntax_key: 'lavascript_module',
		module_declarations: 
			makeSyntax__module_declarations({
				syntax_key: 'lavascript_declarations',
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
							makeSyntax__codeBlock_body({
								syntax_key: 'startBlock_body',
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
