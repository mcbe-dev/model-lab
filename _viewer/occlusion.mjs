import Molang from 'molangjs'

const parser=new Molang()
export function threshold(alpha,wake,fade){
 const value=parser.parse(alpha.replace(/\bv\./g,'variable.'),{'variable.void_wake':wake,'variable.void_fade':fade})
 if(!(value>0))throw Error('Invalid clip threshold '+alpha)
 return .5/value
}
