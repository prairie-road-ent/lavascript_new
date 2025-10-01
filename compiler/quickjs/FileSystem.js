const _fileChunkBytesBufferByteLength_ = 4096
const _readIntoBufferStartPosition_ = 0

function readFileBytes__sync({
	fileAbsolutePath
}) {
	const fileBytesResult = []
	const fileHandle = 
		std
			.open(
				fileAbsolutePath, 
				'rb'
			)
	const fileChunkBytesBuffer = 
		new ArrayBuffer(
			_fileChunkBytesBufferByteLength_
		)
	let readFileBytes = true
	let fileBytesRead = 0
	while (
		readFileBytes
	) {
		fileBytesRead = 
			fileHandle
				.read(
					fileChunkBytesBuffer,
					_readIntoBufferStartPosition_,
					fileChunkBytesBuffer
						.byteLength
				)
		fileBytesResult
			.push(
				...new Uint8Array(
					fileChunkBytesBuffer
						.slice(
							0, 
							fileBytesRead
						)
				)
			)
		readFileBytes =
			fileBytesRead 
			> 0
	}
	fileHandle
		.close()
	return new Uint8Array(
		fileBytesResult
	)
}

const FileSystem = {
	readFileBytes__sync
}

export {
	FileSystem
}
