import {finishes,worn} from './finish.mjs'
// Paint styles that only some members use. A style is (side,x,y,w,h,size)=>hex color.
// `size` holds the whole box, so a pattern can continue around its corners.
// Sides: 0 and 2 flanks, 1 front, 3 back, 4 top, 5 bottom. x and y start at the upper left.
// Keep each group in its own file and add one import and one spread here.
export const styles=Object.fromEntries(Object.entries({...finishes}).map(([name,paint])=>[name,worn(paint)]))
