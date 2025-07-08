function esrever(str) {
  //Given a string
  //return reverse order of words and letters, puncuation should be retured at the end. 
  //"hello world." => "dlrow olleh."
  //split
  
//   let s = str.split('').reverse(' ').join('')
  
//   let replace = s.replace(/\p{P}/gu, s.push())
  
  let r = [...str].reverse()
  r.push(r.shift())
  
  return r.join('');
}

console.log(esrever("hello world."))//"dlrow olleh."