import {
	makeSyntax__module
} from './module.js'
import { 
	makeSyntax__declaration_codeBlock,
	makeSyntax__codeBlock_body
} from './declaration_codeBlock.js'
import {
	makeSyntax__token_static
} from './token_static.js'

const _moduleSyntax__lavascript_ = 
	makeSyntax__module({
		syntax_key: 'lavascript_module',
		module_declarations: [
			makeSyntax__declaration_codeBlock({
				syntax_key: 'declaration_startBlock',
				declaration_keyword:
					makeSyntax__token_static({
						syntax_key: 'keyword_start',
						static_asciiString: 'start',
						token_updateSyntaxNodeResult:
							updateSyntaxNodeResult__keyword_start
					}),
				codeBlock_body: 
					makeSyntax__codeBlock_body({
						syntax_key: 'startBlock_body',
						list_items: []
					})
			})
		]
	})

function updateSyntaxNodeResult__keyword_start(
	parseState
) {
	parseState
		.currentSyntaxNodeResult
		.declaration_keyword =
			parseState
				.currentGraph
				.graph_syntax
				.static_asciiString
	parseState
		.currentSyntaxNodeResult
		.declaration_key =
			`codeBlock_${parseState.currentSyntaxNodeResult.declaration_keyword}`	
}

export {
	_moduleSyntax__lavascript_
}
