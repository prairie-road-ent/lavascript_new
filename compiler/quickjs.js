
function readModuleBytes__quickjs({
	modulePath
}) {
	return readFileBytes(modulePath)
}

function readFileBytes(filePath) {
	const fileBytesResult = []
	const fileHandle = 
		std.open(filePath, 'rb')
	const fileChunkBytesBuffer = 
		new ArrayBuffer(4096)
	let readFileBytes = true
	let fileBytesRead = 0
	const _readIntoBufferStartPosition_ = 0
	while (readFileBytes) {
		fileBytesRead = 
			fileHandle.read(
				fileChunkBytesBuffer,
				_readIntoBufferStartPosition_,
				fileChunkBytesBuffer.byteLength)
		fileBytesResult
			.push(
				...new Uint8Array(
					fileChunkBytesBuffer
						.slice(0, fileBytesRead)))
		readFileBytes =
			fileBytesRead > 0
	}
	fileHandle
		.close()
	return new Uint8Array(fileBytesResult)
}

export { 
	readModuleBytes__quickjs
}
