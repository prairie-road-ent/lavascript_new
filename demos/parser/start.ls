
start {
	data literal_doubleQuote = 
		"hello"
	data literal_singleQuote = 
		'hi'
	data literal_escapedDoubleQuote =
		"\"hello\""
	data literal_escapedSingleQuote =
		'\'hi\''
	data functionCall_emptyIndex =
		doFoo()
	data functionCall_basic =
		doBar("one", "two", doFoo(doFuzz("three")))
}
