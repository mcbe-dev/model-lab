import * as chests from './chests/index.mjs'
import {chest} from './kit.mjs'

const order = 'tidelock_coffer astral_reliquary rift_casket lotus_jewel_box forge_strongbox glacier_chest lacquer_treasure_box airmail_strongbox geode_chest royal_regalia_chest heartwing_chest emerald_jackpot'.split(' ')
export const products = order.filter(id => chests[id]).map(id => chest(id, chests[id]))
