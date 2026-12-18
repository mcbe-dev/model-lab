import {clearance as full} from '../_build/depth.mjs'
// Juveniles render at one third scale.
const young=['rift_wyrmling','eclipse_seed'],adult=['rift_wyrm','eclipse_engine']
export const clearance=id=>young.includes(id) ? full*3 : full
export const lift=id=>adult.includes(id) ? full*2 : clearance(id)
