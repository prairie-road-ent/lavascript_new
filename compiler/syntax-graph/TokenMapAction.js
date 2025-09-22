import {
	_null__uninitialized_,
	_null__irrelevant_
} from '../general.js'

const {
  _actionCodeBaseValueOffset_,
  _TokenMapAction__tokenError_,
  _TokenMapAction__skipGlyph_,
  _TokenMapAction__nextGlyph_,
  _TokenMapAction__newToken_,
  _TokenMapAction__startLayer_,
  _TokenMapAction__finishLayer_
} = getTokenMapActionConstants()

function getTokenMapActionConstants() {
  const actionCodeBitSize = 32
  const actionCodeBaseValueBitSize = 4
  const _actionCodeBaseValueOffset_ = 
  	actionCodeBitSize 
		- actionCodeBaseValueBitSize
  const tokenMapActions = [
    makeTokenMapAction__tokenError(),
    makeTokenMapAction__skipGlyph({
      action_baseValue: 1,
      action_shiftedBaseValue: 
      	_null__uninitialized_
    }),
    makeTokenMapAction__nextGlyph({
      action_baseValue: 2,
      action_shiftedBaseValue: 
      	_null__uninitialized_
    }),
    makeTokenMapAction__newToken({
      action_baseValue: 3,
      action_shiftedBaseValue: 
      	_null__uninitialized_
    }),
    makeTokenMapAction__startLayer({
      action_baseValue: 4,
      action_shiftedBaseValue: 
      	_null__uninitialized_
    }),
    makeTokenMapAction__finishLayer({
      action_baseValue: 5,
      action_shiftedBaseValue: 
      	_null__uninitialized_
    })
  ]
  tokenMapActions
    .slice(1)
    .forEach((
    	someTokenMapAction
    ) => {
      someTokenMapAction
        .action_shiftedBaseValue = 
        	getShiftedBaseValue({
          	actionCodeBaseValueOffset: 
          		_actionCodeBaseValueOffset_,
          	actionBaseValue: 
          		someTokenMapAction
          			.action_baseValue,
        	})
    })
  const [
    _TokenMapAction__tokenError_,
    _TokenMapAction__skipGlyph_,
    _TokenMapAction__nextGlyph_,
    _TokenMapAction__newToken_,
    _TokenMapAction__startLayer_,
    _TokenMapAction__finishLayer_
  ] = tokenMapActions
  return {
    _actionCodeBaseValueOffset_,
    _TokenMapAction__tokenError_,
    _TokenMapAction__skipGlyph_,
    _TokenMapAction__nextGlyph_,
    _TokenMapAction__newToken_,
    _TokenMapAction__startLayer_,
    _TokenMapAction__finishLayer_
  }
}

function makeTokenMapAction__tokenError() {
  return {
    __kind: "TokenMapAction_TokenError",
    action_baseValue: 0,
    action_shiftedBaseValue: 
    	_null__irrelevant_,
  }
}

function makeTokenMapAction__skipGlyph({
  action_baseValue,
  action_shiftedBaseValue
}) {
  return {
    __kind: "TokenMapAction_SkipGlyph",
    action_baseValue,
    action_shiftedBaseValue
  }
}

function makeTokenMapAction__nextGlyph({
  action_baseValue,
  action_shiftedBaseValue
}) {
  return {
    __kind: "TokenMapAction_NextGlyph",    
    action_baseValue,
    action_shiftedBaseValue
  }
}

function makeTokenMapAction__newToken({
  action_baseValue,
  action_shiftedBaseValue,
}) {
  return {
    __kind: "TokenMapAction_NewToken",
    action_baseValue,
    action_shiftedBaseValue
  }
}

function makeTokenMapAction__startLayer({
  action_baseValue,
  action_shiftedBaseValue
}) {
  return {
    __kind: "TokenMapAction_StartLayer",
    action_baseValue,
    action_shiftedBaseValue
  }
}

function makeTokenMapAction__finishLayer({
  action_baseValue,
  action_shiftedBaseValue
}) {
  return {
    __kind: "TokenMapAction_FinishLayer",
    finishLayer_getTokenMapActionCode:
    	getFinishLayerTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue
  }
}

function getFinishLayerTokenMapActionCode() {
	return __getTokenMapActionCode({
		actionData: 0,
		shiftedActionBaseValue__:
			_TokenMapAction__finishLayer_
				.action_shiftedBaseValue
	})
}

function __getTokenMapActionCode({
  shiftedActionBaseValue__,
  actionData
}) {
  return shiftedActionBaseValue__ | actionData
}

function getShiftedBaseValue({
  actionCodeBaseValueOffset,
  actionBaseValue,
}) {
  return actionBaseValue << actionCodeBaseValueOffset
}

function getActionCodeBaseValue(
	actionCode
) {
  return actionCode >> _actionCodeBaseValueOffset_
}

function getActionCodeData(
	actionCode
) {
  return actionCode & ((1 << _actionCodeBaseValueOffset_) - 1)
}

export {
	_TokenMapAction__finishLayer_	
}
