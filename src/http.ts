import { Agent, setGlobalDispatcher } from 'undici';

const DEFAULT_MAX_HEADER_SIZE = 128 * 1024; // 128 KiB
const MAX_ALLOWED_HEADER_SIZE = 256 * 1024; // 256 KiB

const rawLimit = process.env.HTTP_MAX_HEADER_SIZE;
const maxHeaderSize = rawLimit === undefined ? DEFAULT_MAX_HEADER_SIZE : Number(rawLimit);

if (!Number.isSafeInteger(maxHeaderSize) || maxHeaderSize < 16 * 1024 || maxHeaderSize > MAX_ALLOWED_HEADER_SIZE) {
    throw new Error('HTTP_MAX_HEADER_SIZE는 16384~262144 바이트 사이의 정수여야 합니다.');
}

setGlobalDispatcher(new Agent({ maxHeaderSize }));
