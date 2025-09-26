import {
	_AsciiMap__glyphCodes_,
  _asciiCodes__validSource_,
  _asciiCodes__whitespace_
} from "../ascii.js"
import {
	_TokenMapAction__skipGlyph_,
	_TokenMapAction__finishLayer_	
} from './TokenMapAction.js'

const _tokenMapColumnTemplate_ = 
	new Uint32Array(
  	Object
  		.keys(
  			_AsciiMap__glyphCodes_
  		).length
	)


function getLateralTokenMap__forward({
	selfLateralGraphOptions
}) {
	const tokenMapResult = [
		..._tokenMapColumnTemplate_
	]
	_asciiCodes__whitespace_
		.forEach((
			someWhitespaceAsciiCode
		) => {
	  	tokenMapResult[
	  		someWhitespaceAsciiCode
	  	] = 
	  		_TokenMapAction__skipGlyph_
	      	.skipGlyph_getTokenMapActionCode({
	        	selfTokenMapColumnOffset: 0
	       	})
	 	})
	selfLateralGraphOptions
		.forEach((
			someOptionGraph,
			optionGraphIndex
		) => {
			someOptionGraph
				.child_leadingTokenGraph
				.graph_syntax
				.token_spreadTokenOnMap({
					tokenMapResult,					
					associatedOptionGraph:
						someOptionGraph,
					associatedOptionIndex:
						optionGraphIndex,
					selfSyntax:
						someOptionGraph
							.child_leadingTokenGraph
							.graph_syntax
				})
		})
	return tokenMapResult
}
	
const _terminalLateralTokenMap_ = 
	getLateralTokenMap__terminal()

function getLateralTokenMap__terminal() {
  const tokenMapResult = [
    ..._tokenMapColumnTemplate_
  ]
  _asciiCodes__validSource_
    .forEach((
    	someValidSourceGlyphAsciiCode
    ) => {
      tokenMapResult[
      	someValidSourceGlyphAsciiCode
      ] =
        _TokenMapAction__finishLayer_
          .finishLayer_getTokenMapActionCode()
    })
  return new Uint32Array(
  	tokenMapResult
  )
}

export {
	_tokenMapColumnTemplate_,
	_terminalLateralTokenMap_,
	getLateralTokenMap__forward
}
