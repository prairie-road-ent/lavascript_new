import {
	_AsciiMap__glyphCodes_,
  _asciiCodes__validSource_,
  _asciiCodes__whitespace_
} from "../ascii.js"
import {
	_TokenMapAction__finishLayer_	
} from './TokenMapAction.js'

const _tokenMapColumnTemplate_ = 
	new Uint32Array(
  	Object
  		.keys(
  			_AsciiMap__glyphCodes_
  		).length
	)
	
const _terminalLateralTokenMap_ = 
	getTerminalLateralTokenMap()

function getTerminalLateralTokenMap() {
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
	_terminalLateralTokenMap_
}
