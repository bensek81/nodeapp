86

Thu Oct 14 2021 19:39:53 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  calculate init code hash nodejs

import {
    INIT_CODE_HASH
} from '../src/constants'

import {
    bytecode
} from '@uniswap/v2-core/build/UniswapV2Pair.json'
import {
    keccak256
} from '@ethersproject/solidity'

const COMPUTED_INIT_CODE_HASH = keccak256(['bytes'], [`0x${bytecode}`])

